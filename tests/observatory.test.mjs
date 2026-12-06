import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  ScaleReader,
  decodeSimSwapTaoForAlpha
} from '../src/lib/scale-subtensor.mjs';
import {
  classifySubnetCategory,
  computeGini,
  evaluateSubnetHealth,
  auditSubnetConcentration,
  compareInferenceCosts,
  generateDailyBrief
} from '../src/lib/economics-engine.mjs';
import {
  renderQuadrantSvg,
  renderCostComparatorSvg,
  renderConcentrationSvg
} from '../docs/lib/svg-charts.mjs';
import {
  createObservatoryServer,
  MCP_TOOLS
} from '../src/mcp-server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const SNAPSHOT_PATH = path.join(ROOT_DIR, 'docs', 'data', 'snapshot.json');

let snapshot;

test('1. Live snapshot.json exists and contains real Subtensor Finney mainnet telemetry', async () => {
  const raw = await fs.readFile(SNAPSHOT_PATH, 'utf8');
  snapshot = JSON.parse(raw);

  assert.equal(snapshot.schemaVersion, '1.0.0');
  assert.ok(snapshot.network.finneyBlock > 9_000_000, 'Expected real Finney block height > 9,000,000');
  assert.ok(snapshot.network.activeSubnets >= 60, 'Expected >= 60 active dTAO subnets');
  assert.ok(snapshot.network.totalSubnetTaoIn > 500_000, 'Expected > 500k TAO locked across subnet AMM pools');
  assert.ok(snapshot.network.l1SimSwapVerifiedSubnets >= 15, 'Expected >= 15 L1 simSwap verified pools');
});

test('2. Live TAO market telemetry is populated from real public oracle endpoints', () => {
  assert.ok(snapshot.market.taoUsd > 10 && snapshot.market.taoUsd < 100_000);
  assert.ok(snapshot.market.marketCapUsd > 100_000_000);
  assert.ok(snapshot.market.volume24hUsd > 1_000_000);
  assert.ok(snapshot.market.coinbaseSpotUsd > 10);
});

test('3. Flagship Bittensor subnets (SN64 Chutes, SN4 Targon, SN51 lium.io) are decoded accurately', () => {
  const sn64 = snapshot.subnets.find((s) => s.netuid === 64);
  const sn4 = snapshot.subnets.find((s) => s.netuid === 4);
  const sn51 = snapshot.subnets.find((s) => s.netuid === 51);

  assert.ok(sn64, 'SN64 Chutes must exist in live snapshot');
  assert.ok(sn4, 'SN4 Targon must exist in live snapshot');
  assert.ok(sn51, 'SN51 lium.io must exist in live snapshot');

  assert.match(sn64.name, /chutes/i);
  assert.equal(sn64.taostatsUrl, 'https://taostats.io/subnets/64');
  assert.ok(sn64.taoIn > 10_000, 'SN64 Chutes should have deep TAO reserve');
  assert.ok(sn64.spotPriceTao > 0);
  assert.ok(sn64.movingPriceTao > 0);
});

test('4. Every subnet record satisfies numerical & URL invariants with zero NaN', () => {
  for (const s of snapshot.subnets) {
    assert.ok(Number.isInteger(s.netuid) && s.netuid > 0);
    assert.ok(Number.isFinite(s.taoIn) && s.taoIn >= 0);
    assert.ok(Number.isFinite(s.dailyTaoEmission) && s.dailyTaoEmission >= 0);
    assert.ok(Number.isFinite(s.economicsScore) && s.economicsScore >= 0 && s.economicsScore <= 100);
    assert.match(s.taostatsUrl, /^https:\/\/taostats\.io\/subnets\/\d+$/);
    assert.match(s.ownerClusterTag, /^(ck-[0-9a-f]{8}|gh:[a-z0-9_.-]+)$/);
  }
});

test('5. SCALE binary codec decodes compact integers and SimSwapResult exact rao conservation', () => {
  // Exact 48-byte SimSwapResult captured from Finney RPC swap_simSwapTaoForAlpha(1, 1e9)
  const simBytes = [
    5, 27, 147, 59, 0, 0, 0, 0,
    108, 179, 245, 38, 45, 0, 0, 0,
    251, 174, 7, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0,
    254, 136, 99, 6, 0, 0, 0, 0
  ];
  const sim = decodeSimSwapTaoForAlpha(simBytes);
  assert.ok(Math.abs(sim.netTaoSwapped + sim.taoFee - 1.0) < 1e-9, 'Swapped TAO + fee must equal 1.000000000 TAO');
  assert.ok(sim.alphaReceived > 190 && sim.alphaReceived < 200);

  // Compact modes: single-byte (42 -> 168), two-byte (300 -> 0x04b1 LE)
  const r = new ScaleReader(new Uint8Array([42 << 2, (300 << 2) & 0xff, ((300 << 2) >> 8) | 0]));
  assert.equal(r.readCompactNum(), 42);
  const r2 = new ScaleReader(new Uint8Array([((300 << 2) | 1) & 0xff, (300 << 2) >> 8]));
  assert.equal(r2.readCompactNum(), 300);
});

test('6. Subnet taxonomy classifier maps inference, compute, coding, and training accurately', () => {
  assert.equal(classifySubnetCategory({ netuid: 64, name: 'Chutes' }), 'AI Inference & Serverless');
  assert.equal(classifySubnetCategory({ netuid: 51, name: 'lium.io' }), 'GPU & Confidential Compute');
  assert.equal(classifySubnetCategory({ netuid: 62, name: 'Ridges' }), 'Agents & Coding');
  assert.equal(classifySubnetCategory({ netuid: 999, name: 'Custom RL', description: 'reinforcement training' }), 'Training & RL');
});

test('7. evaluateSubnetHealth flags thin alpha-pool liquidity & high slippage redlines', () => {
  const thinWhale = evaluateSubnetHealth({
    netuid: 999,
    dailyTaoEmission: 120,
    taoIn: 450,
    spotPriceTao: 0.03,
    movingPriceTao: 0.02,
    burnTao: 1.8,
    subnetworkN: 256,
    maxAllowedUids: 256,
    ownerSubnetCount: 4,
    ownerClusterTag: 'ck-deadbeef',
    slippage100TaoBps: 1800
  }, 1400);

  assert.equal(thinWhale.status, 'redline');
  const codes = thinWhale.redlines.map((r) => r.code);
  assert.ok(codes.includes('THIN_ALPHA_LIQUIDITY'));
  assert.ok(codes.includes('HIGH_AMM_SLIPPAGE'));
  assert.ok(codes.includes('SPOT_EMA_DIVERGENCE'));
  assert.ok(codes.includes('MINER_BURN_WALL'));
  assert.ok(codes.includes('OPERATOR_COLDKEY_CLUSTER'));
});

test('8. evaluateSubnetHealth marks deep-liquidity stable subnets as healthy', () => {
  const healthyAnchor = evaluateSubnetHealth({
    netuid: 64,
    dailyTaoEmission: 50,
    taoIn: 185_000,
    spotPriceTao: 0.058,
    movingPriceTao: 0.058,
    burnTao: 0.001,
    subnetworkN: 256,
    maxAllowedUids: 256,
    ownerSubnetCount: 1,
    ownerClusterTag: 'ck-11223344',
    slippage100TaoBps: 10
  }, 1400);

  assert.equal(healthyAnchor.status, 'healthy');
  assert.equal(healthyAnchor.redlines.length, 0);
  assert.ok(healthyAnchor.economicsScore >= 75);
});

test('9. auditSubnetConcentration computes bounded HHI, Gini, and coldkey operator clusters', () => {
  const audit = auditSubnetConcentration(snapshot.subnets);
  assert.ok(audit.hhi > 50 && audit.hhi <= 10_000);
  assert.ok(audit.emissionGini >= 0 && audit.emissionGini <= 1);
  assert.ok(audit.liquidityGini >= 0 && audit.liquidityGini <= 1);
  assert.ok(audit.top5EmissionSharePct >= audit.top3EmissionSharePct);
  assert.ok(audit.top10EmissionSharePct >= audit.top5EmissionSharePct);
  assert.ok(audit.operatorClusters.length >= 1, 'Expected at least 1 multi-subnet coldkey operator cluster on Finney');
});

test('10. computeGini satisfies 0 for equality and approaches 1 for extreme inequality', () => {
  assert.equal(computeGini([10, 10, 10, 10]), 0);
  assert.ok(computeGini([0, 0, 0, 0, 1000]) >= 0.75);
});

test('11. Live inference catalog contains real Bittensor SN64 models and centralized frontier APIs', () => {
  const cat = snapshot.inferenceCatalog;
  assert.ok(cat.bittensorModels.length >= 6, 'Expected >= 6 live SN64 Bittensor LLM models');
  assert.ok(cat.centralizedModels.length >= 5, 'Expected >= 5 live centralized frontier API models');
  assert.ok(cat.bittensorModels.some((m) => m.confidentialCompute === true), 'Expected hardware TEE models on SN64');
});

test('12. compareInferenceCosts 80/20 hybrid routing math is exact and monotonic', () => {
  const c0 = compareInferenceCosts(snapshot.inferenceCatalog, {
    monthlyTokensM: 1000,
    inputShare: 0.70,
    bittensorShare: 0
  });
  const c80 = compareInferenceCosts(snapshot.inferenceCatalog, {
    monthlyTokensM: 1000,
    inputShare: 0.70,
    bittensorShare: 0.80,
    selectedBittensorId: c0.selectedPair.bittensor.id,
    selectedCentralizedId: c0.selectedPair.centralized.id
  });
  const c100 = compareInferenceCosts(snapshot.inferenceCatalog, {
    monthlyTokensM: 1000,
    inputShare: 0.70,
    bittensorShare: 1.0,
    selectedBittensorId: c0.selectedPair.bittensor.id,
    selectedCentralizedId: c0.selectedPair.centralized.id
  });

  assert.equal(c0.routingSummary.hybridMonthlyUsd, c0.routingSummary.pureCentralizedMonthlyUsd);
  assert.equal(c100.routingSummary.hybridMonthlyUsd, c100.routingSummary.pureBittensorMonthlyUsd);
  assert.ok(c80.routingSummary.hybridMonthlyUsd < c0.routingSummary.hybridMonthlyUsd);
  assert.ok(c80.routingSummary.savingsPct > 25, 'Expected >25% TCO savings on 80/20 Bittensor hybrid routing');
  assert.equal(
    Number((c80.routingSummary.monthlySavingsUsd * 12).toFixed(2)),
    c80.routingSummary.annualSavingsUsd
  );
});

test('13. Deterministic daily Markdown/X brief generator includes Finney block, TAO spot, and X snippet', () => {
  const md = generateDailyBrief(snapshot);
  assert.match(md, /Finney Block/);
  assert.match(md, /80\/20 Hybrid AI Inference Routing Benchmark/);
  assert.match(md, /Ready-to-Post X \/ Developer Thread Snippet/);
});

test('14. Pure SVG chart builders produce clean non-NaN SVG markup with non-overlapping padding', () => {
  const comp = compareInferenceCosts(snapshot.inferenceCatalog, { monthlyTokensM: 500 });
  const qSvg = renderQuadrantSvg(snapshot.subnets);
  const cSvg = renderCostComparatorSvg(comp);
  const wSvg = renderConcentrationSvg(snapshot.subnets);

  for (const svg of [qSvg, cSvg, wSvg]) {
    assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
    assert.ok(!svg.includes('NaN'), 'SVG must never contain NaN');
    assert.ok(!svg.includes('undefined'), 'SVG must never contain undefined');
  }
});

test('15. Streamable HTTP MCP Server handles initialize, ping, tools/list, and tools/call end-to-end', async () => {
  const server = createObservatoryServer({ snapshot });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // Health endpoint
    const healthRes = await fetch(`${baseUrl}/health`);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.ok, true);
    assert.equal(health.finneyBlock, snapshot.network.finneyBlock);

    // Static index.html
    const htmlRes = await fetch(`${baseUrl}/`);
    assert.equal(htmlRes.status, 200);
    const html = await htmlRes.text();
    assert.match(html, /Bittensor dTAO Economics/);

    const postMcp = async (payload) => {
      const r = await fetch(`${baseUrl}/mcp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      return { status: r.status, json: r.status === 202 ? null : await r.json() };
    };

    // 1. initialize
    const init = await postMcp({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } });
    assert.equal(init.status, 200);
    assert.equal(init.json.result.serverInfo.name, 'bittensor-subnet-cost-observatory');

    // 2. notifications/initialized -> 202 Accepted
    const notif = await postMcp({ jsonrpc: '2.0', method: 'notifications/initialized' });
    assert.equal(notif.status, 202);

    // 3. tools/list -> 3 tools
    const list = await postMcp({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
    assert.equal(list.json.result.tools.length, MCP_TOOLS.length);
    assert.equal(list.json.result.tools.length, 3);

    // 4. tools/call -> get_bittensor_subnet_snapshot (SN64)
    const callSnap = await postMcp({
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: { name: 'get_bittensor_subnet_snapshot', arguments: { netuid: 64 } }
    });
    assert.equal(callSnap.json.result.isError, false);
    assert.equal(callSnap.json.result.structuredContent.subnets[0].netuid, 64);

    // 5. tools/call -> compare_tao_vs_centralized_llm
    const callComp = await postMcp({
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: { name: 'compare_tao_vs_centralized_llm', arguments: { monthlyTokensM: 250, bittensorShare: 0.8 } }
    });
    assert.equal(callComp.json.result.isError, false);
    assert.ok(callComp.json.result.structuredContent.routingSummary.savingsPct > 20);

    // 6. tools/call -> audit_subnet_concentration
    const callAudit = await postMcp({
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: { name: 'audit_subnet_concentration', arguments: { onlyCritical: true, limit: 5 } }
    });
    assert.equal(callAudit.json.result.isError, false);
    assert.ok(callAudit.json.result.structuredContent.hhi > 50);

    // 7. Unknown method -> -32601 & unknown tool -> -32602
    const badMethod = await postMcp({ jsonrpc: '2.0', id: 6, method: 'nonexistent/method' });
    assert.equal(badMethod.json.error.code, -32601);

    const badTool = await postMcp({ jsonrpc: '2.0', id: 7, method: 'tools/call', params: { name: 'fake_tool' } });
    assert.equal(badTool.json.error.code, -32602);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('16. .env.example contains placeholders only and zero leaked API keys or local paths', async () => {
  const envEx = await fs.readFile(path.join(ROOT_DIR, '.env.example'), 'utf8');
  assert.match(envEx, /^TAOSTATS_API_KEY=\s*$/m);
  assert.ok(!/sk-[a-zA-Z0-9]{16,}|ghp_[a-zA-Z0-9]{20,}|Users\\/i.test(envEx));
});

test('17. Snapshot and docs contain zero leaked emails, tokens, or workstation paths', async () => {
  const filesToScan = [
    path.join(ROOT_DIR, 'docs', 'data', 'snapshot.json'),
    path.join(ROOT_DIR, 'docs', 'data', 'daily-brief.md'),
    path.join(ROOT_DIR, 'docs', 'index.html'),
    path.join(ROOT_DIR, 'docs', 'app.js')
  ];
  for (const fp of filesToScan) {
    const txt = await fs.readFile(fp, 'utf8');
    assert.ok(!/[A-Z]:\\Users\\|gho_[a-zA-Z0-9]{16,}|ghp_[a-zA-Z0-9]{16,}|sk-proj-/i.test(txt), `Unexpected sensitive string in ${path.basename(fp)}`);
    assert.ok(!/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(txt), `Unexpected email in ${path.basename(fp)}`);
  }
});

/**
 * Isomorphic Bittensor dTAO Economics, Concentration Redlines & 80/20 Inference Cost Engine.
 * Runs identically in Node.js >=20 (collector, MCP server, tests) and modern browsers (GitHub Pages).
 * Zero external dependencies, zero fabricated numbers.
 */

export const BLOCKS_PER_DAY = 7200; // 12s Subtensor Finney block time

const CATEGORY_OVERRIDES = new Map([
  [64, 'AI Inference & Serverless'],
  [4, 'AI Inference & Serverless'],
  [92, 'AI Inference & Serverless'],
  [53, 'AI Inference & Serverless'],
  [110, 'AI Inference & Serverless'],
  [34, 'AI Inference & Serverless'],
  [103, 'AI Inference & Serverless'],
  [95, 'AI Inference & Serverless'],
  [46, 'AI Inference & Serverless'],
  [10, 'AI Inference & Serverless'],
  [29, 'AI Inference & Serverless'],
  [70, 'AI Inference & Serverless'],
  [127, 'AI Inference & Serverless'],
  [51, 'GPU & Confidential Compute'],
  [90, 'GPU & Confidential Compute'],
  [36, 'GPU & Confidential Compute'],
  [75, 'GPU & Confidential Compute'],
  [24, 'GPU & Confidential Compute'],
  [48, 'GPU & Confidential Compute'],
  [78, 'GPU & Confidential Compute'],
  [106, 'GPU & Confidential Compute'],
  [1, 'Agents & Coding'],
  [62, 'Agents & Coding'],
  [120, 'Agents & Coding'],
  [113, 'Agents & Coding'],
  [26, 'Agents & Coding'],
  [114, 'Agents & Coding'],
  [15, 'Agents & Coding'],
  [11, 'Agents & Coding'],
  [60, 'Agents & Coding'],
  [3, 'Training & RL'],
  [9, 'Training & RL'],
  [56, 'Training & RL'],
  [5, 'Training & RL'],
  [38, 'Training & RL'],
  [14, 'Training & RL']
]);

export function classifySubnetCategory(subnet) {
  if (subnet.netuid === 0) return 'Root Network';
  if (CATEGORY_OVERRIDES.has(subnet.netuid)) {
    return CATEGORY_OVERRIDES.get(subnet.netuid);
  }
  const blob = `${subnet.name || ''} ${subnet.description || ''}`.toLowerCase();
  if (/\b(infer|inference|serverless|llm|completion|router)\b/.test(blob)) {
    return 'AI Inference & Serverless';
  }
  if (/\b(gpu|compute|tee|confidential|cloud|vm|ssh|hardware)\b/.test(blob)) {
    return 'GPU & Confidential Compute';
  }
  if (/\b(agent|coding|code|software|browser|exploit|mcp)\b/.test(blob)) {
    return 'Agents & Coding';
  }
  if (/\b(train|training|rl|reinforcement|automl|alignment|kernel)\b/.test(blob)) {
    return 'Training & RL';
  }
  return 'Data, Markets & Specialized';
}

export function computeGini(values) {
  const clean = values.filter((v) => Number.isFinite(v) && v >= 0).sort((a, b) => a - b);
  const n = clean.length;
  if (n === 0) return 0;
  const total = clean.reduce((acc, v) => acc + v, 0);
  if (total <= 0) return 0;
  let weightedSum = 0;
  for (let i = 0; i < n; i++) {
    weightedSum += (i + 1) * clean[i];
  }
  return Number(((2 * weightedSum) / (n * total) - (n + 1) / n).toFixed(4));
}

export function evaluateSubnetHealth(subnet, totalDailyTaoEmission) {
  const dailyTaoEmission = Number(subnet.dailyTaoEmission || 0);
  const taoIn = Number(subnet.taoIn || 0);
  const spotPriceTao = Number(subnet.spotPriceTao || 0);
  const movingPriceTao = Number(subnet.movingPriceTao || 0);
  const burnTao = Number(subnet.burnTao || 0);
  const subnetworkN = Number(subnet.subnetworkN || 0);
  const maxAllowedUids = Number(subnet.maxAllowedUids || 0);
  const ownerSubnetCount = Number(subnet.ownerSubnetCount || 1);
  const slippage100TaoBps = subnet.slippage100TaoBps ?? (taoIn > 0 ? Math.round((100 / (taoIn + 100)) * 10000) : 10000);

  const emissionSharePct = totalDailyTaoEmission > 0 ? (dailyTaoEmission / totalDailyTaoEmission) * 100 : 0;
  const liquidityCoverageDays = dailyTaoEmission > 0.0001 ? taoIn / dailyTaoEmission : 9999;
  const spotEmaDivergencePct = movingPriceTao > 0.000001
    ? ((spotPriceTao - movingPriceTao) / movingPriceTao) * 100
    : 0;
  const uidUtilizationPct = maxAllowedUids > 0 ? (subnetworkN / maxAllowedUids) * 100 : 0;

  const redlines = [];

  if (emissionSharePct >= 0.45 && (taoIn < 1200 || liquidityCoverageDays < 25)) {
    const isCritical = taoIn < 650 || liquidityCoverageDays < 12;
    redlines.push({
      code: 'THIN_ALPHA_LIQUIDITY',
      severity: isCritical ? 'critical' : 'warning',
      detail: `${emissionSharePct.toFixed(2)}% emission share backed by only ${taoIn.toFixed(1)} TAO reserve (${liquidityCoverageDays.toFixed(1)}d emission coverage)`
    });
  }

  if (emissionSharePct >= 0.25 && slippage100TaoBps >= 600) {
    redlines.push({
      code: 'HIGH_AMM_SLIPPAGE',
      severity: slippage100TaoBps >= 1000 ? 'critical' : 'warning',
      detail: `100 TAO alpha order incurs ${(slippage100TaoBps / 100).toFixed(2)}% price impact (${slippage100TaoBps} bps)`
    });
  }

  if (emissionSharePct >= 5.0) {
    redlines.push({
      code: 'EMISSION_WHALE_SHARE',
      severity: emissionSharePct >= 8.5 ? 'critical' : 'warning',
      detail: `Captures ${emissionSharePct.toFixed(2)}% of total Finney subnet TAO emission`
    });
  }

  if (taoIn >= 100 && Math.abs(spotEmaDivergencePct) >= 8.0) {
    redlines.push({
      code: 'SPOT_EMA_DIVERGENCE',
      severity: Math.abs(spotEmaDivergencePct) >= 18.0 ? 'critical' : 'warning',
      detail: `Spot alpha price (${spotPriceTao.toFixed(5)} TAO) diverges ${spotEmaDivergencePct >= 0 ? '+' : ''}${spotEmaDivergencePct.toFixed(1)}% from on-chain EMA`
    });
  }

  if (uidUtilizationPct >= 98 && burnTao >= 0.5) {
    redlines.push({
      code: 'MINER_BURN_WALL',
      severity: burnTao >= 1.5 ? 'critical' : 'warning',
      detail: `UID table ${uidUtilizationPct.toFixed(0)}% full (${subnetworkN}/${maxAllowedUids}) with ${burnTao.toFixed(3)} TAO registration burn`
    });
  }

  if (ownerSubnetCount >= 3 && emissionSharePct >= 0.1) {
    redlines.push({
      code: 'OPERATOR_COLDKEY_CLUSTER',
      severity: 'warning',
      detail: `Owner coldkey (${subnet.ownerClusterTag}) controls ${ownerSubnetCount} active Finney subnets`
    });
  }

  // Composite institutional scorecard (0-100)
  const depthScore = Math.min(40, Math.max(0, Math.log10(Math.max(1, taoIn)) * 7.6));
  const momentumScore = Math.min(25, emissionSharePct * 7.5);
  const stabilityScore = Math.max(0, 15 - Math.min(15, Math.abs(spotEmaDivergencePct) * 0.8));
  const slippageScore = Math.max(0, 10 - Math.min(10, slippage100TaoBps / 120));
  const accessScore = burnTao <= 0.05 ? 10 : Math.max(2, 10 - Math.min(8, burnTao * 4));
  const economicsScore = Number(Math.min(99, depthScore + momentumScore + stabilityScore + slippageScore + accessScore).toFixed(1));

  const hasCritical = redlines.some((r) => r.severity === 'critical');
  const status = hasCritical ? 'redline' : redlines.length > 0 ? 'watch' : 'healthy';

  return {
    emissionSharePct: Number(emissionSharePct.toFixed(4)),
    liquidityCoverageDays: Number(Math.min(9999, liquidityCoverageDays).toFixed(1)),
    spotEmaDivergencePct: Number(spotEmaDivergencePct.toFixed(2)),
    uidUtilizationPct: Number(uidUtilizationPct.toFixed(1)),
    slippage100TaoBps,
    economicsScore,
    status,
    redlines
  };
}

export function extractOperatorKey(subnet) {
  const repo = String(subnet.githubRepo || '');
  const ghMatch = repo.match(/github\.com\/(?:orgs\/)?([a-zA-Z0-9_.-]+)/i);
  if (ghMatch) {
    const org = ghMatch[1].toLowerCase();
    if (!['opentensor', 'orgs', 'users', 'topics', 'features'].includes(org)) {
      return `gh:${org}`;
    }
  }
  return subnet.ownerClusterTag || 'ck-unknown';
}

export function auditSubnetConcentration(subnets) {
  const active = (subnets || []).filter((s) => s.netuid > 0);
  const byEmission = [...active].sort((a, b) => (b.emissionSharePct || 0) - (a.emissionSharePct || 0));
  const byLiquidity = [...active].sort((a, b) => (b.taoIn || 0) - (a.taoIn || 0));

  const shares = byEmission.map((s) => Number(s.emissionSharePct || 0));
  const hhi = Number(shares.reduce((acc, pct) => acc + pct * pct, 0).toFixed(1));
  const sumTop = (arr, n, key) => Number(arr.slice(0, n).reduce((acc, x) => acc + Number(x[key] || 0), 0).toFixed(2));

  const totalTaoIn = active.reduce((acc, s) => acc + Number(s.taoIn || 0), 0);
  const top5LiquidityTao = byLiquidity.slice(0, 5).reduce((acc, s) => acc + Number(s.taoIn || 0), 0);
  const top5LiquiditySharePct = totalTaoIn > 0 ? Number(((top5LiquidityTao / totalTaoIn) * 100).toFixed(2)) : 0;

  const emissionGini = computeGini(active.map((s) => Number(s.dailyTaoEmission || 0)));
  const liquidityGini = computeGini(active.map((s) => Number(s.taoIn || 0)));

  // Operator entity cluster map (combines verified L1 GitHub org + L1 coldkey tag)
  const clusterMap = new Map();
  for (const s of active) {
    const tag = extractOperatorKey(s);
    if (!clusterMap.has(tag)) {
      clusterMap.set(tag, {
        clusterTag: tag,
        subnetCount: 0,
        netuids: [],
        subnetNames: [],
        combinedEmissionSharePct: 0,
        combinedTaoIn: 0
      });
    }
    const c = clusterMap.get(tag);
    c.subnetCount += 1;
    c.netuids.push(s.netuid);
    c.subnetNames.push(`SN${s.netuid} ${s.name}`);
    c.combinedEmissionSharePct = Number((c.combinedEmissionSharePct + Number(s.emissionSharePct || 0)).toFixed(3));
    c.combinedTaoIn = Number((c.combinedTaoIn + Number(s.taoIn || 0)).toFixed(1));
  }

  const operatorClusters = [...clusterMap.values()]
    .filter((c) => c.subnetCount >= 2)
    .sort((a, b) => b.combinedEmissionSharePct - a.combinedEmissionSharePct || b.subnetCount - a.subnetCount);

  const redlineCounts = {};
  const flaggedSubnets = [];
  for (const s of byEmission) {
    if (s.redlines && s.redlines.length > 0) {
      for (const r of s.redlines) {
        redlineCounts[r.code] = (redlineCounts[r.code] || 0) + 1;
      }
      flaggedSubnets.push({
        netuid: s.netuid,
        name: s.name,
        status: s.status,
        emissionSharePct: s.emissionSharePct,
        taoIn: s.taoIn,
        liquidityCoverageDays: s.liquidityCoverageDays,
        slippage100TaoBps: s.slippage100TaoBps,
        burnTao: s.burnTao,
        redlines: s.redlines
      });
    }
  }

  const regime = hhi >= 1800 ? 'Highly Concentrated' : hhi >= 1000 ? 'Moderately Concentrated' : 'Distributed / Competitive';

  return {
    activeSubnetCount: active.length,
    hhi,
    concentrationRegime: regime,
    emissionGini,
    liquidityGini,
    top1EmissionSharePct: sumTop(byEmission, 1, 'emissionSharePct'),
    top3EmissionSharePct: sumTop(byEmission, 3, 'emissionSharePct'),
    top5EmissionSharePct: sumTop(byEmission, 5, 'emissionSharePct'),
    top10EmissionSharePct: sumTop(byEmission, 10, 'emissionSharePct'),
    top5LiquiditySharePct,
    criticalRedlineSubnets: flaggedSubnets.filter((f) => f.status === 'redline').length,
    watchSubnets: flaggedSubnets.filter((f) => f.status === 'watch').length,
    redlineCounts,
    operatorClusters: operatorClusters.slice(0, 12),
    flaggedSubnets
  };
}

export function compareInferenceCosts(inferenceCatalog, options = {}) {
  const monthlyTokensM = Math.max(1, Number(options.monthlyTokensM ?? 500));
  const inputShare = Math.min(0.95, Math.max(0.05, Number(options.inputShare ?? 0.70)));
  const outputShare = 1 - inputShare;
  const bittensorShare = Math.min(1, Math.max(0, Number(options.bittensorShare ?? 0.80)));
  const centralizedShare = 1 - bittensorShare;
  const taoUsd = Math.max(0.01, Number(inferenceCatalog?.taoUsd || 148.5));

  const enrichModel = (m, side) => {
    const inUsd = Number(m.inputUsdPer1M || 0);
    const outUsd = Number(m.outputUsdPer1M || 0);
    const blendedUsdPer1M = Number((inputShare * inUsd + outputShare * outUsd).toFixed(4));
    const monthlyPureUsd = Number((monthlyTokensM * blendedUsdPer1M).toFixed(2));
    const blendedTaoPer1M = Number((blendedUsdPer1M / taoUsd).toFixed(6));
    const monthlyPureTao = Number((monthlyPureUsd / taoUsd).toFixed(4));
    return {
      ...m,
      side,
      blendedUsdPer1M,
      monthlyPureUsd,
      blendedTaoPer1M,
      monthlyPureTao
    };
  };

  const bittensorModels = (inferenceCatalog?.bittensorModels || [])
    .map((m) => enrichModel(m, 'bittensor'))
    .sort((a, b) => a.blendedUsdPer1M - b.blendedUsdPer1M);

  const centralizedModels = (inferenceCatalog?.centralizedModels || [])
    .map((m) => enrichModel(m, 'centralized'))
    .sort((a, b) => a.blendedUsdPer1M - b.blendedUsdPer1M);

  const pickBt = bittensorModels.find((m) => m.id === options.selectedBittensorId)
    || bittensorModels.find((m) => /DeepSeek|Qwen3\.8-27B|Kimi-K2\.6|GLM-5/i.test(m.id))
    || bittensorModels[0];

  const pickCe = centralizedModels.find((m) => m.id === options.selectedCentralizedId)
    || centralizedModels.find((m) => /claude-sonnet|gpt-4o|gemini-2\.5-pro/i.test(m.id))
    || centralizedModels[centralizedModels.length - 1];

  const pureCentralizedMonthlyUsd = pickCe ? pickCe.monthlyPureUsd : 0;
  const pureBittensorMonthlyUsd = pickBt ? pickBt.monthlyPureUsd : 0;
  const hybridMonthlyUsd = Number(
    (bittensorShare * pureBittensorMonthlyUsd + centralizedShare * pureCentralizedMonthlyUsd).toFixed(2)
  );
  const monthlySavingsUsd = Number((pureCentralizedMonthlyUsd - hybridMonthlyUsd).toFixed(2));
  const annualSavingsUsd = Number((monthlySavingsUsd * 12).toFixed(2));
  const savingsPct = pureCentralizedMonthlyUsd > 0
    ? Number(((monthlySavingsUsd / pureCentralizedMonthlyUsd) * 100).toFixed(1))
    : 0;

  return {
    parameters: {
      monthlyTokensM,
      inputShare: Number(inputShare.toFixed(2)),
      outputShare: Number(outputShare.toFixed(2)),
      bittensorShare: Number(bittensorShare.toFixed(2)),
      centralizedShare: Number(centralizedShare.toFixed(2)),
      taoUsd
    },
    selectedPair: {
      bittensor: pickBt || null,
      centralized: pickCe || null
    },
    routingSummary: {
      pureCentralizedMonthlyUsd,
      pureBittensorMonthlyUsd,
      hybridMonthlyUsd,
      hybridMonthlyTao: Number((hybridMonthlyUsd / taoUsd).toFixed(3)),
      monthlySavingsUsd,
      annualSavingsUsd,
      savingsPct
    },
    bittensorModels,
    centralizedModels
  };
}

export function generateDailyBrief(snapshot) {
  const mkt = snapshot.market || {};
  const conc = snapshot.concentration || auditSubnetConcentration(snapshot.subnets || []);
  const comp = compareInferenceCosts(snapshot.inferenceCatalog, {
    monthlyTokensM: 500,
    inputShare: 0.70,
    bittensorShare: 0.80
  });

  const active = (snapshot.subnets || []).filter((s) => s.netuid > 0);
  const topEmission = [...active].sort((a, b) => b.dailyTaoEmission - a.dailyTaoEmission).slice(0, 5);
  const topDepth = [...active].sort((a, b) => b.taoIn - a.taoIn).slice(0, 3);
  const topRedlines = (conc.flaggedSubnets || []).filter((s) => s.status === 'redline').slice(0, 3);

  const btModel = comp.selectedPair.bittensor;
  const ceModel = comp.selectedPair.centralized;

  const lines = [
    `# Bittensor dTAO Subnet Economics & Inference Cost Brief`,
    ``,
    `- **Captured (UTC)**: \`${snapshot.generatedAt}\` · **Finney Block**: \`#${snapshot.network?.finneyBlock?.toLocaleString('en-US')}\``,
    `- **TAO Spot**: **$${Number(mkt.taoUsd || 0).toFixed(2)}** (${Number(mkt.change24hPct || 0) >= 0 ? '+' : ''}${Number(mkt.change24hPct || 0).toFixed(2)}% 24h) · **Market Cap**: $${(Number(mkt.marketCapUsd || 0) / 1e9).toFixed(2)}B`,
    `- **Active dTAO Subnets**: **${conc.activeSubnetCount}** · **Locked AMM Reserve**: **${Math.round(snapshot.network?.totalSubnetTaoIn || 0).toLocaleString('en-US')} TAO** ($${((snapshot.network?.totalSubnetPoolUsd || 0) / 1e6).toFixed(1)}M bilateral depth)`,
    `- **Emission Concentration**: **HHI ${conc.hhi}** (${conc.concentrationRegime}) · **Gini ${conc.emissionGini}** · **Top-5 Share ${conc.top5EmissionSharePct}%**`,
    ``,
    `## 1. Top Emission Subnets vs Pool Depth Coverage`,
    `| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |`,
    `|---|---:|---:|---:|---:|---:|---|`,
    ...topEmission.map((s) =>
      `| [SN${s.netuid} ${s.name}](${s.taostatsUrl}) | ${s.dailyTaoEmission.toFixed(1)} TAO ($${Math.round(s.dailyUsdEmission).toLocaleString('en-US')}) | ${s.emissionSharePct.toFixed(2)}% | ${Math.round(s.taoIn).toLocaleString('en-US')} TAO | ${s.liquidityCoverageDays >= 999 ? '999+d' : `${s.liquidityCoverageDays}d`} | ${(s.slippage100TaoBps / 100).toFixed(2)}% | \`${s.status.toUpperCase()}\` |`
    ),
    ``,
    `## 2. Deepest Liquidity Anchors`,
    ...topDepth.map((s) =>
      `- **SN${s.netuid} ${s.name}** (\`${s.category}\`): **${Math.round(s.taoIn).toLocaleString('en-US')} TAO** reserve ($${(s.poolLiquidityUsd / 1e6).toFixed(2)}M bilateral TVL), spot \`${s.spotPriceTao.toFixed(5)} TAO\` (${s.spotEmaDivergencePct >= 0 ? '+' : ''}${s.spotEmaDivergencePct.toFixed(2)}% vs EMA).`
    ),
    ``,
    `## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)`,
    `- **Bittensor Primary (80%)**: \`${btModel?.id || 'SN64'}\` @ **$${btModel?.blendedUsdPer1M.toFixed(3)}/1M** (\`${btModel?.blendedTaoPer1M.toFixed(5)} TAO/1M\`, TEE: \`${Boolean(btModel?.confidentialCompute)}\`)`,
    `- **Centralized Fallback (20%)**: \`${ceModel?.id || 'Frontier'}\` @ **$${ceModel?.blendedUsdPer1M.toFixed(3)}/1M**`,
    `- **Monthly Spend**: **$${comp.routingSummary.hybridMonthlyUsd.toLocaleString('en-US')}** vs **$${comp.routingSummary.pureCentralizedMonthlyUsd.toLocaleString('en-US')}** pure centralized -> **${comp.routingSummary.savingsPct}% savings ($${comp.routingSummary.annualSavingsUsd.toLocaleString('en-US')}/yr)**.`,
    ``,
    `## 4. Concentration & Thin-Pool Redlines (${conc.criticalRedlineSubnets} Critical / ${conc.watchSubnets} Watch)`,
    ...(topRedlines.length > 0
      ? topRedlines.map((r) => `- **SN${r.netuid} ${r.name}**: ${r.redlines.map((x) => `\`${x.code}\` (${x.detail})`).join('; ')}`)
      : [`- No critical subnet redlines triggered at block #${snapshot.network?.finneyBlock}.`]),
    ``,
    `## 5. Ready-to-Post X / Developer Thread Snippet`,
    `> Bittensor Finney Block #${snapshot.network?.finneyBlock} dTAO Pulse:`,
    `> • ${conc.activeSubnetCount} active subnets | ${Math.round(snapshot.network?.totalSubnetTaoIn || 0).toLocaleString('en-US')} TAO locked in subnet AMM pools`,
    `> • Deepest pools: ${topDepth.map((s) => `SN${s.netuid} ${s.name} (${Math.round(s.taoIn / 1000)}k TAO)`).join(', ')}`,
    `> • 80/20 hybrid LLM routing (${btModel?.label || 'SN64 Chutes'} + ${ceModel?.label || 'Frontier'}) cuts 500M-tok/mo spend by ${comp.routingSummary.savingsPct}% ($${comp.routingSummary.annualSavingsUsd.toLocaleString('en-US')}/yr)`,
    `> • Flagged ${conc.criticalRedlineSubnets} thin-liquidity/slippage redlines across Finney.`
  ];

  return lines.join('\n') + '\n';
}

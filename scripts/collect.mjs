#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchJson } from '../src/lib/http-client.mjs';
import {
  decodeAllDynamicInfo,
  decodeAllSubnetsInfoV2,
  decodeSimSwapTaoForAlpha,
  subtensorRpc
} from '../src/lib/scale-subtensor.mjs';
import {
  BLOCKS_PER_DAY,
  classifySubnetCategory,
  extractOperatorKey,
  evaluateSubnetHealth,
  auditSubnetConcentration,
  compareInferenceCosts,
  generateDailyBrief
} from '../src/lib/economics-engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'docs', 'data');

const RAO_100_TAO = 100_000_000_000; // 100 TAO in rao

async function fetchTaoMarket() {
  let cg = null;
  let coinbaseSpot = null;

  try {
    const arr = await fetchJson(
      'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bittensor&price_change_percentage=24h,7d'
    );
    if (Array.isArray(arr) && arr[0]) cg = arr[0];
  } catch (err) {
    console.warn(`[collect] CoinGecko primary warning: ${err.message}`);
  }

  try {
    const cb = await fetchJson('https://api.coinbase.com/v2/prices/TAO-USD/spot');
    coinbaseSpot = Number(cb?.data?.amount || 0);
  } catch (err) {
    console.warn(`[collect] Coinbase secondary warning: ${err.message}`);
  }

  const taoUsd = Number(cg?.current_price || coinbaseSpot || 0);
  if (!(taoUsd > 0)) {
    throw new Error('Failed to fetch live TAO/USD price from both CoinGecko and Coinbase');
  }

  return {
    taoUsd: Number(taoUsd.toFixed(2)),
    coinbaseSpotUsd: coinbaseSpot > 0 ? Number(coinbaseSpot.toFixed(2)) : Number(taoUsd.toFixed(2)),
    marketCapUsd: Math.round(Number(cg?.market_cap || 0)),
    fdvUsd: Math.round(Number(cg?.fully_diluted_valuation || cg?.market_cap || 0)),
    volume24hUsd: Math.round(Number(cg?.total_volume || 0)),
    high24hUsd: Number(Number(cg?.high_24h || taoUsd).toFixed(2)),
    low24hUsd: Number(Number(cg?.low_24h || taoUsd).toFixed(2)),
    change24hPct: Number(Number(cg?.price_change_percentage_24h || 0).toFixed(2)),
    change7dPct: Number(Number(cg?.price_change_percentage_7d_in_currency || 0).toFixed(2)),
    circulatingSupply: Number(Number(cg?.circulating_supply || 0).toFixed(0)),
    source: cg ? 'CoinGecko + Coinbase Spot Cross-Check' : 'Coinbase Spot Public API'
  };
}

async function fetchTaostatsOptionalUpgrade() {
  const apiKey = (process.env.TAOSTATS_API_KEY || '').trim();
  if (!apiKey) {
    return { enabled: false, mode: 'zero-key-subtensor-l1' };
  }
  try {
    const data = await fetchJson('https://api.taostats.io/api/dtao/pool/v1?limit=50', {
      headers: { Authorization: apiKey }
    });
    return {
      enabled: true,
      mode: 'taostats-v1-authenticated',
      recordsSynced: Array.isArray(data?.data) ? data.data.length : 0
    };
  } catch (err) {
    return {
      enabled: false,
      mode: `taostats-fallback-to-l1 (${err.message.slice(0, 60)})`
    };
  }
}

async function fetchLiveInferenceCatalog(taoUsd) {
  // 1. Live Bittensor SN64 Chutes decentralized LLM catalog
  const chutesRaw = await fetchJson('https://llm.chutes.ai/v1/models');
  const chutesList = Array.isArray(chutesRaw?.data) ? chutesRaw.data : [];
  if (chutesList.length === 0) {
    throw new Error('Chutes SN64 /v1/models returned 0 models');
  }

  const preferredChutesPatterns = [
    /Qwen4-35B-A3B-TEE/i,
    /Qwen3\.8-27B-TEE/i,
    /gemma-4-31B-turbo-TEE/i,
    /DeepSeek-V4\.1-Flash/i,
    /Kimi-K2\.6-TEE/i,
    /Qwen3\.5-397B-A17B-TEE/i,
    /Kimi-K2\.7-Code/i,
    /DeepSeek-V4-Pro/i,
    /GLM-5\.1-TEE/i,
    /Qwen4-Max/i
  ];

  const pickedChutes = [];
  const seenIds = new Set();
  for (const pat of preferredChutesPatterns) {
    const found = chutesList.find((m) => pat.test(m.id) && !seenIds.has(m.id));
    if (found) {
      seenIds.add(found.id);
      pickedChutes.push(found);
    }
  }
  for (const m of chutesList) {
    if (pickedChutes.length >= 10) break;
    if (!seenIds.has(m.id) && Number(m.pricing?.prompt) > 0 && Number(m.pricing?.completion) > 0) {
      seenIds.add(m.id);
      pickedChutes.push(m);
    }
  }

  const bittensorModels = pickedChutes.map((m) => {
    const inputUsdPer1M = Number(m.pricing?.prompt ?? m.price?.input?.usd ?? 0);
    const outputUsdPer1M = Number(m.pricing?.completion ?? m.price?.output?.usd ?? 0);
    const inputTaoPer1M = Number(m.price?.input?.tao ?? (inputUsdPer1M / taoUsd));
    const outputTaoPer1M = Number(m.price?.output?.tao ?? (outputUsdPer1M / taoUsd));
    const shortName = m.id.split('/').pop();
    return {
      id: m.id,
      label: `SN64 · ${shortName}`,
      provider: 'Bittensor SN64 (Chutes)',
      netuid: 64,
      inputUsdPer1M: Number(inputUsdPer1M.toFixed(4)),
      outputUsdPer1M: Number(outputUsdPer1M.toFixed(4)),
      inputTaoPer1M: Number(inputTaoPer1M.toFixed(6)),
      outputTaoPer1M: Number(outputTaoPer1M.toFixed(6)),
      contextLength: Number(m.context_length || m.max_model_len || 131072),
      confidentialCompute: Boolean(m.confidential_compute),
      quantization: m.quantization || 'fp8',
      sourceUrl: 'https://llm.chutes.ai/v1/models'
    };
  });

  // 2. Live Centralized Frontier API rates from OpenRouter public catalog
  const orRaw = await fetchJson('https://openrouter.ai/api/v1/models');
  const orList = Array.isArray(orRaw?.data) ? orRaw.data : [];
  if (orList.length === 0) {
    throw new Error('OpenRouter /api/v1/models returned 0 models');
  }

  const frontierTargets = [
    { match: /^anthropic\/claude-sonnet-4\.6$|^anthropic\/claude-sonnet-4\.5$|^anthropic\/claude-3\.7-sonnet$/, provider: 'Anthropic' },
    { match: /^anthropic\/claude-opus-4\.6$|^anthropic\/claude-opus-4\.5$|^anthropic\/claude-opus-4$/, provider: 'Anthropic' },
    { match: /^openai\/gpt-4o$|^openai\/gpt-4\.1$/, provider: 'OpenAI' },
    { match: /^openai\/gpt-4o-mini$|^openai\/gpt-4\.1-mini$/, provider: 'OpenAI' },
    { match: /^openai\/o3$|^openai\/o3-mini$|^openai\/o4-mini$/, provider: 'OpenAI' },
    { match: /^google\/gemini-2\.5-pro$|^google\/gemini-2\.5-pro-preview$/, provider: 'Google' },
    { match: /^google\/gemini-2\.5-flash$|^google\/gemini-2\.5-flash-preview$/, provider: 'Google' },
    { match: /^deepseek\/deepseek-r1-0528$|^deepseek\/deepseek-r1$/, provider: 'DeepSeek Official' },
    { match: /^deepseek\/deepseek-chat-v3\.1$|^deepseek\/deepseek-chat$/, provider: 'DeepSeek Official' }
  ];

  const centralizedModels = [];
  const seenCe = new Set();
  for (const target of frontierTargets) {
    const hit = orList.find((m) => target.match.test(m.id) && !seenCe.has(m.id) && Number(m.pricing?.prompt) > 0);
    if (hit) {
      seenCe.add(hit.id);
      const inUsd = Number(hit.pricing.prompt) * 1_000_000;
      const outUsd = Number(hit.pricing.completion) * 1_000_000;
      centralizedModels.push({
        id: hit.id,
        label: hit.name || hit.id,
        provider: target.provider,
        netuid: null,
        inputUsdPer1M: Number(inUsd.toFixed(4)),
        outputUsdPer1M: Number(outUsd.toFixed(4)),
        contextLength: Number(hit.context_length || 128000),
        confidentialCompute: false,
        sourceUrl: 'https://openrouter.ai/api/v1/models'
      });
    }
  }

  return {
    capturedAt: new Date().toISOString(),
    taoUsd,
    chutesTotalLiveModels: chutesList.length,
    openRouterTotalCatalogModels: orList.length,
    bittensorModels,
    centralizedModels
  };
}

async function measureOnChainSlippageMap(rpcUrl, targetSubnets) {
  const slippageMap = new Map();
  const batchSize = 6;
  for (let i = 0; i < targetSubnets.length; i += batchSize) {
    const slice = targetSubnets.slice(i, i + batchSize);
    await Promise.all(
      slice.map(async (sub) => {
        if (!(sub.taoIn > 0 && sub.alphaIn > 0)) return;
        try {
          const rawBytes = await subtensorRpc(rpcUrl, 'swap_simSwapTaoForAlpha', [sub.netuid, RAO_100_TAO]);
          const sim = decodeSimSwapTaoForAlpha(rawBytes);
          const spotPrice = sub.taoIn / sub.alphaIn;
          const idealAlpha = 100 / spotPrice;
          const impactPct = idealAlpha > 0 ? Math.max(0, ((idealAlpha - sim.alphaReceived) / idealAlpha) * 100) : 100;
          slippageMap.set(sub.netuid, {
            slippage100TaoBps: Math.round(impactPct * 100),
            sim100TaoAlphaOut: Number(sim.alphaReceived.toFixed(3)),
            sim100TaoFee: Number(sim.taoFee.toFixed(5)),
            slippageSource: 'subtensor-rpc-simSwap'
          });
        } catch {
          // Graceful fallback to constant-product pool formula
        }
      })
    );
  }
  return slippageMap;
}

export async function collectSnapshot() {
  const rpcUrl = (process.env.SUBTENSOR_RPC_URL || 'https://entrypoint-finney.opentensor.ai').trim();

  const [header, lockCostRaw, dynBytes, subV2Bytes, market, taostatsStatus] = await Promise.all([
    subtensorRpc(rpcUrl, 'chain_getHeader'),
    subtensorRpc(rpcUrl, 'subnetInfo_getLockCost'),
    subtensorRpc(rpcUrl, 'subnetInfo_getAllDynamicInfo'),
    subtensorRpc(rpcUrl, 'subnetInfo_getSubnetsInfo_v2'),
    fetchTaoMarket(),
    fetchTaostatsOptionalUpgrade()
  ]);

  const finneyBlock = parseInt(header.number, 16);
  const subnetLockCostTao = Number((Number(lockCostRaw) / 1e9).toFixed(2));

  const dynamicList = decodeAllDynamicInfo(dynBytes);
  const subnetV2List = decodeAllSubnetsInfoV2(subV2Bytes);
  const v2ByNetuid = new Map(subnetV2List.map((s) => [s.netuid, s]));

  // Count subnets per operator entity (verified GitHub org or coldkey, excluding SN0 Root)
  const ownerCounts = new Map();
  for (const d of dynamicList) {
    if (d.netuid === 0) continue;
    const v2 = v2ByNetuid.get(d.netuid);
    const repo = d.subnetIdentity?.githubRepo || v2?.identity?.githubRepo || '';
    const opKey = extractOperatorKey({ githubRepo: repo, ownerClusterTag: d.ownerColdkeyRaw });
    ownerCounts.set(opKey, (ownerCounts.get(opKey) || 0) + 1);
  }

  // Select top 24 emission + flagship inference subnets for live L1 swap_simSwapTaoForAlpha verification
  const prioritySimTargets = [...dynamicList]
    .filter((d) => d.netuid > 0)
    .sort((a, b) => b.taoInEmission - a.taoInEmission);
  const simSet = new Map();
  for (const d of prioritySimTargets.slice(0, 20)) simSet.set(d.netuid, d);
  for (const netuid of [1, 4, 51, 62, 64, 90, 110, 120]) {
    const found = dynamicList.find((x) => x.netuid === netuid);
    if (found) simSet.set(netuid, found);
  }

  const [slippageMap, inferenceCatalog] = await Promise.all([
    measureOnChainSlippageMap(rpcUrl, [...simSet.values()]),
    fetchLiveInferenceCatalog(market.taoUsd)
  ]);

  const activeDyn = dynamicList.filter((d) => d.netuid > 0);
  const totalDailyTaoEmission = activeDyn.reduce((acc, d) => acc + d.taoInEmission * BLOCKS_PER_DAY, 0);

  const subnets = activeDyn.map((d) => {
    const v2 = v2ByNetuid.get(d.netuid);
    const id = d.subnetIdentity || v2?.identity || null;
    const rawName = id?.subnetName || d.subnetName || `Subnet ${d.netuid}`;
    const spotPriceTao = d.alphaIn > 0 ? d.taoIn / d.alphaIn : 0;
    const spotPriceUsd = spotPriceTao * market.taoUsd;
    const dailyTaoEmission = d.taoInEmission * BLOCKS_PER_DAY;
    const dailyUsdEmission = dailyTaoEmission * market.taoUsd;
    const poolLiquidityUsd = d.taoIn * 2 * market.taoUsd;
    const circulatingAlpha = d.alphaIn + d.alphaOut;
    const alphaMarketCapUsd = circulatingAlpha * spotPriceUsd;
    const simInfo = slippageMap.get(d.netuid);
    const fallbackSlippageBps = d.taoIn > 0 ? Math.round((100 / (d.taoIn + 100)) * 10000) : 10000;

    const baseRecord = {
      netuid: d.netuid,
      name: rawName,
      symbol: d.tokenSymbol || 'α',
      description: (id?.description || '').slice(0, 220),
      githubRepo: id?.githubRepo || '',
      subnetUrl: id?.subnetUrl || '',
      taostatsUrl: `https://taostats.io/subnets/${d.netuid}`,
      ownerClusterTag: extractOperatorKey({ githubRepo: id?.githubRepo || '', ownerClusterTag: d.ownerClusterTag }),
      ownerSubnetCount: ownerCounts.get(extractOperatorKey({ githubRepo: id?.githubRepo || '', ownerClusterTag: d.ownerColdkeyRaw })) || 1,
      tempo: d.tempo || v2?.tempo || 360,
      subnetworkN: v2?.subnetworkN ?? 0,
      maxAllowedUids: v2?.maxAllowedUids ?? 256,
      maxAllowedValidators: v2?.maxAllowedValidators ?? 64,
      immunityPeriod: v2?.immunityPeriod ?? 0,
      burnTao: Number((v2?.burnTao ?? 0).toFixed(4)),
      burnUsd: Number(((v2?.burnTao ?? 0) * market.taoUsd).toFixed(2)),
      taoIn: Number(d.taoIn.toFixed(2)),
      alphaIn: Number(d.alphaIn.toPrecision(4)),
      alphaOut: Number(d.alphaOut.toPrecision(4)),
      spotPriceTao: Number(spotPriceTao.toFixed(6)),
      spotPriceUsd: Number(spotPriceUsd.toFixed(4)),
      movingPriceTao: Number(d.movingPriceTao.toFixed(6)),
      poolLiquidityUsd: Math.round(poolLiquidityUsd),
      alphaMarketCapUsd: Math.round(alphaMarketCapUsd),
      subnetVolumeTao: Number(d.subnetVolumeTao.toFixed(2)),
      subnetVolumeUsd: Math.round(d.subnetVolumeTao * market.taoUsd),
      taoInEmissionPerBlock: Number(d.taoInEmission.toFixed(6)),
      dailyTaoEmission: Number(dailyTaoEmission.toFixed(3)),
      dailyUsdEmission: Number(dailyUsdEmission.toFixed(2)),
      slippage100TaoBps: simInfo ? simInfo.slippage100TaoBps : fallbackSlippageBps,
      slippageSource: simInfo ? simInfo.slippageSource : 'amm-constant-product'
    };

    const category = classifySubnetCategory(baseRecord);
    const health = evaluateSubnetHealth(baseRecord, totalDailyTaoEmission);

    return {
      ...baseRecord,
      category,
      ...health
    };
  }).sort((a, b) => b.dailyTaoEmission - a.dailyTaoEmission);

  const totalSubnetTaoIn = subnets.reduce((acc, s) => acc + s.taoIn, 0);
  const concentration = auditSubnetConcentration(subnets);
  const defaultComparison = compareInferenceCosts(inferenceCatalog, {
    monthlyTokensM: 500,
    inputShare: 0.70,
    bittensorShare: 0.80
  });

  const snapshot = {
    schemaVersion: '1.0.0',
    generatedAt: new Date().toISOString(),
    sources: {
      subtensorRpc: rpcUrl,
      marketOracle: market.source,
      bittensorInferenceGateway: 'https://llm.chutes.ai/v1/models',
      centralizedBenchmarkCatalog: 'https://openrouter.ai/api/v1/models',
      taostatsUpgrade: taostatsStatus
    },
    network: {
      chain: 'Bittensor Finney Mainnet',
      finneyBlock,
      parentBlockPrefix: String(header.parentHash || '').slice(0, 14),
      activeSubnets: subnets.length,
      rootIncludedTotal: dynamicList.length,
      subnetLockCostTao,
      subnetLockCostUsd: Math.round(subnetLockCostTao * market.taoUsd),
      totalSubnetTaoIn: Number(totalSubnetTaoIn.toFixed(2)),
      totalSubnetPoolUsd: Math.round(totalSubnetTaoIn * 2 * market.taoUsd),
      totalDailyTaoEmission: Number(totalDailyTaoEmission.toFixed(2)),
      totalDailyUsdEmission: Math.round(totalDailyTaoEmission * market.taoUsd),
      l1SimSwapVerifiedSubnets: slippageMap.size
    },
    market,
    concentration,
    inferenceCatalog,
    defaultRoutingBenchmark: defaultComparison.routingSummary,
    subnets
  };

  return snapshot;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const started = Date.now();
  const snapshot = await collectSnapshot();
  const brief = generateDailyBrief(snapshot);

  if (!dryRun) {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(path.join(DATA_DIR, 'snapshot.json'), JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
    await fs.writeFile(path.join(DATA_DIR, 'daily-brief.md'), brief, 'utf8');
  }

  const elapsedSec = ((Date.now() - started) / 1000).toFixed(2);
  console.log(
    `[collect] OK in ${elapsedSec}s | Finney #${snapshot.network.finneyBlock} | TAO $${snapshot.market.taoUsd} | ` +
    `${snapshot.network.activeSubnets} dTAO subnets | ${snapshot.network.l1SimSwapVerifiedSubnets} L1 simSwap quotes | ` +
    `HHI ${snapshot.concentration.hhi} | 80/20 savings ${snapshot.defaultRoutingBenchmark.savingsPct}%` +
    (dryRun ? ' (dry-run)' : ' -> docs/data/snapshot.json')
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error('[collect] FATAL:', err);
    process.exit(1);
  });
}

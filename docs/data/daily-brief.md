# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-25T13:43:51.290Z` · **Finney Block**: `#9,800,148`
- **TAO Spot**: **$169.46** (+0.11% 24h) · **Market Cap**: $1.99B
- **Active dTAO Subnets**: **143** · **Locked AMM Reserve**: **1,833,066 TAO** ($621.3M bilateral depth)
- **Emission Concentration**: **HHI 309.2** (Distributed / Competitive) · **Gini 0.7463** · **Top-5 Share 27.63%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 135.3 TAO ($22,927) | 9.05% | 2,131 TAO | 15.8d | 4.53% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 108.4 TAO ($18,369) | 7.25% | 186,702 TAO | 999+d | 0.10% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 66.9 TAO ($11,336) | 4.47% | 5,996 TAO | 89.6d | 1.69% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 52.7 TAO ($8,929) | 3.52% | 181,047 TAO | 999+d | 0.11% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 49.8 TAO ($8,440) | 3.33% | 72,124 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **186,702 TAO** reserve ($63.28M bilateral TVL), spot `0.11180 TAO` (+2.16% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **181,047 TAO** reserve ($61.36M bilateral TVL), spot `0.05639 TAO` (+0.17% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,430 TAO** reserve ($43.53M bilateral TVL), spot `0.04564 TAO` (+0.27% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00307 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (8 Critical / 22 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.05% emission share backed by only 2131.4 TAO reserve (15.8d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 9.05% of total Finney subnet TAO emission)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (3.30% emission share backed by only 489.3 TAO reserve (9.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 17.00% price impact (1700 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02523 TAO) diverges +52.0% from on-chain EMA)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.46% emission share backed by only 768.9 TAO reserve (20.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.55% price impact (1155 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9800148 dTAO Pulse:
> • 143 active subnets | 1,833,066 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (187k TAO), SN64 Chutes (181k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 8 thin-liquidity/slippage redlines across Finney.

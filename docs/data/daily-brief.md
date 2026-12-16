# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-16T21:02:15.516Z` · **Finney Block**: `#9,737,547`
- **TAO Spot**: **$149.89** (+2.95% 24h) · **Market Cap**: $1.76B
- **Active dTAO Subnets**: **139** · **Locked AMM Reserve**: **1,859,153 TAO** ($557.3M bilateral depth)
- **Emission Concentration**: **HHI 296.2** (Distributed / Competitive) · **Gini 0.7278** · **Top-5 Share 26.77%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 133.6 TAO ($20,024) | 8.96% | 959 TAO | 7.2d | 9.49% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 97.6 TAO ($14,635) | 6.55% | 179,098 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 61.3 TAO ($9,190) | 4.11% | 2,569 TAO | 41.9d | 3.79% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 54.6 TAO ($8,182) | 3.66% | 4,848 TAO | 88.8d | 2.07% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.9 TAO ($7,786) | 3.48% | 186,021 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **186,021 TAO** reserve ($55.77M bilateral TVL), spot `0.05649 TAO` (+0.07% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **179,098 TAO** reserve ($53.69M bilateral TVL), spot `0.10219 TAO` (+0.88% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,660 TAO** reserve ($40.07M bilateral TVL), spot `0.04929 TAO` (-0.39% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `dealignai/GLM-5.3-Flash-UNCENSORED-TEE` @ **$0.281/1M** (`0.00187 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$499.7** vs **$1,937.5** pure centralized -> **74.2% savings ($17,253.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (14 Critical / 25 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (8.96% emission share backed by only 958.9 TAO reserve (7.2d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 9.49% price impact (949 bps)); `EMISSION_WHALE_SHARE` (Captures 8.96% of total Finney subnet TAO emission)
- **SN84 Soren**: `THIN_ALPHA_LIQUIDITY` (3.17% emission share backed by only 860.9 TAO reserve (18.2d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 10.45% price impact (1045 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN82 Noah**: `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.25% price impact (625 bps)); `MINER_BURN_WALL` (UID table 100% full (82/82) with 4.701 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9737547 dTAO Pulse:
> • 139 active subnets | 1,859,153 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (186k TAO), SN51 lium.io (179k TAO), SN4 Targon (134k TAO)
> • 80/20 hybrid LLM routing (SN64 · GLM-5.3-Flash-UNCENSORED-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 74.2% ($17,253.6/yr)
> • Flagged 14 thin-liquidity/slippage redlines across Finney.

# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-17T05:49:49.548Z` · **Finney Block**: `#9,740,177`
- **TAO Spot**: **$156.32** (+3.06% 24h) · **Market Cap**: $1.83B
- **Active dTAO Subnets**: **139** · **Locked AMM Reserve**: **1,851,966 TAO** ($579.0M bilateral depth)
- **Emission Concentration**: **HHI 294.8** (Distributed / Competitive) · **Gini 0.7271** · **Top-5 Share 26.81%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 132.4 TAO ($20,697) | 8.86% | 1,010 TAO | 7.6d | 9.05% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 95.9 TAO ($14,990) | 6.42% | 177,475 TAO | 999+d | 0.06% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 64.6 TAO ($10,094) | 4.32% | 2,664 TAO | 41.3d | 3.67% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 55.9 TAO ($8,733) | 3.74% | 4,929 TAO | 88.2d | 2.04% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 52.0 TAO ($8,129) | 3.48% | 186,085 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **186,085 TAO** reserve ($58.18M bilateral TVL), spot `0.05654 TAO` (+0.09% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **177,475 TAO** reserve ($55.49M bilateral TVL), spot `0.10035 TAO` (-1.61% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,685 TAO** reserve ($41.80M bilateral TVL), spot `0.04931 TAO` (-0.15% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `dealignai/GLM-5.3-Flash-UNCENSORED-TEE` @ **$0.281/1M** (`0.00179 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$499.7** vs **$1,937.5** pure centralized -> **74.2% savings ($17,253.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (15 Critical / 32 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (8.86% emission share backed by only 1010.0 TAO reserve (7.6d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 9.05% price impact (905 bps)); `EMISSION_WHALE_SHARE` (Captures 8.86% of total Finney subnet TAO emission)
- **SN84 Soren**: `THIN_ALPHA_LIQUIDITY` (3.23% emission share backed by only 893.8 TAO reserve (18.5d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 10.10% price impact (1010 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN82 Noah**: `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.16% price impact (616 bps)); `MINER_BURN_WALL` (UID table 100% full (82/82) with 4.020 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9740177 dTAO Pulse:
> • 139 active subnets | 1,851,966 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (186k TAO), SN51 lium.io (177k TAO), SN4 Targon (134k TAO)
> • 80/20 hybrid LLM routing (SN64 · GLM-5.3-Flash-UNCENSORED-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 74.2% ($17,253.6/yr)
> • Flagged 15 thin-liquidity/slippage redlines across Finney.

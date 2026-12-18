# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-18T05:19:52.075Z` · **Finney Block**: `#9,747,228`
- **TAO Spot**: **$159.01** (+2.11% 24h) · **Market Cap**: $1.87B
- **Active dTAO Subnets**: **140** · **Locked AMM Reserve**: **1,836,604 TAO** ($584.1M bilateral depth)
- **Emission Concentration**: **HHI 293.1** (Distributed / Competitive) · **Gini 0.7247** · **Top-5 Share 26.42%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 132.5 TAO ($21,068) | 8.90% | 1,156 TAO | 8.7d | 8.01% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 95.1 TAO ($15,115) | 6.39% | 176,514 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 58.9 TAO ($9,373) | 3.96% | 2,608 TAO | 44.2d | 3.74% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 55.4 TAO ($8,816) | 3.73% | 4,972 TAO | 89.7d | 2.02% | `WATCH` |
| [SN84 Soren](https://taostats.io/subnets/84) | 51.2 TAO ($8,141) | 3.44% | 926 TAO | 18.1d | 9.79% | `WATCH` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **184,014 TAO** reserve ($58.52M bilateral TVL), spot `0.05529 TAO` (-0.47% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **176,514 TAO** reserve ($56.14M bilateral TVL), spot `0.09927 TAO` (-0.32% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **134,437 TAO** reserve ($42.75M bilateral TVL), spot `0.04989 TAO` (+1.51% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00327 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (13 Critical / 25 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (8.90% emission share backed by only 1155.8 TAO reserve (8.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 8.01% price impact (801 bps)); `EMISSION_WHALE_SHARE` (Captures 8.90% of total Finney subnet TAO emission)
- **SN82 Noah**: `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.08% price impact (608 bps)); `MINER_BURN_WALL` (UID table 100% full (82/82) with 2.039 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.43% emission share backed by only 497.8 TAO reserve (13.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 16.76% price impact (1676 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9747228 dTAO Pulse:
> • 140 active subnets | 1,836,604 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (184k TAO), SN51 lium.io (177k TAO), SN4 Targon (134k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 13 thin-liquidity/slippage redlines across Finney.

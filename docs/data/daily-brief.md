# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-10T22:39:18.577Z` · **Finney Block**: `#9,694,845`
- **TAO Spot**: **$145.38** (-2.84% 24h) · **Market Cap**: $1.71B
- **Active dTAO Subnets**: **136** · **Locked AMM Reserve**: **1,887,300 TAO** ($548.8M bilateral depth)
- **Emission Concentration**: **HHI 315.7** (Distributed / Competitive) · **Gini 0.7552** · **Top-5 Share 28.1%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 126.7 TAO ($18,425) | 8.44% | 1,516 TAO | 12d | 6.23% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 101.5 TAO ($14,755) | 6.76% | 181,689 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 74.7 TAO ($10,862) | 4.98% | 5,156 TAO | 69d | 1.95% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 64.7 TAO ($9,407) | 4.31% | 2,263 TAO | 35d | 4.28% | `WATCH` |
| [SN113 Elo](https://taostats.io/subnets/113) | 54.3 TAO ($7,895) | 3.62% | 815 TAO | 15d | 10.97% | `REDLINE` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **186,588 TAO** reserve ($54.25M bilateral TVL), spot `0.05699 TAO` (-0.33% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **181,689 TAO** reserve ($52.83M bilateral TVL), spot `0.10586 TAO` (+0.14% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **136,023 TAO** reserve ($39.55M bilateral TVL), spot `0.05118 TAO` (-0.20% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.399/1M** (`0.00274 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$547.02** vs **$1,937.5** pure centralized -> **71.8% savings ($16,685.76/yr)**.

## 4. Concentration & Thin-Pool Redlines (13 Critical / 25 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (8.44% emission share backed by only 1515.8 TAO reserve (12.0d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.23% price impact (623 bps)); `EMISSION_WHALE_SHARE` (Captures 8.44% of total Finney subnet TAO emission); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.03296 TAO) diverges +11.5% from on-chain EMA)
- **SN113 Elo**: `THIN_ALPHA_LIQUIDITY` (3.62% emission share backed by only 814.8 TAO reserve (15.0d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 10.97% price impact (1097 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN82 Noah**: `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.63% price impact (663 bps)); `MINER_BURN_WALL` (UID table 100% full (82/82) with 1.606 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9694845 dTAO Pulse:
> • 136 active subnets | 1,887,300 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (187k TAO), SN51 lium.io (182k TAO), SN4 Targon (136k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 71.8% ($16,685.76/yr)
> • Flagged 13 thin-liquidity/slippage redlines across Finney.

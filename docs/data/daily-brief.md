# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-19T17:01:58.089Z` · **Finney Block**: `#9,757,938`
- **TAO Spot**: **$181.07** (+10.99% 24h) · **Market Cap**: $2.12B
- **Active dTAO Subnets**: **140** · **Locked AMM Reserve**: **1,830,360 TAO** ($662.8M bilateral depth)
- **Emission Concentration**: **HHI 306.1** (Distributed / Competitive) · **Gini 0.7382** · **Top-5 Share 26.95%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 130.1 TAO ($23,558) | 9.13% | 1,423 TAO | 10.9d | 6.61% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 91.7 TAO ($16,609) | 6.44% | 173,117 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 55.3 TAO ($10,014) | 3.88% | 5,057 TAO | 91.4d | 1.99% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 55.2 TAO ($9,988) | 3.87% | 2,613 TAO | 47.4d | 3.73% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 51.6 TAO ($9,350) | 3.62% | 73,641 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **180,982 TAO** reserve ($65.54M bilateral TVL), spot `0.05353 TAO` (+0.11% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **173,117 TAO** reserve ($62.69M bilateral TVL), spot `0.09549 TAO` (-0.51% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,212 TAO** reserve ($48.24M bilateral TVL), spot `0.04905 TAO` (-0.23% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00287 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (10 Critical / 26 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.13% emission share backed by only 1422.5 TAO reserve (10.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.61% price impact (661 bps)); `EMISSION_WHALE_SHARE` (Captures 9.13% of total Finney subnet TAO emission); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.03263 TAO) diverges +9.4% from on-chain EMA)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 3.743 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.39% emission share backed by only 569.2 TAO reserve (16.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.98% price impact (1498 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9757938 dTAO Pulse:
> • 140 active subnets | 1,830,360 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (181k TAO), SN51 lium.io (173k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 10 thin-liquidity/slippage redlines across Finney.

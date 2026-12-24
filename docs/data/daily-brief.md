# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-24T13:50:19.140Z` · **Finney Block**: `#9,792,980`
- **TAO Spot**: **$169.49** (+4.47% 24h) · **Market Cap**: $1.99B
- **Active dTAO Subnets**: **143** · **Locked AMM Reserve**: **1,832,292 TAO** ($621.1M bilateral depth)
- **Emission Concentration**: **HHI 307.7** (Distributed / Competitive) · **Gini 0.7441** · **Top-5 Share 27.48%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 137.4 TAO ($23,285) | 9.27% | 1,984 TAO | 14.4d | 4.84% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 102.0 TAO ($17,292) | 6.88% | 181,269 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 64.8 TAO ($10,991) | 4.37% | 5,829 TAO | 89.9d | 1.74% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 52.6 TAO ($8,922) | 3.55% | 181,136 TAO | 999+d | 0.11% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 50.4 TAO ($8,541) | 3.40% | 72,568 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **181,269 TAO** reserve ($61.45M bilateral TVL), spot `0.10540 TAO` (+1.92% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **181,136 TAO** reserve ($61.40M bilateral TVL), spot `0.05642 TAO` (+1.17% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **127,992 TAO** reserve ($43.39M bilateral TVL), spot `0.04531 TAO` (-0.71% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `dealignai/GLM-5.3-Flash-UNCENSORED-TEE` @ **$0.281/1M** (`0.00166 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$499.7** vs **$1,937.5** pure centralized -> **74.2% savings ($17,253.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (10 Critical / 23 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.27% emission share backed by only 1983.7 TAO reserve (14.4d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 9.27% of total Finney subnet TAO emission)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.51% emission share backed by only 739.5 TAO reserve (19.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.95% price impact (1195 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (2.33% emission share backed by only 437.9 TAO reserve (12.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 18.62% price impact (1862 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02422 TAO) diverges +82.1% from on-chain EMA)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9792980 dTAO Pulse:
> • 143 active subnets | 1,832,292 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (181k TAO), SN64 Chutes (181k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · GLM-5.3-Flash-UNCENSORED-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 74.2% ($17,253.6/yr)
> • Flagged 10 thin-liquidity/slippage redlines across Finney.

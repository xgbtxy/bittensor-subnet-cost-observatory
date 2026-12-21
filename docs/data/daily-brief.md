# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-21T05:37:33.238Z` · **Finney Block**: `#9,768,916`
- **TAO Spot**: **$168.58** (-3.58% 24h) · **Market Cap**: $1.98B
- **Active dTAO Subnets**: **141** · **Locked AMM Reserve**: **1,832,420 TAO** ($617.8M bilateral depth)
- **Emission Concentration**: **HHI 316.6** (Distributed / Competitive) · **Gini 0.7448** · **Top-5 Share 27.71%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 140.7 TAO ($23,721) | 9.75% | 1,662 TAO | 11.8d | 5.72% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 91.1 TAO ($15,354) | 6.31% | 172,488 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 63.2 TAO ($10,657) | 4.38% | 5,517 TAO | 87.3d | 1.83% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 53.6 TAO ($9,039) | 3.71% | 2,669 TAO | 49.8d | 3.66% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 51.3 TAO ($8,653) | 3.56% | 73,453 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **178,905 TAO** reserve ($60.32M bilateral TVL), spot `0.05235 TAO` (-1.21% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **172,488 TAO** reserve ($58.16M bilateral TVL), spot `0.09480 TAO` (+0.23% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,155 TAO** reserve ($44.89M bilateral TVL), spot `0.04900 TAO` (-0.04% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00309 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (10 Critical / 27 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.75% emission share backed by only 1661.8 TAO reserve (11.8d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 9.75% of total Finney subnet TAO emission); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.03436 TAO) diverges +9.2% from on-chain EMA)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 9.096 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.58% emission share backed by only 613.1 TAO reserve (16.5d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.06% price impact (1406 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9768916 dTAO Pulse:
> • 141 active subnets | 1,832,420 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (179k TAO), SN51 lium.io (172k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 10 thin-liquidity/slippage redlines across Finney.

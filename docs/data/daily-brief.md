# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-20T21:35:09.396Z` · **Finney Block**: `#9,766,504`
- **TAO Spot**: **$171.74** (-3.61% 24h) · **Market Cap**: $2.01B
- **Active dTAO Subnets**: **141** · **Locked AMM Reserve**: **1,829,756 TAO** ($628.5M bilateral depth)
- **Emission Concentration**: **HHI 314.7** (Distributed / Competitive) · **Gini 0.7442** · **Top-5 Share 27.66%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 138.5 TAO ($23,794) | 9.62% | 1,549 TAO | 11.2d | 6.11% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 90.7 TAO ($15,583) | 6.30% | 172,129 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 62.0 TAO ($10,640) | 4.30% | 5,437 TAO | 87.8d | 1.85% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 55.8 TAO ($9,585) | 3.88% | 2,702 TAO | 48.4d | 3.62% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 51.4 TAO ($8,824) | 3.57% | 73,466 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **178,848 TAO** reserve ($61.43M bilateral TVL), spot `0.05230 TAO` (-2.49% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **172,129 TAO** reserve ($59.12M bilateral TVL), spot `0.09440 TAO` (-0.33% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,209 TAO** reserve ($45.75M bilateral TVL), spot `0.04904 TAO` (+0.01% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00303 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (10 Critical / 26 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.62% emission share backed by only 1549.3 TAO reserve (11.2d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.11% price impact (611 bps)); `EMISSION_WHALE_SHARE` (Captures 9.62% of total Finney subnet TAO emission)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 3.176 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.55% emission share backed by only 605.6 TAO reserve (16.5d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.21% price impact (1421 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9766504 dTAO Pulse:
> • 141 active subnets | 1,829,756 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (179k TAO), SN51 lium.io (172k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 10 thin-liquidity/slippage redlines across Finney.

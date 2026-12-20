# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-20T17:19:50.613Z` · **Finney Block**: `#9,765,227`
- **TAO Spot**: **$172.14** (-4.78% 24h) · **Market Cap**: $2.02B
- **Active dTAO Subnets**: **141** · **Locked AMM Reserve**: **1,831,179 TAO** ($630.4M bilateral depth)
- **Emission Concentration**: **HHI 315.7** (Distributed / Competitive) · **Gini 0.7449** · **Top-5 Share 27.81%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 138.5 TAO ($23,845) | 9.63% | 1,546 TAO | 11.2d | 6.12% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 90.7 TAO ($15,621) | 6.31% | 172,154 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 62.0 TAO ($10,676) | 4.31% | 5,419 TAO | 87.4d | 1.86% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 57.6 TAO ($9,917) | 4.00% | 2,734 TAO | 47.5d | 3.57% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 51.4 TAO ($8,843) | 3.57% | 73,465 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **181,569 TAO** reserve ($62.51M bilateral TVL), spot `0.05390 TAO` (+0.52% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **172,154 TAO** reserve ($59.27M bilateral TVL), spot `0.09443 TAO` (-0.50% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,191 TAO** reserve ($45.86M bilateral TVL), spot `0.04902 TAO` (-0.02% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00302 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (11 Critical / 25 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.62% emission share backed by only 1546.3 TAO reserve (11.2d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.12% price impact (612 bps)); `EMISSION_WHALE_SHARE` (Captures 9.62% of total Finney subnet TAO emission)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 3.254 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.53% emission share backed by only 599.4 TAO reserve (16.5d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.33% price impact (1433 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9765227 dTAO Pulse:
> • 141 active subnets | 1,831,179 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (182k TAO), SN51 lium.io (172k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 11 thin-liquidity/slippage redlines across Finney.

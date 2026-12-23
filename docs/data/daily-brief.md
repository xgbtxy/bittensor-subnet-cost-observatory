# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-23T05:58:23.403Z` · **Finney Block**: `#9,783,420`
- **TAO Spot**: **$161.76** (-1.93% 24h) · **Market Cap**: $1.90B
- **Active dTAO Subnets**: **142** · **Locked AMM Reserve**: **1,828,450 TAO** ($591.5M bilateral depth)
- **Emission Concentration**: **HHI 308.1** (Distributed / Competitive) · **Gini 0.7358** · **Top-5 Share 27.52%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 140.9 TAO ($22,798) | 9.52% | 1,850 TAO | 13.1d | 5.17% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 97.3 TAO ($15,745) | 6.58% | 177,317 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 66.4 TAO ($10,733) | 4.48% | 5,974 TAO | 90d | 1.70% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 51.4 TAO ($8,319) | 3.47% | 2,728 TAO | 53.1d | 3.58% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 51.4 TAO ($8,312) | 3.47% | 73,378 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **179,215 TAO** reserve ($57.98M bilateral TVL), spot `0.05519 TAO` (+0.31% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **177,317 TAO** reserve ($57.37M bilateral TVL), spot `0.10086 TAO` (+0.87% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **131,402 TAO** reserve ($42.51M bilateral TVL), spot `0.04772 TAO` (-0.54% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00322 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (13 Critical / 24 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.52% emission share backed by only 1849.7 TAO reserve (13.1d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 9.52% of total Finney subnet TAO emission)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.58% emission share backed by only 692.8 TAO reserve (18.1d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 12.65% price impact (1265 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 6.885 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9783420 dTAO Pulse:
> • 142 active subnets | 1,828,450 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (179k TAO), SN51 lium.io (177k TAO), SN4 Targon (131k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 13 thin-liquidity/slippage redlines across Finney.

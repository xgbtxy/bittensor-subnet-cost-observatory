# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-17T22:03:12.538Z` · **Finney Block**: `#9,745,044`
- **TAO Spot**: **$163.53** (+9.94% 24h) · **Market Cap**: $1.92B
- **Active dTAO Subnets**: **139** · **Locked AMM Reserve**: **1,836,384 TAO** ($600.6M bilateral depth)
- **Emission Concentration**: **HHI 291.6** (Distributed / Competitive) · **Gini 0.722** · **Top-5 Share 26.34%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 131.9 TAO ($21,566) | 8.86% | 1,114 TAO | 8.4d | 8.28% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 94.4 TAO ($15,433) | 6.34% | 175,886 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 59.6 TAO ($9,739) | 4.00% | 2,596 TAO | 43.6d | 3.76% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 55.4 TAO ($9,063) | 3.72% | 4,951 TAO | 89.3d | 2.03% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.0 TAO ($8,332) | 3.42% | 184,024 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **184,024 TAO** reserve ($60.19M bilateral TVL), spot `0.05529 TAO` (-0.88% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **175,886 TAO** reserve ($57.53M bilateral TVL), spot `0.09856 TAO` (-1.41% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,013 TAO** reserve ($43.50M bilateral TVL), spot `0.04883 TAO` (-0.28% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.417/1M** (`0.00255 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$554.3** vs **$1,937.5** pure centralized -> **71.4% savings ($16,598.4/yr)**.

## 4. Concentration & Thin-Pool Redlines (13 Critical / 28 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (8.86% emission share backed by only 1114.3 TAO reserve (8.4d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 8.28% price impact (828 bps)); `EMISSION_WHALE_SHARE` (Captures 8.86% of total Finney subnet TAO emission)
- **SN82 Noah**: `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.10% price impact (610 bps)); `MINER_BURN_WALL` (UID table 100% full (82/82) with 2.516 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.35% emission share backed by only 472.6 TAO reserve (13.5d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 17.50% price impact (1750 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9745044 dTAO Pulse:
> • 139 active subnets | 1,836,384 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (184k TAO), SN51 lium.io (176k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 71.4% ($16,598.4/yr)
> • Flagged 13 thin-liquidity/slippage redlines across Finney.

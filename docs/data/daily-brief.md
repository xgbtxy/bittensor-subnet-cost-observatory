# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-22T00:33:09.916Z` · **Finney Block**: `#9,774,594`
- **TAO Spot**: **$167.04** (-0.39% 24h) · **Market Cap**: $1.96B
- **Active dTAO Subnets**: **142** · **Locked AMM Reserve**: **1,831,793 TAO** ($612.0M bilateral depth)
- **Emission Concentration**: **HHI 320.9** (Distributed / Competitive) · **Gini 0.7466** · **Top-5 Share 27.97%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 146.6 TAO ($24,489) | 10.07% | 1,733 TAO | 11.8d | 5.50% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 93.2 TAO ($15,574) | 6.40% | 173,956 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 61.7 TAO ($10,302) | 4.23% | 5,508 TAO | 89.3d | 1.83% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 53.8 TAO ($8,990) | 3.69% | 2,722 TAO | 50.6d | 3.59% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 52.1 TAO ($8,697) | 3.57% | 74,005 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **178,927 TAO** reserve ($59.78M bilateral TVL), spot `0.05498 TAO` (+4.23% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **173,956 TAO** reserve ($58.12M bilateral TVL), spot `0.09707 TAO` (+1.53% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,022 TAO** reserve ($44.44M bilateral TVL), spot `0.04892 TAO` (-0.05% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00312 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (11 Critical / 30 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (10.07% emission share backed by only 1733.3 TAO reserve (11.8d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 10.07% of total Finney subnet TAO emission)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.63% emission share backed by only 642.4 TAO reserve (16.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 13.51% price impact (1351 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 8.156 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9774594 dTAO Pulse:
> • 142 active subnets | 1,831,793 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (179k TAO), SN51 lium.io (174k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 11 thin-liquidity/slippage redlines across Finney.

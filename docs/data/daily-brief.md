# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-18T12:42:52.370Z` · **Finney Block**: `#9,749,443`
- **TAO Spot**: **$156.87** (-2.61% 24h) · **Market Cap**: $1.84B
- **Active dTAO Subnets**: **140** · **Locked AMM Reserve**: **1,831,326 TAO** ($574.6M bilateral depth)
- **Emission Concentration**: **HHI 293.5** (Distributed / Competitive) · **Gini 0.7249** · **Top-5 Share 26.41%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 133.0 TAO ($20,862) | 8.97% | 1,205 TAO | 9.1d | 7.71% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 93.1 TAO ($14,604) | 6.28% | 174,563 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 58.5 TAO ($9,172) | 3.94% | 2,616 TAO | 44.7d | 3.73% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 55.3 TAO ($8,681) | 3.73% | 4,986 TAO | 90.1d | 2.01% | `WATCH` |
| [SN84 Soren](https://taostats.io/subnets/84) | 51.6 TAO ($8,096) | 3.48% | 943 TAO | 18.3d | 9.63% | `WATCH` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **183,451 TAO** reserve ($57.56M bilateral TVL), spot `0.05498 TAO` (-0.76% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **174,563 TAO** reserve ($54.77M bilateral TVL), spot `0.09708 TAO` (-2.04% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **134,274 TAO** reserve ($42.13M bilateral TVL), spot `0.04977 TAO` (+0.66% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00332 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (13 Critical / 26 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (8.97% emission share backed by only 1204.7 TAO reserve (9.1d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 7.71% price impact (771 bps)); `EMISSION_WHALE_SHARE` (Captures 8.97% of total Finney subnet TAO emission)
- **SN82 Noah**: `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.04% price impact (604 bps)); `MINER_BURN_WALL` (UID table 100% full (82/82) with 1.647 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.50% emission share backed by only 510.8 TAO reserve (13.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 16.41% price impact (1641 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9749443 dTAO Pulse:
> • 140 active subnets | 1,831,326 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (183k TAO), SN51 lium.io (175k TAO), SN4 Targon (134k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 13 thin-liquidity/slippage redlines across Finney.

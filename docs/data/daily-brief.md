# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-26T21:48:16.669Z` · **Finney Block**: `#9,809,770`
- **TAO Spot**: **$185.10** (+8.60% 24h) · **Market Cap**: $2.17B
- **Active dTAO Subnets**: **144** · **Locked AMM Reserve**: **1,839,439 TAO** ($681.0M bilateral depth)
- **Emission Concentration**: **HHI 305.9** (Distributed / Competitive) · **Gini 0.7528** · **Top-5 Share 28.37%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 130.6 TAO ($24,177) | 8.22% | 2,273 TAO | 17.4d | 4.26% | `WATCH` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 116.4 TAO ($21,550) | 7.33% | 193,627 TAO | 999+d | 0.10% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 77.7 TAO ($14,388) | 4.89% | 1,576 TAO | 20.3d | 6.01% | `WATCH` |
| [SN141 TensorArx](https://taostats.io/subnets/141) | 66.3 TAO ($12,263) | 4.17% | 559 TAO | 8.4d | 15.22% | `REDLINE` |
| [SN92 REAX](https://taostats.io/subnets/92) | 59.7 TAO ($11,049) | 3.76% | 5,764 TAO | 96.6d | 1.75% | `WATCH` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **193,627 TAO** reserve ($71.68M bilateral TVL), spot `0.12029 TAO` (+1.57% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **182,038 TAO** reserve ($67.39M bilateral TVL), spot `0.05705 TAO` (+0.18% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,457 TAO** reserve ($47.55M bilateral TVL), spot `0.04568 TAO` (+0.02% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00281 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (6 Critical / 24 Watch)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (4.17% emission share backed by only 558.5 TAO reserve (8.4d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 15.22% price impact (1522 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02438 TAO) diverges +24.4% from on-chain EMA)
- **SN140 Honmono**: `THIN_ALPHA_LIQUIDITY` (2.71% emission share backed by only 354.4 TAO reserve (8.2d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 22.04% price impact (2204 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02320 TAO) diverges +53.0% from on-chain EMA)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.22% emission share backed by only 811.7 TAO reserve (23.1d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.01% price impact (1101 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9809770 dTAO Pulse:
> • 144 active subnets | 1,839,439 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (194k TAO), SN64 Chutes (182k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 6 thin-liquidity/slippage redlines across Finney.

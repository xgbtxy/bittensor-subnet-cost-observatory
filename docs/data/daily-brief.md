# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-18T21:57:47.296Z` · **Finney Block**: `#9,752,217`
- **TAO Spot**: **$164.81** (+0.87% 24h) · **Market Cap**: $1.93B
- **Active dTAO Subnets**: **140** · **Locked AMM Reserve**: **1,826,727 TAO** ($602.1M bilateral depth)
- **Emission Concentration**: **HHI 299.8** (Distributed / Competitive) · **Gini 0.733** · **Top-5 Share 26.9%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 124.5 TAO ($20,527) | 8.73% | 1,286 TAO | 10.3d | 7.26% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 92.3 TAO ($15,210) | 6.47% | 173,668 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 59.1 TAO ($9,733) | 4.14% | 2,668 TAO | 45.2d | 3.66% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 54.5 TAO ($8,985) | 3.82% | 4,970 TAO | 91.2d | 2.02% | `WATCH` |
| [SN120 Affine](https://taostats.io/subnets/120) | 53.5 TAO ($8,824) | 3.75% | 74,975 TAO | 999+d | 0.18% | `WATCH` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **179,822 TAO** reserve ($59.27M bilateral TVL), spot `0.05282 TAO` (-2.32% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **173,668 TAO** reserve ($57.24M bilateral TVL), spot `0.09609 TAO` (-1.77% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,595 TAO** reserve ($44.04M bilateral TVL), spot `0.04932 TAO` (-0.35% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00316 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (10 Critical / 33 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (8.73% emission share backed by only 1286.3 TAO reserve (10.3d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 7.26% price impact (726 bps)); `EMISSION_WHALE_SHARE` (Captures 8.73% of total Finney subnet TAO emission)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.12% emission share backed by only 548.5 TAO reserve (18.1d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 15.46% price impact (1546 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.01113 TAO) diverges +11.4% from on-chain EMA); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN131 Unidroid**: `THIN_ALPHA_LIQUIDITY` (1.99% emission share backed by only 414.7 TAO reserve (14.6d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 19.46% price impact (1946 bps))

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9752217 dTAO Pulse:
> • 140 active subnets | 1,826,727 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (180k TAO), SN51 lium.io (174k TAO), SN4 Targon (134k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 10 thin-liquidity/slippage redlines across Finney.

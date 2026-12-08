# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-08T01:58:30.757Z` · **Finney Block**: `#9,674,241`
- **TAO Spot**: **$151.85** (-1.74% 24h) · **Market Cap**: $1.78B
- **Active dTAO Subnets**: **135** · **Locked AMM Reserve**: **1,888,800 TAO** ($573.6M bilateral depth)
- **Emission Concentration**: **HHI 335.3** (Distributed / Competitive) · **Gini 0.7603** · **Top-5 Share 30.27%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 127.8 TAO ($19,408) | 8.87% | 1,081 TAO | 8.5d | 8.51% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 102.5 TAO ($15,560) | 7.11% | 182,159 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 80.3 TAO ($12,198) | 5.57% | 5,077 TAO | 63.2d | 1.98% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 71.9 TAO ($10,925) | 4.99% | 2,232 TAO | 31d | 4.33% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 53.6 TAO ($8,139) | 3.72% | 188,154 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **188,154 TAO** reserve ($57.14M bilateral TVL), spot `0.05805 TAO` (-0.22% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **182,159 TAO** reserve ($55.32M bilateral TVL), spot `0.10675 TAO` (-0.11% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **135,858 TAO** reserve ($41.26M bilateral TVL), spot `0.05116 TAO` (-0.19% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.399/1M** (`0.00263 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$547.02** vs **$1,937.5** pure centralized -> **71.8% savings ($16,685.76/yr)**.

## 4. Concentration & Thin-Pool Redlines (10 Critical / 25 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (8.87% emission share backed by only 1081.2 TAO reserve (8.5d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 8.51% price impact (851 bps)); `EMISSION_WHALE_SHARE` (Captures 8.87% of total Finney subnet TAO emission)
- **SN113 Elo**: `THIN_ALPHA_LIQUIDITY` (3.61% emission share backed by only 589.6 TAO reserve (11.3d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.54% price impact (1454 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.01132 TAO) diverges -9.3% from on-chain EMA); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.070 TAO registration burn)
- **SN84 Soren**: `THIN_ALPHA_LIQUIDITY` (3.11% emission share backed by only 398.0 TAO reserve (8.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 20.11% price impact (2011 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9674241 dTAO Pulse:
> • 135 active subnets | 1,888,800 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (188k TAO), SN51 lium.io (182k TAO), SN4 Targon (136k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 71.8% ($16,685.76/yr)
> • Flagged 10 thin-liquidity/slippage redlines across Finney.

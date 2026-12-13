# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-13T21:30:47.072Z` · **Finney Block**: `#9,716,094`
- **TAO Spot**: **$148.73** (+0.54% 24h) · **Market Cap**: $1.75B
- **Active dTAO Subnets**: **138** · **Locked AMM Reserve**: **1,882,477 TAO** ($560.0M bilateral depth)
- **Emission Concentration**: **HHI 340.1** (Distributed / Competitive) · **Gini 0.7739** · **Top-5 Share 31.17%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 140.2 TAO ($20,854) | 8.74% | 1,926 TAO | 13.7d | 4.98% | `REDLINE` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 112.9 TAO ($16,787) | 7.04% | 756 TAO | 6.7d | 11.72% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 100.3 TAO ($14,922) | 6.26% | 180,732 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 75.8 TAO ($11,275) | 4.73% | 2,725 TAO | 36d | 3.59% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 70.6 TAO ($10,506) | 4.40% | 5,264 TAO | 74.5d | 1.91% | `WATCH` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **186,300 TAO** reserve ($55.42M bilateral TVL), spot `0.05672 TAO` (+0.01% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **180,732 TAO** reserve ($53.76M bilateral TVL), spot `0.10440 TAO` (-0.11% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **136,065 TAO** reserve ($40.47M bilateral TVL), spot `0.05111 TAO` (-0.05% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `dealignai/GLM-5.3-Flash-UNCENSORED-TEE` @ **$0.281/1M** (`0.00189 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$499.7** vs **$1,937.5** pure centralized -> **74.2% savings ($17,253.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (10 Critical / 24 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (8.74% emission share backed by only 1925.8 TAO reserve (13.7d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 8.74% of total Finney subnet TAO emission)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (7.04% emission share backed by only 756.5 TAO reserve (6.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.72% price impact (1172 bps)); `EMISSION_WHALE_SHARE` (Captures 7.04% of total Finney subnet TAO emission); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.04188 TAO) diverges +57.1% from on-chain EMA)
- **SN84 Soren**: `THIN_ALPHA_LIQUIDITY` (2.99% emission share backed by only 703.8 TAO reserve (14.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 12.48% price impact (1248 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9716094 dTAO Pulse:
> • 138 active subnets | 1,882,477 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (186k TAO), SN51 lium.io (181k TAO), SN4 Targon (136k TAO)
> • 80/20 hybrid LLM routing (SN64 · GLM-5.3-Flash-UNCENSORED-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 74.2% ($17,253.6/yr)
> • Flagged 10 thin-liquidity/slippage redlines across Finney.

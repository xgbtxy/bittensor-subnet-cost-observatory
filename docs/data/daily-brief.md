# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-28T22:26:05.111Z` · **Finney Block**: `#9,824,359`
- **TAO Spot**: **$175.64** (-4.32% 24h) · **Market Cap**: $2.06B
- **Active dTAO Subnets**: **145** · **Locked AMM Reserve**: **1,822,393 TAO** ($640.2M bilateral depth)
- **Emission Concentration**: **HHI 325.4** (Distributed / Competitive) · **Gini 0.7594** · **Top-5 Share 30.22%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN51 lium.io](https://taostats.io/subnets/51) | 115.0 TAO ($20,193) | 9.16% | 193,896 TAO | 999+d | 0.10% | `REDLINE` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 96.5 TAO ($16,955) | 7.69% | 2,406 TAO | 24.9d | 4.04% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 58.4 TAO ($10,259) | 4.65% | 5,864 TAO | 100.4d | 1.73% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 57.7 TAO ($10,139) | 4.60% | 1,703 TAO | 29.5d | 5.59% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.7 TAO ($9,081) | 4.12% | 180,642 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **193,896 TAO** reserve ($68.11M bilateral TVL), spot `0.12055 TAO` (-1.54% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **180,642 TAO** reserve ($63.46M bilateral TVL), spot `0.05624 TAO` (-2.40% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **127,206 TAO** reserve ($44.69M bilateral TVL), spot `0.04480 TAO` (-1.19% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00296 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `anthropic/claude-sonnet-4.6` @ **$6.600/1M**
- **Monthly Spend**: **$868.2** vs **$3,300** pure centralized -> **73.7% savings ($29,181.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (7 Critical / 26 Watch)
- **SN51 lium.io**: `EMISSION_WHALE_SHARE` (Captures 9.16% of total Finney subnet TAO emission); `MINER_BURN_WALL` (UID table 100% full (256/256) with 0.500 TAO registration burn)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.90% emission share backed by only 588.0 TAO reserve (24.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.57% price impact (1457 bps))
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 9.411 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9824359 dTAO Pulse:
> • 145 active subnets | 1,822,393 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (194k TAO), SN64 Chutes (181k TAO), SN4 Targon (127k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Anthropic: Claude Sonnet 4.6) cuts 500M-tok/mo spend by 73.7% ($29,181.6/yr)
> • Flagged 7 thin-liquidity/slippage redlines across Finney.

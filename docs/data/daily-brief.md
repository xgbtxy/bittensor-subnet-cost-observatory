# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-07T08:05:34.537Z` · **Finney Block**: `#9,668,878`
- **TAO Spot**: **$158.83** (+6.37% 24h) · **Market Cap**: $1.86B
- **Active dTAO Subnets**: **134** · **Locked AMM Reserve**: **1,888,681 TAO** ($600.0M bilateral depth)
- **Emission Concentration**: **HHI 341.4** (Distributed / Competitive) · **Gini 0.7615** · **Top-5 Share 30.3%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 129.7 TAO ($20,604) | 9.16% | 987 TAO | 7.6d | 9.24% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 102.9 TAO ($16,336) | 7.26% | 182,411 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 81.6 TAO ($12,968) | 5.76% | 5,047 TAO | 61.8d | 1.99% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 61.1 TAO ($9,710) | 4.32% | 1,952 TAO | 31.9d | 4.92% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 53.9 TAO ($8,562) | 3.81% | 188,655 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **188,655 TAO** reserve ($59.93M bilateral TVL), spot `0.05838 TAO` (+0.07% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **182,411 TAO** reserve ($57.94M bilateral TVL), spot `0.10713 TAO` (-0.22% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **136,047 TAO** reserve ($43.22M bilateral TVL), spot `0.05133 TAO` (-0.05% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.402/1M** (`0.00253 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$548.42** vs **$1,937.5** pure centralized -> **71.7% savings ($16,668.96/yr)**.

## 4. Concentration & Thin-Pool Redlines (13 Critical / 22 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (9.16% emission share backed by only 986.7 TAO reserve (7.6d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 9.24% price impact (924 bps)); `EMISSION_WHALE_SHARE` (Captures 9.16% of total Finney subnet TAO emission)
- **SN113 Elo**: `THIN_ALPHA_LIQUIDITY` (3.76% emission share backed by only 599.1 TAO reserve (11.2d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.34% price impact (1434 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN26 Pocket**: `THIN_ALPHA_LIQUIDITY` (3.68% emission share backed by only 896.5 TAO reserve (17.2d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 10.08% price impact (1008 bps))

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9668878 dTAO Pulse:
> • 134 active subnets | 1,888,681 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (189k TAO), SN51 lium.io (182k TAO), SN4 Targon (136k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 71.7% ($16,668.96/yr)
> • Flagged 13 thin-liquidity/slippage redlines across Finney.

# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-06T09:05:42.214Z` · **Finney Block**: `#9,661,977`
- **TAO Spot**: **$148.15** (+0.57% 24h) · **Market Cap**: $1.74B
- **Active dTAO Subnets**: **134** · **Locked AMM Reserve**: **1,887,114 TAO** ($559.2M bilateral depth)
- **Emission Concentration**: **HHI 338.6** (Distributed / Competitive) · **Gini 0.758** · **Top-5 Share 30.49%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 129.6 TAO ($19,203) | 9.10% | 853 TAO | 6.6d | 10.53% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 103.3 TAO ($15,305) | 7.25% | 182,839 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 84.6 TAO ($12,535) | 5.94% | 5,044 TAO | 59.6d | 1.99% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 63.2 TAO ($9,368) | 4.44% | 1,929 TAO | 30.5d | 4.97% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 53.8 TAO ($7,965) | 3.77% | 188,477 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **188,477 TAO** reserve ($55.85M bilateral TVL), spot `0.05831 TAO` (+0.05% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **182,839 TAO** reserve ($54.18M bilateral TVL), spot `0.10775 TAO` (-0.30% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **136,047 TAO** reserve ($40.31M bilateral TVL), spot `0.05136 TAO` (-0.03% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.402/1M** (`0.00271 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$548.42** vs **$1,937.5** pure centralized -> **71.7% savings ($16,668.96/yr)**.

## 4. Concentration & Thin-Pool Redlines (11 Critical / 25 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (9.10% emission share backed by only 853.0 TAO reserve (6.6d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 10.53% price impact (1053 bps)); `EMISSION_WHALE_SHARE` (Captures 9.10% of total Finney subnet TAO emission)
- **SN113 Elo**: `THIN_ALPHA_LIQUIDITY` (3.60% emission share backed by only 532.3 TAO reserve (10.4d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 15.85% price impact (1585 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN26 Pocket**: `THIN_ALPHA_LIQUIDITY` (3.57% emission share backed by only 850.1 TAO reserve (16.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 10.57% price impact (1057 bps))

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9661977 dTAO Pulse:
> • 134 active subnets | 1,887,114 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (188k TAO), SN51 lium.io (183k TAO), SN4 Targon (136k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 71.7% ($16,668.96/yr)
> • Flagged 11 thin-liquidity/slippage redlines across Finney.

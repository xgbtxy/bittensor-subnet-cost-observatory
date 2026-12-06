# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-06T20:29:15.187Z` · **Finney Block**: `#9,665,397`
- **TAO Spot**: **$158.49** (+11.60% 24h) · **Market Cap**: $1.86B
- **Active dTAO Subnets**: **134** · **Locked AMM Reserve**: **1,885,438 TAO** ($597.6M bilateral depth)
- **Emission Concentration**: **HHI 341.7** (Distributed / Competitive) · **Gini 0.7615** · **Top-5 Share 30.42%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 130.4 TAO ($20,666) | 9.19% | 914 TAO | 7d | 9.90% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 102.8 TAO ($16,298) | 7.25% | 182,343 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 83.2 TAO ($13,190) | 5.87% | 5,048 TAO | 60.7d | 1.99% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 61.3 TAO ($9,709) | 4.32% | 1,907 TAO | 31.1d | 5.03% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 53.9 TAO ($8,537) | 3.80% | 188,546 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **188,546 TAO** reserve ($59.77M bilateral TVL), spot `0.05833 TAO` (+0.05% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **182,343 TAO** reserve ($57.80M bilateral TVL), spot `0.10711 TAO` (-0.51% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **136,088 TAO** reserve ($43.14M bilateral TVL), spot `0.05137 TAO` (+0.02% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.402/1M** (`0.00254 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$548.42** vs **$1,937.5** pure centralized -> **71.7% savings ($16,668.96/yr)**.

## 4. Concentration & Thin-Pool Redlines (13 Critical / 24 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (9.19% emission share backed by only 914.0 TAO reserve (7.0d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 9.90% price impact (990 bps)); `EMISSION_WHALE_SHARE` (Captures 9.19% of total Finney subnet TAO emission)
- **SN113 Elo**: `THIN_ALPHA_LIQUIDITY` (3.71% emission share backed by only 565.5 TAO reserve (10.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 15.06% price impact (1506 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN26 Pocket**: `THIN_ALPHA_LIQUIDITY` (3.67% emission share backed by only 873.9 TAO reserve (16.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 10.31% price impact (1031 bps))

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9665397 dTAO Pulse:
> • 134 active subnets | 1,885,438 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (189k TAO), SN51 lium.io (182k TAO), SN4 Targon (136k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 71.7% ($16,668.96/yr)
> • Flagged 13 thin-liquidity/slippage redlines across Finney.

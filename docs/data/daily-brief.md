# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-22T23:04:34.644Z` · **Finney Block**: `#9,781,351`
- **TAO Spot**: **$169.22** (+1.33% 24h) · **Market Cap**: $1.99B
- **Active dTAO Subnets**: **142** · **Locked AMM Reserve**: **1,829,626 TAO** ($619.2M bilateral depth)
- **Emission Concentration**: **HHI 314.6** (Distributed / Competitive) · **Gini 0.7404** · **Top-5 Share 27.84%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 142.9 TAO ($24,184) | 9.74% | 1,877 TAO | 13.1d | 5.10% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 97.5 TAO ($16,505) | 6.65% | 177,622 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 64.6 TAO ($10,938) | 4.41% | 5,923 TAO | 91.6d | 1.71% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 52.0 TAO ($8,798) | 3.54% | 2,727 TAO | 52.5d | 3.58% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.3 TAO ($8,681) | 3.50% | 179,335 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **179,335 TAO** reserve ($60.69M bilateral TVL), spot `0.05526 TAO` (+0.67% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **177,622 TAO** reserve ($60.11M bilateral TVL), spot `0.10120 TAO` (+2.00% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **131,268 TAO** reserve ($44.43M bilateral TVL), spot `0.04766 TAO` (-1.21% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00308 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (13 Critical / 26 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.74% emission share backed by only 1877.0 TAO reserve (13.1d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 9.74% of total Finney subnet TAO emission)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.57% emission share backed by only 685.4 TAO reserve (18.2d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 12.77% price impact (1277 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 7.164 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9781351 dTAO Pulse:
> • 142 active subnets | 1,829,626 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (179k TAO), SN51 lium.io (178k TAO), SN4 Targon (131k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 13 thin-liquidity/slippage redlines across Finney.

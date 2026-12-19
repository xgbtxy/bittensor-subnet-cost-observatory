# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-19T21:16:00.233Z` · **Finney Block**: `#9,759,208`
- **TAO Spot**: **$178.59** (+9.76% 24h) · **Market Cap**: $2.10B
- **Active dTAO Subnets**: **141** · **Locked AMM Reserve**: **1,829,357 TAO** ($653.4M bilateral depth)
- **Emission Concentration**: **HHI 311** (Distributed / Competitive) · **Gini 0.7417** · **Top-5 Share 27.27%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 134.6 TAO ($24,037) | 9.43% | 1,453 TAO | 10.8d | 6.48% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 91.6 TAO ($16,366) | 6.42% | 172,993 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 57.3 TAO ($10,231) | 4.01% | 2,674 TAO | 46.7d | 3.65% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 54.2 TAO ($9,683) | 3.80% | 5,018 TAO | 92.6d | 2.00% | `WATCH` |
| [SN120 Affine](https://taostats.io/subnets/120) | 51.5 TAO ($9,193) | 3.61% | 73,511 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **181,111 TAO** reserve ($64.69M bilateral TVL), spot `0.05361 TAO` (+0.19% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **172,993 TAO** reserve ($61.79M bilateral TVL), spot `0.09535 TAO` (-0.43% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,210 TAO** reserve ($47.58M bilateral TVL), spot `0.04905 TAO` (-0.16% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00291 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (11 Critical / 26 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.43% emission share backed by only 1453.4 TAO reserve (10.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.48% price impact (648 bps)); `EMISSION_WHALE_SHARE` (Captures 9.43% of total Finney subnet TAO emission); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.03297 TAO) diverges +9.5% from on-chain EMA)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 3.653 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.42% emission share backed by only 575.0 TAO reserve (16.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.85% price impact (1485 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9759208 dTAO Pulse:
> • 141 active subnets | 1,829,357 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (181k TAO), SN51 lium.io (173k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 11 thin-liquidity/slippage redlines across Finney.

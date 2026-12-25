# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-25T05:57:29.036Z` · **Finney Block**: `#9,797,816`
- **TAO Spot**: **$168.59** (-1.62% 24h) · **Market Cap**: $1.98B
- **Active dTAO Subnets**: **143** · **Locked AMM Reserve**: **1,833,991 TAO** ($618.4M bilateral depth)
- **Emission Concentration**: **HHI 308.4** (Distributed / Competitive) · **Gini 0.745** · **Top-5 Share 27.61%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 134.9 TAO ($22,748) | 9.01% | 2,085 TAO | 15.5d | 4.62% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 107.1 TAO ($18,063) | 7.15% | 185,713 TAO | 999+d | 0.10% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 69.3 TAO ($11,680) | 4.62% | 6,068 TAO | 87.6d | 1.67% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 52.6 TAO ($8,866) | 3.51% | 181,006 TAO | 999+d | 0.11% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 49.7 TAO ($8,377) | 3.32% | 72,079 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **185,713 TAO** reserve ($62.62M bilateral TVL), spot `0.11064 TAO` (+2.97% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **181,006 TAO** reserve ($61.03M bilateral TVL), spot `0.05636 TAO` (+0.24% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,118 TAO** reserve ($43.20M bilateral TVL), spot `0.04541 TAO` (-0.10% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00309 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (9 Critical / 22 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.01% emission share backed by only 2085.2 TAO reserve (15.5d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 9.01% of total Finney subnet TAO emission)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (3.04% emission share backed by only 468.0 TAO reserve (10.3d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 17.64% price impact (1764 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02457 TAO) diverges +58.2% from on-chain EMA)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.52% emission share backed by only 756.9 TAO reserve (20.0d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.71% price impact (1171 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9797816 dTAO Pulse:
> • 143 active subnets | 1,833,991 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (186k TAO), SN64 Chutes (181k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 9 thin-liquidity/slippage redlines across Finney.

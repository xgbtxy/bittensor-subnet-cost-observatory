# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-25T22:52:08.456Z` · **Finney Block**: `#9,802,889`
- **TAO Spot**: **$170.84** (+1.19% 24h) · **Market Cap**: $2.00B
- **Active dTAO Subnets**: **144** · **Locked AMM Reserve**: **1,836,460 TAO** ($627.5M bilateral depth)
- **Emission Concentration**: **HHI 310.6** (Distributed / Competitive) · **Gini 0.751** · **Top-5 Share 27.95%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 135.1 TAO ($23,085) | 9.00% | 2,181 TAO | 16.1d | 4.43% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 109.8 TAO ($18,754) | 7.31% | 187,989 TAO | 999+d | 0.10% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 65.5 TAO ($11,184) | 4.36% | 5,964 TAO | 91.1d | 1.70% | `WATCH` |
| [SN141 TensorArx](https://taostats.io/subnets/141) | 56.2 TAO ($9,607) | 3.75% | 496 TAO | 8.8d | 16.82% | `REDLINE` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 53.0 TAO ($9,052) | 3.53% | 181,667 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **187,989 TAO** reserve ($64.23M bilateral TVL), spot `0.11339 TAO` (+1.85% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **181,667 TAO** reserve ($62.07M bilateral TVL), spot `0.05679 TAO` (+0.46% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,405 TAO** reserve ($43.87M bilateral TVL), spot `0.04563 TAO` (+0.11% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00305 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (8 Critical / 22 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.00% emission share backed by only 2180.6 TAO reserve (16.1d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 9.00% of total Finney subnet TAO emission)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (3.75% emission share backed by only 495.8 TAO reserve (8.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 16.82% price impact (1682 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02385 TAO) diverges +35.3% from on-chain EMA)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.41% emission share backed by only 782.4 TAO reserve (21.6d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.37% price impact (1137 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9802889 dTAO Pulse:
> • 144 active subnets | 1,836,460 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (188k TAO), SN64 Chutes (182k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 8 thin-liquidity/slippage redlines across Finney.

# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-26T12:59:19.965Z` · **Finney Block**: `#9,807,125`
- **TAO Spot**: **$176.36** (+2.88% 24h) · **Market Cap**: $2.07B
- **Active dTAO Subnets**: **144** · **Locked AMM Reserve**: **1,840,012 TAO** ($649.0M bilateral depth)
- **Emission Concentration**: **HHI 313.5** (Distributed / Competitive) · **Gini 0.7535** · **Top-5 Share 28.35%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 134.7 TAO ($23,751) | 8.90% | 2,240 TAO | 16.6d | 4.32% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 114.8 TAO ($20,246) | 7.59% | 192,268 TAO | 999+d | 0.10% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 63.2 TAO ($11,147) | 4.18% | 5,905 TAO | 93.4d | 1.71% | `WATCH` |
| [SN141 TensorArx](https://taostats.io/subnets/141) | 63.2 TAO ($11,137) | 4.17% | 523 TAO | 8.3d | 16.10% | `REDLINE` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 53.2 TAO ($9,387) | 3.52% | 182,070 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **192,268 TAO** reserve ($67.82M bilateral TVL), spot `0.11861 TAO` (+1.48% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **182,070 TAO** reserve ($64.22M bilateral TVL), spot `0.05706 TAO` (+0.42% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,488 TAO** reserve ($45.32M bilateral TVL), spot `0.04570 TAO` (+0.13% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00295 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (8 Critical / 23 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (8.90% emission share backed by only 2240.4 TAO reserve (16.6d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 8.90% of total Finney subnet TAO emission)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (4.17% emission share backed by only 522.5 TAO reserve (8.3d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 16.10% price impact (1610 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02329 TAO) diverges +23.1% from on-chain EMA)
- **SN140 Honmono**: `THIN_ALPHA_LIQUIDITY` (2.41% emission share backed by only 347.7 TAO reserve (9.5d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 22.37% price impact (2237 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02428 TAO) diverges +72.2% from on-chain EMA)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9807125 dTAO Pulse:
> • 144 active subnets | 1,840,012 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (192k TAO), SN64 Chutes (182k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 8 thin-liquidity/slippage redlines across Finney.

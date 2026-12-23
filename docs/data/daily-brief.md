# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-23T13:45:32.531Z` · **Finney Block**: `#9,785,756`
- **TAO Spot**: **$162.59** (-0.87% 24h) · **Market Cap**: $1.91B
- **Active dTAO Subnets**: **142** · **Locked AMM Reserve**: **1,826,185 TAO** ($593.8M bilateral depth)
- **Emission Concentration**: **HHI 313.4** (Distributed / Competitive) · **Gini 0.7421** · **Top-5 Share 27.95%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 141.6 TAO ($23,019) | 9.63% | 1,899 TAO | 13.4d | 5.05% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 98.5 TAO ($16,015) | 6.70% | 178,313 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 68.0 TAO ($11,057) | 4.63% | 6,130 TAO | 90.1d | 1.65% | `WATCH` |
| [SN120 Affine](https://taostats.io/subnets/120) | 51.4 TAO ($8,360) | 3.50% | 73,385 TAO | 999+d | 0.19% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.4 TAO ($8,352) | 3.49% | 179,235 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **179,235 TAO** reserve ($58.28M bilateral TVL), spot `0.05521 TAO` (+0.18% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **178,313 TAO** reserve ($57.98M bilateral TVL), spot `0.10199 TAO` (+1.79% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,432 TAO** reserve ($41.76M bilateral TVL), spot `0.04560 TAO` (-4.16% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00320 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (12 Critical / 24 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.63% emission share backed by only 1899.3 TAO reserve (13.4d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 9.63% of total Finney subnet TAO emission)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.58% emission share backed by only 703.4 TAO reserve (18.6d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 12.49% price impact (1249 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 6.583 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9785756 dTAO Pulse:
> • 142 active subnets | 1,826,185 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (179k TAO), SN51 lium.io (178k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 12 thin-liquidity/slippage redlines across Finney.

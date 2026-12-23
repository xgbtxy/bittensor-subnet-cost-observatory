# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-23T22:54:53.127Z` · **Finney Block**: `#9,788,503`
- **TAO Spot**: **$168.02** (-1.90% 24h) · **Market Cap**: $1.97B
- **Active dTAO Subnets**: **142** · **Locked AMM Reserve**: **1,825,483 TAO** ($613.4M bilateral depth)
- **Emission Concentration**: **HHI 311.9** (Distributed / Competitive) · **Gini 0.7418** · **Top-5 Share 27.74%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 141.4 TAO ($23,752) | 9.59% | 1,960 TAO | 13.9d | 4.90% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 99.0 TAO ($16,632) | 6.72% | 178,779 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 66.4 TAO ($11,161) | 4.51% | 5,855 TAO | 88.1d | 1.73% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.3 TAO ($8,618) | 3.48% | 179,099 TAO | 999+d | 0.11% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 50.7 TAO ($8,524) | 3.44% | 72,908 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **179,099 TAO** reserve ($60.18M bilateral TVL), spot `0.05514 TAO` (+0.02% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **178,779 TAO** reserve ($60.08M bilateral TVL), spot `0.10252 TAO` (+1.20% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,048 TAO** reserve ($43.03M bilateral TVL), spot `0.04533 TAO` (-2.36% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00310 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (12 Critical / 27 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.59% emission share backed by only 1959.6 TAO reserve (13.9d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 9.59% of total Finney subnet TAO emission)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.59% emission share backed by only 713.9 TAO reserve (18.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 12.33% price impact (1233 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 6.245 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9788503 dTAO Pulse:
> • 142 active subnets | 1,825,483 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (179k TAO), SN51 lium.io (179k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 12 thin-liquidity/slippage redlines across Finney.

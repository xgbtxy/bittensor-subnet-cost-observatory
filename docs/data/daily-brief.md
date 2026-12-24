# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-24T22:51:48.199Z` · **Finney Block**: `#9,795,687`
- **TAO Spot**: **$168.07** (+0.20% 24h) · **Market Cap**: $1.97B
- **Active dTAO Subnets**: **143** · **Locked AMM Reserve**: **1,831,973 TAO** ($615.8M bilateral depth)
- **Emission Concentration**: **HHI 307** (Distributed / Competitive) · **Gini 0.7437** · **Top-5 Share 27.45%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 135.6 TAO ($22,798) | 9.11% | 2,027 TAO | 14.9d | 4.75% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 104.7 TAO ($17,593) | 7.03% | 183,540 TAO | 999+d | 0.10% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 66.3 TAO ($11,143) | 4.45% | 5,922 TAO | 89.3d | 1.71% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 52.7 TAO ($8,851) | 3.54% | 181,117 TAO | 999+d | 0.11% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 49.6 TAO ($8,337) | 3.33% | 71,998 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **183,540 TAO** reserve ($61.70M bilateral TVL), spot `0.10805 TAO` (+2.32% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **181,117 TAO** reserve ($60.88M bilateral TVL), spot `0.05642 TAO` (+0.55% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,150 TAO** reserve ($43.08M bilateral TVL), spot `0.04543 TAO` (-0.13% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `dealignai/GLM-5.3-Flash-UNCENSORED-TEE` @ **$0.281/1M** (`0.00167 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$499.7** vs **$1,937.5** pure centralized -> **74.2% savings ($17,253.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (9 Critical / 23 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.11% emission share backed by only 2026.5 TAO reserve (14.9d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 9.11% of total Finney subnet TAO emission)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (2.76% emission share backed by only 451.4 TAO reserve (11.0d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 18.17% price impact (1817 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02415 TAO) diverges +65.8% from on-chain EMA)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.53% emission share backed by only 748.9 TAO reserve (19.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.82% price impact (1182 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9795687 dTAO Pulse:
> • 143 active subnets | 1,831,973 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (184k TAO), SN64 Chutes (181k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · GLM-5.3-Flash-UNCENSORED-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 74.2% ($17,253.6/yr)
> • Flagged 9 thin-liquidity/slippage redlines across Finney.

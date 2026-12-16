# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-16T08:32:09.771Z` · **Finney Block**: `#9,733,799`
- **TAO Spot**: **$150.83** (+5.65% 24h) · **Market Cap**: $1.77B
- **Active dTAO Subnets**: **139** · **Locked AMM Reserve**: **1,871,209 TAO** ($564.5M bilateral depth)
- **Emission Concentration**: **HHI 294.2** (Distributed / Competitive) · **Gini 0.7269** · **Top-5 Share 26.71%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 134.2 TAO ($20,234) | 8.91% | 911 TAO | 6.8d | 9.93% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 98.0 TAO ($14,779) | 6.51% | 178,692 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 61.0 TAO ($9,201) | 4.05% | 2,565 TAO | 42.1d | 3.80% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 56.9 TAO ($8,576) | 3.78% | 4,899 TAO | 86.2d | 2.05% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 52.3 TAO ($7,883) | 3.47% | 185,925 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **185,925 TAO** reserve ($56.09M bilateral TVL), spot `0.05642 TAO` (-0.11% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **178,692 TAO** reserve ($53.90M bilateral TVL), spot `0.10179 TAO` (+1.64% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,849 TAO** reserve ($40.38M bilateral TVL), spot `0.04937 TAO` (-0.82% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `dealignai/GLM-5.3-Flash-UNCENSORED-TEE` @ **$0.281/1M** (`0.00186 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$499.7** vs **$1,937.5** pure centralized -> **74.2% savings ($17,253.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (14 Critical / 28 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (8.91% emission share backed by only 911.0 TAO reserve (6.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 9.93% price impact (993 bps)); `EMISSION_WHALE_SHARE` (Captures 8.91% of total Finney subnet TAO emission)
- **SN84 Soren**: `THIN_ALPHA_LIQUIDITY` (2.97% emission share backed by only 841.7 TAO reserve (18.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 10.66% price impact (1066 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.01255 TAO) diverges +8.6% from on-chain EMA); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN82 Noah**: `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.04% price impact (604 bps)); `MINER_BURN_WALL` (UID table 100% full (82/82) with 3.898 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9733799 dTAO Pulse:
> • 139 active subnets | 1,871,209 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (186k TAO), SN51 lium.io (179k TAO), SN4 Targon (134k TAO)
> • 80/20 hybrid LLM routing (SN64 · GLM-5.3-Flash-UNCENSORED-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 74.2% ($17,253.6/yr)
> • Flagged 14 thin-liquidity/slippage redlines across Finney.

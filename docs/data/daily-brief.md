# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-14T14:00:20.572Z` · **Finney Block**: `#9,721,041`
- **TAO Spot**: **$158.21** (+5.96% 24h) · **Market Cap**: $1.86B
- **Active dTAO Subnets**: **138** · **Locked AMM Reserve**: **1,882,794 TAO** ($595.8M bilateral depth)
- **Emission Concentration**: **HHI 333.6** (Distributed / Competitive) · **Gini 0.7665** · **Top-5 Share 30.85%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 139.0 TAO ($21,988) | 8.56% | 2,002 TAO | 14.4d | 4.80% | `REDLINE` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 123.3 TAO ($19,501) | 7.59% | 793 TAO | 6.4d | 11.23% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 97.2 TAO ($15,385) | 5.99% | 178,073 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 73.9 TAO ($11,693) | 4.55% | 2,703 TAO | 36.6d | 3.62% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 67.7 TAO ($10,719) | 4.17% | 5,214 TAO | 77d | 1.93% | `WATCH` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **186,414 TAO** reserve ($58.99M bilateral TVL), spot `0.05677 TAO` (+0.01% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **178,073 TAO** reserve ($56.35M bilateral TVL), spot `0.10127 TAO` (-2.16% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **135,330 TAO** reserve ($42.82M bilateral TVL), spot `0.05053 TAO` (-0.91% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `dealignai/GLM-5.3-Flash-UNCENSORED-TEE` @ **$0.281/1M** (`0.00177 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$499.7** vs **$1,937.5** pure centralized -> **74.2% savings ($17,253.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (11 Critical / 23 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (8.56% emission share backed by only 2001.8 TAO reserve (14.4d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 8.56% of total Finney subnet TAO emission)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (7.59% emission share backed by only 793.4 TAO reserve (6.4d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.23% price impact (1123 bps)); `EMISSION_WHALE_SHARE` (Captures 7.59% of total Finney subnet TAO emission); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.03719 TAO) diverges +27.0% from on-chain EMA)
- **SN84 Soren**: `THIN_ALPHA_LIQUIDITY` (2.84% emission share backed by only 726.3 TAO reserve (15.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 12.14% price impact (1214 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9721041 dTAO Pulse:
> • 138 active subnets | 1,882,794 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (186k TAO), SN51 lium.io (178k TAO), SN4 Targon (135k TAO)
> • 80/20 hybrid LLM routing (SN64 · GLM-5.3-Flash-UNCENSORED-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 74.2% ($17,253.6/yr)
> • Flagged 11 thin-liquidity/slippage redlines across Finney.

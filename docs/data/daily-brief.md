# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-10T02:59:17.894Z` · **Finney Block**: `#9,688,945`
- **TAO Spot**: **$150.19** (+1.58% 24h) · **Market Cap**: $1.76B
- **Active dTAO Subnets**: **136** · **Locked AMM Reserve**: **1,888,440 TAO** ($567.2M bilateral depth)
- **Emission Concentration**: **HHI 326.4** (Distributed / Competitive) · **Gini 0.7567** · **Top-5 Share 29.76%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 124.7 TAO ($18,724) | 8.52% | 1,308 TAO | 10.5d | 7.15% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 101.3 TAO ($15,211) | 6.92% | 181,429 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 82.2 TAO ($12,350) | 5.62% | 2,480 TAO | 30.2d | 3.92% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 74.1 TAO ($11,124) | 5.06% | 5,061 TAO | 68.3d | 1.99% | `WATCH` |
| [SN113 Elo](https://taostats.io/subnets/113) | 53.4 TAO ($8,018) | 3.65% | 748 TAO | 14d | 11.83% | `REDLINE` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **187,089 TAO** reserve ($56.20M bilateral TVL), spot `0.05733 TAO` (-0.15% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **181,429 TAO** reserve ($54.50M bilateral TVL), spot `0.10565 TAO` (-0.23% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **136,033 TAO** reserve ($40.86M bilateral TVL), spot `0.05122 TAO` (+0.07% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.456/1M** (`0.00303 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$569.82** vs **$1,937.5** pure centralized -> **70.6% savings ($16,412.16/yr)**.

## 4. Concentration & Thin-Pool Redlines (12 Critical / 26 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (8.52% emission share backed by only 1308.0 TAO reserve (10.5d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 7.15% price impact (715 bps)); `EMISSION_WHALE_SHARE` (Captures 8.52% of total Finney subnet TAO emission)
- **SN113 Elo**: `THIN_ALPHA_LIQUIDITY` (3.65% emission share backed by only 747.9 TAO reserve (14.0d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.83% price impact (1183 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN84 Soren**: `THIN_ALPHA_LIQUIDITY` (3.27% emission share backed by only 535.0 TAO reserve (11.2d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 15.78% price impact (1578 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9688945 dTAO Pulse:
> • 136 active subnets | 1,888,440 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (187k TAO), SN51 lium.io (181k TAO), SN4 Targon (136k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 70.6% ($16,412.16/yr)
> • Flagged 12 thin-liquidity/slippage redlines across Finney.

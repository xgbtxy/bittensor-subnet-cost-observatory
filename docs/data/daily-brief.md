# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-27T13:13:19.738Z` · **Finney Block**: `#9,814,395`
- **TAO Spot**: **$186.96** (+4.94% 24h) · **Market Cap**: $2.19B
- **Active dTAO Subnets**: **144** · **Locked AMM Reserve**: **1,843,426 TAO** ($689.3M bilateral depth)
- **Emission Concentration**: **HHI 306.3** (Distributed / Competitive) · **Gini 0.7545** · **Top-5 Share 28.51%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 126.5 TAO ($23,641) | 7.87% | 2,444 TAO | 19.3d | 3.98% | `WATCH` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 117.9 TAO ($22,048) | 7.34% | 194,939 TAO | 999+d | 0.10% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 83.5 TAO ($15,611) | 5.20% | 1,762 TAO | 21.1d | 5.42% | `WATCH` |
| [SN141 TensorArx](https://taostats.io/subnets/141) | 72.7 TAO ($13,588) | 4.52% | 602 TAO | 8.3d | 14.28% | `REDLINE` |
| [SN92 REAX](https://taostats.io/subnets/92) | 57.5 TAO ($10,755) | 3.58% | 5,703 TAO | 99.1d | 1.77% | `WATCH` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **194,939 TAO** reserve ($72.89M bilateral TVL), spot `0.12186 TAO` (+0.77% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **184,323 TAO** reserve ($68.92M bilateral TVL), spot `0.05851 TAO` (+1.27% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,758 TAO** reserve ($48.15M bilateral TVL), spot `0.04587 TAO` (+0.20% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00278 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (7 Critical / 24 Watch)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (4.52% emission share backed by only 602.2 TAO reserve (8.3d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.28% price impact (1428 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02429 TAO) diverges +17.2% from on-chain EMA)
- **SN140 Honmono**: `THIN_ALPHA_LIQUIDITY` (3.13% emission share backed by only 365.9 TAO reserve (7.3d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 21.49% price impact (2149 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02108 TAO) diverges +27.3% from on-chain EMA)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.17% emission share backed by only 828.5 TAO reserve (23.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 10.81% price impact (1081 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9814395 dTAO Pulse:
> • 144 active subnets | 1,843,426 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (195k TAO), SN64 Chutes (184k TAO), SN4 Targon (129k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 7 thin-liquidity/slippage redlines across Finney.

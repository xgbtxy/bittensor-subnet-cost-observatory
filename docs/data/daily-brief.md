# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-12T09:32:21.142Z` · **Finney Block**: `#9,705,306`
- **TAO Spot**: **$146.20** (+2.27% 24h) · **Market Cap**: $1.72B
- **Active dTAO Subnets**: **137** · **Locked AMM Reserve**: **1,882,091 TAO** ($550.3M bilateral depth)
- **Emission Concentration**: **HHI 321.4** (Distributed / Competitive) · **Gini 0.7606** · **Top-5 Share 28.58%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 137.9 TAO ($20,164) | 8.90% | 1,699 TAO | 12.3d | 5.61% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 101.1 TAO ($14,783) | 6.52% | 181,441 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 70.9 TAO ($10,363) | 4.57% | 5,147 TAO | 72.6d | 1.95% | `WATCH` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 66.6 TAO ($9,737) | 4.30% | 627 TAO | 9.4d | 13.80% | `REDLINE` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 66.5 TAO ($9,721) | 4.29% | 2,415 TAO | 36.3d | 4.02% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **186,289 TAO** reserve ($54.47M bilateral TVL), spot `0.05677 TAO` (-0.09% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **181,441 TAO** reserve ($53.05M bilateral TVL), spot `0.10540 TAO` (-0.34% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **136,171 TAO** reserve ($39.82M bilateral TVL), spot `0.05124 TAO` (-0.21% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.417/1M** (`0.00285 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$554.3** vs **$1,937.5** pure centralized -> **71.4% savings ($16,598.4/yr)**.

## 4. Concentration & Thin-Pool Redlines (12 Critical / 23 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (8.90% emission share backed by only 1698.5 TAO reserve (12.3d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 8.90% of total Finney subnet TAO emission)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (4.30% emission share backed by only 626.9 TAO reserve (9.4d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 13.80% price impact (1380 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.04253 TAO) diverges +163.6% from on-chain EMA)
- **SN113 Elo**: `THIN_ALPHA_LIQUIDITY` (3.44% emission share backed by only 876.2 TAO reserve (16.4d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 10.28% price impact (1028 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9705306 dTAO Pulse:
> • 137 active subnets | 1,882,091 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (186k TAO), SN51 lium.io (181k TAO), SN4 Targon (136k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 71.4% ($16,598.4/yr)
> • Flagged 12 thin-liquidity/slippage redlines across Finney.

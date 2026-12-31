# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-31T23:35:37.730Z` · **Finney Block**: `#9,845,174`
- **TAO Spot**: **$155.85** (-0.31% 24h) · **Market Cap**: $1.83B
- **Active dTAO Subnets**: **146** · **Locked AMM Reserve**: **1,822,911 TAO** ($568.2M bilateral depth)
- **Emission Concentration**: **HHI 326.3** (Distributed / Competitive) · **Gini 0.7627** · **Top-5 Share 29.76%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN51 lium.io](https://taostats.io/subnets/51) | 112.7 TAO ($17,570) | 9.03% | 193,634 TAO | 999+d | 0.10% | `REDLINE` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 99.2 TAO ($15,464) | 7.95% | 2,760 TAO | 27.8d | 3.54% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 58.0 TAO ($9,046) | 4.65% | 6,071 TAO | 104.6d | 1.67% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.3 TAO ($7,989) | 4.11% | 181,481 TAO | 999+d | 0.11% | `HEALTHY` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 50.2 TAO ($7,823) | 4.02% | 1,632 TAO | 32.5d | 5.82% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **193,634 TAO** reserve ($60.36M bilateral TVL), spot `0.12057 TAO` (+0.17% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **181,481 TAO** reserve ($56.57M bilateral TVL), spot `0.05684 TAO` (+0.50% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **125,390 TAO** reserve ($39.08M bilateral TVL), spot `0.04368 TAO` (-0.63% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00334 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `anthropic/claude-sonnet-4.6` @ **$6.600/1M**
- **Monthly Spend**: **$868.2** vs **$3,300** pure centralized -> **73.7% savings ($29,181.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (5 Critical / 25 Watch)
- **SN51 lium.io**: `EMISSION_WHALE_SHARE` (Captures 9.03% of total Finney subnet TAO emission); `MINER_BURN_WALL` (UID table 100% full (256/256) with 0.500 TAO registration burn)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.56% emission share backed by only 591.4 TAO reserve (30.3d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.46% price impact (1446 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.01688 TAO) diverges -8.0% from on-chain EMA)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 6.004 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9845174 dTAO Pulse:
> • 146 active subnets | 1,822,911 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (194k TAO), SN64 Chutes (181k TAO), SN4 Targon (125k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Anthropic: Claude Sonnet 4.6) cuts 500M-tok/mo spend by 73.7% ($29,181.6/yr)
> • Flagged 5 thin-liquidity/slippage redlines across Finney.

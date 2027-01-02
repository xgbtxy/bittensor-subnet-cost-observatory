# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2027-01-02T06:07:49.250Z` · **Finney Block**: `#9,854,335`
- **TAO Spot**: **$146.72** (-4.17% 24h) · **Market Cap**: $1.72B
- **Active dTAO Subnets**: **147** · **Locked AMM Reserve**: **1,820,429 TAO** ($534.2M bilateral depth)
- **Emission Concentration**: **HHI 325.5** (Distributed / Competitive) · **Gini 0.7651** · **Top-5 Share 29.93%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN51 lium.io](https://taostats.io/subnets/51) | 105.9 TAO ($15,530) | 8.41% | 188,025 TAO | 999+d | 0.10% | `WATCH` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 105.8 TAO ($15,526) | 8.41% | 2,918 TAO | 27.6d | 3.36% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 57.8 TAO ($8,487) | 4.60% | 1,773 TAO | 30.6d | 5.39% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 55.8 TAO ($8,186) | 4.43% | 6,041 TAO | 108.3d | 1.68% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.4 TAO ($7,538) | 4.08% | 181,711 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **188,025 TAO** reserve ($55.17M bilateral TVL), spot `0.11332 TAO` (-1.01% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **181,711 TAO** reserve ($53.32M bilateral TVL), spot `0.05703 TAO` (-0.08% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **125,992 TAO** reserve ($36.97M bilateral TVL), spot `0.04413 TAO` (+0.25% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00355 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `anthropic/claude-sonnet-4.6` @ **$6.600/1M**
- **Monthly Spend**: **$868.2** vs **$3,300** pure centralized -> **73.7% savings ($29,181.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (4 Critical / 23 Watch)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.40% emission share backed by only 595.5 TAO reserve (33.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.38% price impact (1438 bps))
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 11.589 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (0.55% emission share backed by only 801.9 TAO reserve (116.0d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.09% price impact (1109 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9854335 dTAO Pulse:
> • 147 active subnets | 1,820,429 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (188k TAO), SN64 Chutes (182k TAO), SN4 Targon (126k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Anthropic: Claude Sonnet 4.6) cuts 500M-tok/mo spend by 73.7% ($29,181.6/yr)
> • Flagged 4 thin-liquidity/slippage redlines across Finney.

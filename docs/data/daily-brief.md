# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2027-01-02T13:40:39.919Z` · **Finney Block**: `#9,856,600`
- **TAO Spot**: **$144.53** (-6.83% 24h) · **Market Cap**: $1.70B
- **Active dTAO Subnets**: **147** · **Locked AMM Reserve**: **1,821,392 TAO** ($526.5M bilateral depth)
- **Emission Concentration**: **HHI 324.5** (Distributed / Competitive) · **Gini 0.7649** · **Top-5 Share 29.86%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 106.8 TAO ($15,432) | 8.47% | 2,970 TAO | 27.8d | 3.30% | `WATCH` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 104.0 TAO ($15,031) | 8.25% | 186,489 TAO | 999+d | 0.10% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 57.9 TAO ($8,375) | 4.60% | 1,789 TAO | 30.9d | 5.34% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 56.0 TAO ($8,087) | 4.44% | 6,073 TAO | 108.5d | 1.67% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.5 TAO ($7,441) | 4.09% | 181,992 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **186,489 TAO** reserve ($53.91M bilateral TVL), spot `0.11148 TAO` (-1.53% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **181,992 TAO** reserve ($52.61M bilateral TVL), spot `0.05721 TAO` (+0.22% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **126,091 TAO** reserve ($36.45M bilateral TVL), spot `0.04420 TAO` (+0.24% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00360 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `anthropic/claude-sonnet-4.6` @ **$6.600/1M**
- **Monthly Spend**: **$868.2** vs **$3,300** pure centralized -> **73.7% savings ($29,181.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (4 Critical / 24 Watch)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.38% emission share backed by only 601.1 TAO reserve (34.6d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.26% price impact (1426 bps))
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 10.392 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (0.54% emission share backed by only 802.6 TAO reserve (116.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.08% price impact (1108 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9856600 dTAO Pulse:
> • 147 active subnets | 1,821,392 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (186k TAO), SN64 Chutes (182k TAO), SN4 Targon (126k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Anthropic: Claude Sonnet 4.6) cuts 500M-tok/mo spend by 73.7% ($29,181.6/yr)
> • Flagged 4 thin-liquidity/slippage redlines across Finney.

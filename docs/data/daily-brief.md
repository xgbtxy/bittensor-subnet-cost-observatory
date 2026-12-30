# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-30T19:29:39.161Z` · **Finney Block**: `#9,836,744`
- **TAO Spot**: **$152.87** (-11.68% 24h) · **Market Cap**: $1.79B
- **Active dTAO Subnets**: **146** · **Locked AMM Reserve**: **1,820,199 TAO** ($556.5M bilateral depth)
- **Emission Concentration**: **HHI 320.9** (Distributed / Competitive) · **Gini 0.7613** · **Top-5 Share 29.38%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN51 lium.io](https://taostats.io/subnets/51) | 110.8 TAO ($16,938) | 8.89% | 191,038 TAO | 999+d | 0.10% | `REDLINE` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 96.0 TAO ($14,671) | 7.70% | 2,589 TAO | 27d | 3.77% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 56.0 TAO ($8,563) | 4.50% | 5,868 TAO | 104.8d | 1.72% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 52.4 TAO ($8,011) | 4.21% | 1,605 TAO | 30.6d | 5.91% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 50.8 TAO ($7,772) | 4.08% | 179,938 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **191,038 TAO** reserve ($58.41M bilateral TVL), spot `0.11736 TAO` (-2.64% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **179,938 TAO** reserve ($55.01M bilateral TVL), spot `0.05585 TAO` (-0.27% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **126,320 TAO** reserve ($38.62M bilateral TVL), spot `0.04431 TAO` (-0.54% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00341 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `anthropic/claude-sonnet-4.6` @ **$6.600/1M**
- **Monthly Spend**: **$868.2** vs **$3,300** pure centralized -> **73.7% savings ($29,181.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (4 Critical / 28 Watch)
- **SN51 lium.io**: `EMISSION_WHALE_SHARE` (Captures 8.89% of total Finney subnet TAO emission); `MINER_BURN_WALL` (UID table 100% full (256/256) with 0.500 TAO registration burn)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.59% emission share backed by only 571.9 TAO reserve (28.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.88% price impact (1488 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.01743 TAO) diverges -10.4% from on-chain EMA)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 7.419 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9836744 dTAO Pulse:
> • 146 active subnets | 1,820,199 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (191k TAO), SN64 Chutes (180k TAO), SN4 Targon (126k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Anthropic: Claude Sonnet 4.6) cuts 500M-tok/mo spend by 73.7% ($29,181.6/yr)
> • Flagged 4 thin-liquidity/slippage redlines across Finney.

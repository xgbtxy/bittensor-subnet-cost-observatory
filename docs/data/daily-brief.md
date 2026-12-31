# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-31T14:40:55.985Z` · **Finney Block**: `#9,842,501`
- **TAO Spot**: **$156.65** (+0.46% 24h) · **Market Cap**: $1.84B
- **Active dTAO Subnets**: **146** · **Locked AMM Reserve**: **1,824,489 TAO** ($571.6M bilateral depth)
- **Emission Concentration**: **HHI 326.5** (Distributed / Competitive) · **Gini 0.763** · **Top-5 Share 29.79%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN51 lium.io](https://taostats.io/subnets/51) | 112.5 TAO ($17,623) | 9.03% | 193,915 TAO | 999+d | 0.10% | `REDLINE` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 98.7 TAO ($15,462) | 7.92% | 2,677 TAO | 27.1d | 3.65% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 58.4 TAO ($9,155) | 4.69% | 6,076 TAO | 104d | 1.67% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 50.8 TAO ($7,958) | 4.08% | 1,605 TAO | 31.6d | 5.91% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 50.6 TAO ($7,930) | 4.06% | 180,822 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **193,915 TAO** reserve ($60.75M bilateral TVL), spot `0.12092 TAO` (+0.71% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **180,822 TAO** reserve ($56.65M bilateral TVL), spot `0.05642 TAO` (+0.26% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **126,065 TAO** reserve ($39.50M bilateral TVL), spot `0.04414 TAO` (-0.20% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00332 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `anthropic/claude-sonnet-4.6` @ **$6.600/1M**
- **Monthly Spend**: **$868.2** vs **$3,300** pure centralized -> **73.7% savings ($29,181.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (5 Critical / 25 Watch)
- **SN51 lium.io**: `EMISSION_WHALE_SHARE` (Captures 9.03% of total Finney subnet TAO emission); `MINER_BURN_WALL` (UID table 100% full (256/256) with 0.500 TAO registration burn)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.59% emission share backed by only 585.8 TAO reserve (29.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.58% price impact (1458 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.01682 TAO) diverges -10.1% from on-chain EMA)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 6.643 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9842501 dTAO Pulse:
> • 146 active subnets | 1,824,489 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (194k TAO), SN64 Chutes (181k TAO), SN4 Targon (126k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Anthropic: Claude Sonnet 4.6) cuts 500M-tok/mo spend by 73.7% ($29,181.6/yr)
> • Flagged 5 thin-liquidity/slippage redlines across Finney.

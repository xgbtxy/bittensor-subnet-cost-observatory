# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-29T19:56:14.205Z` · **Finney Block**: `#9,830,809`
- **TAO Spot**: **$172.93** (-0.75% 24h) · **Market Cap**: $2.03B
- **Active dTAO Subnets**: **145** · **Locked AMM Reserve**: **1,829,417 TAO** ($632.7M bilateral depth)
- **Emission Concentration**: **HHI 320.1** (Distributed / Competitive) · **Gini 0.7601** · **Top-5 Share 29.76%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN51 lium.io](https://taostats.io/subnets/51) | 113.6 TAO ($19,651) | 8.97% | 192,905 TAO | 999+d | 0.10% | `REDLINE` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 92.0 TAO ($15,912) | 7.26% | 2,511 TAO | 27.3d | 3.88% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 60.8 TAO ($10,518) | 4.80% | 6,051 TAO | 99.5d | 1.67% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 59.2 TAO ($10,240) | 4.67% | 1,697 TAO | 28.7d | 5.61% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.5 TAO ($8,901) | 4.06% | 180,307 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **192,905 TAO** reserve ($66.72M bilateral TVL), spot `0.11931 TAO` (-0.57% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **180,307 TAO** reserve ($62.36M bilateral TVL), spot `0.05605 TAO` (-0.44% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **126,678 TAO** reserve ($43.81M bilateral TVL), spot `0.04454 TAO` (-0.95% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00301 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `anthropic/claude-sonnet-4.6` @ **$6.600/1M**
- **Monthly Spend**: **$868.2** vs **$3,300** pure centralized -> **73.7% savings ($29,181.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (7 Critical / 27 Watch)
- **SN51 lium.io**: `EMISSION_WHALE_SHARE` (Captures 8.97% of total Finney subnet TAO emission); `MINER_BURN_WALL` (UID table 100% full (256/256) with 0.500 TAO registration burn)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.79% emission share backed by only 588.0 TAO reserve (25.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.57% price impact (1457 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.01853 TAO) diverges -10.1% from on-chain EMA)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 8.315 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9830809 dTAO Pulse:
> • 145 active subnets | 1,829,417 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (193k TAO), SN64 Chutes (180k TAO), SN4 Targon (127k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Anthropic: Claude Sonnet 4.6) cuts 500M-tok/mo spend by 73.7% ($29,181.6/yr)
> • Flagged 7 thin-liquidity/slippage redlines across Finney.

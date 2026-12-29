# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-29T07:03:17.898Z` · **Finney Block**: `#9,826,945`
- **TAO Spot**: **$177.96** (+0.06% 24h) · **Market Cap**: $2.09B
- **Active dTAO Subnets**: **145** · **Locked AMM Reserve**: **1,825,751 TAO** ($649.8M bilateral depth)
- **Emission Concentration**: **HHI 324.8** (Distributed / Competitive) · **Gini 0.7593** · **Top-5 Share 30.27%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN51 lium.io](https://taostats.io/subnets/51) | 115.5 TAO ($20,561) | 9.12% | 194,401 TAO | 999+d | 0.10% | `REDLINE` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 96.4 TAO ($17,160) | 7.61% | 2,428 TAO | 25.2d | 4.00% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 60.4 TAO ($10,751) | 4.77% | 5,990 TAO | 99.2d | 1.69% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 59.7 TAO ($10,620) | 4.71% | 1,689 TAO | 28.3d | 5.64% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.6 TAO ($9,179) | 4.07% | 180,425 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **194,401 TAO** reserve ($69.19M bilateral TVL), spot `0.12118 TAO` (-0.20% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **180,425 TAO** reserve ($64.22M bilateral TVL), spot `0.05611 TAO` (-1.28% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **127,427 TAO** reserve ($45.35M bilateral TVL), spot `0.04496 TAO` (-0.23% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00293 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `anthropic/claude-sonnet-4.6` @ **$6.600/1M**
- **Monthly Spend**: **$868.2** vs **$3,300** pure centralized -> **73.7% savings ($29,181.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (6 Critical / 26 Watch)
- **SN51 lium.io**: `EMISSION_WHALE_SHARE` (Captures 9.12% of total Finney subnet TAO emission); `MINER_BURN_WALL` (UID table 100% full (256/256) with 0.500 TAO registration burn)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.89% emission share backed by only 589.6 TAO reserve (24.6d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.54% price impact (1454 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.01943 TAO) diverges -8.6% from on-chain EMA)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 8.955 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9826945 dTAO Pulse:
> • 145 active subnets | 1,825,751 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (194k TAO), SN64 Chutes (180k TAO), SN4 Targon (127k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Anthropic: Claude Sonnet 4.6) cuts 500M-tok/mo spend by 73.7% ($29,181.6/yr)
> • Flagged 6 thin-liquidity/slippage redlines across Finney.

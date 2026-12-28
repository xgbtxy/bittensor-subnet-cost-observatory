# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-28T06:26:10.412Z` · **Finney Block**: `#9,819,559`
- **TAO Spot**: **$178.66** (-1.04% 24h) · **Market Cap**: $2.10B
- **Active dTAO Subnets**: **145** · **Locked AMM Reserve**: **1,844,324 TAO** ($659.0M bilateral depth)
- **Emission Concentration**: **HHI 325.1** (Distributed / Competitive) · **Gini 0.7593** · **Top-5 Share 30.18%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN51 lium.io](https://taostats.io/subnets/51) | 120.8 TAO ($21,581) | 9.29% | 197,290 TAO | 999+d | 0.10% | `REDLINE` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 97.6 TAO ($17,431) | 7.50% | 2,337 TAO | 24d | 4.15% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 60.3 TAO ($10,773) | 4.64% | 6,103 TAO | 101.2d | 1.66% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 58.9 TAO ($10,517) | 4.53% | 1,626 TAO | 27.6d | 5.84% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 54.9 TAO ($9,815) | 4.23% | 184,866 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **197,290 TAO** reserve ($70.50M bilateral TVL), spot `0.12481 TAO` (+1.22% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **184,866 TAO** reserve ($66.06M bilateral TVL), spot `0.05888 TAO` (+0.64% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,336 TAO** reserve ($45.86M bilateral TVL), spot `0.04559 TAO` (-0.24% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00291 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (6 Critical / 24 Watch)
- **SN51 lium.io**: `EMISSION_WHALE_SHARE` (Captures 9.29% of total Finney subnet TAO emission); `MINER_BURN_WALL` (UID table 100% full (256/256) with 0.500 TAO registration burn)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.92% emission share backed by only 612.9 TAO reserve (24.6d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.07% price impact (1407 bps))
- **SN82 Noah**: `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.00801 TAO) diverges -8.4% from on-chain EMA); `MINER_BURN_WALL` (UID table 100% full (82/82) with 10.319 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9819559 dTAO Pulse:
> • 145 active subnets | 1,844,324 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (197k TAO), SN64 Chutes (185k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 6 thin-liquidity/slippage redlines across Finney.

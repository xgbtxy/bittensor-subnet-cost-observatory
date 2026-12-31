# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-31T06:17:04.976Z` · **Finney Block**: `#9,839,982`
- **TAO Spot**: **$156.06** (-7.36% 24h) · **Market Cap**: $1.83B
- **Active dTAO Subnets**: **146** · **Locked AMM Reserve**: **1,823,799 TAO** ($569.2M bilateral depth)
- **Emission Concentration**: **HHI 324.4** (Distributed / Competitive) · **Gini 0.7627** · **Top-5 Share 29.66%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN51 lium.io](https://taostats.io/subnets/51) | 112.0 TAO ($17,478) | 8.98% | 193,009 TAO | 999+d | 0.10% | `REDLINE` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 97.2 TAO ($15,172) | 7.80% | 2,651 TAO | 27.3d | 3.68% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 58.1 TAO ($9,072) | 4.66% | 6,027 TAO | 103.7d | 1.68% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 51.7 TAO ($8,069) | 4.15% | 1,594 TAO | 30.8d | 5.95% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 50.8 TAO ($7,922) | 4.07% | 180,664 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **193,009 TAO** reserve ($60.24M bilateral TVL), spot `0.11979 TAO` (+0.00% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **180,664 TAO** reserve ($56.39M bilateral TVL), spot `0.05631 TAO` (+0.30% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **126,098 TAO** reserve ($39.36M bilateral TVL), spot `0.04416 TAO` (-0.36% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00333 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `anthropic/claude-sonnet-4.6` @ **$6.600/1M**
- **Monthly Spend**: **$868.2** vs **$3,300** pure centralized -> **73.7% savings ($29,181.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (5 Critical / 27 Watch)
- **SN51 lium.io**: `EMISSION_WHALE_SHARE` (Captures 8.98% of total Finney subnet TAO emission); `MINER_BURN_WALL` (UID table 100% full (256/256) with 0.618 TAO registration burn)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.66% emission share backed by only 596.3 TAO reserve (28.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.36% price impact (1436 bps))
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 6.972 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9839982 dTAO Pulse:
> • 146 active subnets | 1,823,799 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (193k TAO), SN64 Chutes (181k TAO), SN4 Targon (126k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Anthropic: Claude Sonnet 4.6) cuts 500M-tok/mo spend by 73.7% ($29,181.6/yr)
> • Flagged 5 thin-liquidity/slippage redlines across Finney.

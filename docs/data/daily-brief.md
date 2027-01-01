# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2027-01-01T19:50:42.685Z` · **Finney Block**: `#9,851,250`
- **TAO Spot**: **$152.97** (-1.20% 24h) · **Market Cap**: $1.79B
- **Active dTAO Subnets**: **147** · **Locked AMM Reserve**: **1,817,551 TAO** ($556.1M bilateral depth)
- **Emission Concentration**: **HHI 323** (Distributed / Competitive) · **Gini 0.7642** · **Top-5 Share 29.77%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN51 lium.io](https://taostats.io/subnets/51) | 105.2 TAO ($16,086) | 8.40% | 187,301 TAO | 999+d | 0.10% | `WATCH` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 103.4 TAO ($15,817) | 8.26% | 2,862 TAO | 27.7d | 3.42% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 56.6 TAO ($8,651) | 4.52% | 6,051 TAO | 107d | 1.67% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 56.1 TAO ($8,579) | 4.48% | 1,767 TAO | 31.5d | 5.40% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.5 TAO ($7,880) | 4.11% | 181,873 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **187,301 TAO** reserve ($57.30M bilateral TVL), spot `0.11245 TAO` (-4.57% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **181,873 TAO** reserve ($55.64M bilateral TVL), spot `0.05712 TAO` (+0.22% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **125,881 TAO** reserve ($38.51M bilateral TVL), spot `0.04404 TAO` (+0.24% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00340 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `anthropic/claude-sonnet-4.6` @ **$6.600/1M**
- **Monthly Spend**: **$868.2** vs **$3,300** pure centralized -> **73.7% savings ($29,181.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (3 Critical / 25 Watch)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.45% emission share backed by only 593.7 TAO reserve (32.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.42% price impact (1442 bps))
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 13.444 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (0.55% emission share backed by only 802.0 TAO reserve (116.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.09% price impact (1109 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9851250 dTAO Pulse:
> • 147 active subnets | 1,817,551 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (187k TAO), SN64 Chutes (182k TAO), SN4 Targon (126k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Anthropic: Claude Sonnet 4.6) cuts 500M-tok/mo spend by 73.7% ($29,181.6/yr)
> • Flagged 3 thin-liquidity/slippage redlines across Finney.

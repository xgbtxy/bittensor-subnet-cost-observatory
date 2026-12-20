# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-20T12:12:09.375Z` · **Finney Block**: `#9,763,689`
- **TAO Spot**: **$173.51** (-3.27% 24h) · **Market Cap**: $2.04B
- **Active dTAO Subnets**: **141** · **Locked AMM Reserve**: **1,829,049 TAO** ($634.7M bilateral depth)
- **Emission Concentration**: **HHI 313.7** (Distributed / Competitive) · **Gini 0.7438** · **Top-5 Share 27.59%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 136.9 TAO ($23,752) | 9.54% | 1,515 TAO | 11.1d | 6.23% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 90.9 TAO ($15,770) | 6.33% | 172,267 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 60.6 TAO ($10,520) | 4.22% | 5,391 TAO | 88.9d | 1.87% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 56.1 TAO ($9,734) | 3.91% | 2,685 TAO | 47.9d | 3.64% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 51.5 TAO ($8,941) | 3.59% | 73,563 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **181,169 TAO** reserve ($62.87M bilateral TVL), spot `0.05366 TAO` (+0.12% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **172,267 TAO** reserve ($59.78M bilateral TVL), spot `0.09455 TAO` (-0.52% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,175 TAO** reserve ($46.21M bilateral TVL), spot `0.04900 TAO` (-0.06% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00300 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (11 Critical / 25 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.54% emission share backed by only 1515.5 TAO reserve (11.1d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.23% price impact (623 bps)); `EMISSION_WHALE_SHARE` (Captures 9.54% of total Finney subnet TAO emission)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 3.352 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.51% emission share backed by only 592.7 TAO reserve (16.4d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.47% price impact (1447 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9763689 dTAO Pulse:
> • 141 active subnets | 1,829,049 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (181k TAO), SN51 lium.io (172k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 11 thin-liquidity/slippage redlines across Finney.

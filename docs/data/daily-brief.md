# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-20T04:57:14.145Z` · **Finney Block**: `#9,761,514`
- **TAO Spot**: **$174.22** (+2.15% 24h) · **Market Cap**: $2.04B
- **Active dTAO Subnets**: **141** · **Locked AMM Reserve**: **1,828,830 TAO** ($637.2M bilateral depth)
- **Emission Concentration**: **HHI 313.3** (Distributed / Competitive) · **Gini 0.7434** · **Top-5 Share 27.56%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 136.5 TAO ($23,781) | 9.52% | 1,464 TAO | 10.7d | 6.44% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 91.1 TAO ($15,874) | 6.35% | 172,437 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 58.8 TAO ($10,242) | 4.10% | 5,247 TAO | 89.2d | 1.92% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 57.1 TAO ($9,949) | 3.98% | 2,689 TAO | 47.1d | 3.63% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 51.7 TAO ($9,005) | 3.60% | 73,647 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **181,108 TAO** reserve ($63.11M bilateral TVL), spot `0.05361 TAO` (+0.11% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **172,437 TAO** reserve ($60.08M bilateral TVL), spot `0.09474 TAO` (-0.66% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,148 TAO** reserve ($46.39M bilateral TVL), spot `0.04898 TAO` (-0.19% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00299 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (11 Critical / 25 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.52% emission share backed by only 1463.6 TAO reserve (10.7d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.44% price impact (644 bps)); `EMISSION_WHALE_SHARE` (Captures 9.52% of total Finney subnet TAO emission)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 3.495 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.48% emission share backed by only 582.7 TAO reserve (16.4d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.68% price impact (1468 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9761514 dTAO Pulse:
> • 141 active subnets | 1,828,830 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (181k TAO), SN51 lium.io (172k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 11 thin-liquidity/slippage redlines across Finney.

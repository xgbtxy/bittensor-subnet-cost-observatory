# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-21T15:14:48.985Z` · **Finney Block**: `#9,771,802`
- **TAO Spot**: **$167.11** (-2.43% 24h) · **Market Cap**: $1.96B
- **Active dTAO Subnets**: **142** · **Locked AMM Reserve**: **1,830,476 TAO** ($611.8M bilateral depth)
- **Emission Concentration**: **HHI 319.7** (Distributed / Competitive) · **Gini 0.7468** · **Top-5 Share 27.88%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 144.0 TAO ($24,057) | 9.98% | 1,723 TAO | 12d | 5.53% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 91.0 TAO ($15,210) | 6.31% | 172,466 TAO | 999+d | 0.11% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 61.9 TAO ($10,338) | 4.29% | 5,473 TAO | 88.5d | 1.84% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 54.1 TAO ($9,041) | 3.75% | 2,706 TAO | 50d | 3.61% | `HEALTHY` |
| [SN120 Affine](https://taostats.io/subnets/120) | 51.3 TAO ($8,565) | 3.55% | 73,425 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **178,971 TAO** reserve ($59.82M bilateral TVL), spot `0.05240 TAO` (-0.46% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **172,466 TAO** reserve ($57.64M bilateral TVL), spot `0.09477 TAO` (+0.09% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,149 TAO** reserve ($44.50M bilateral TVL), spot `0.04901 TAO` (-0.03% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00312 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (10 Critical / 25 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (9.98% emission share backed by only 1722.7 TAO reserve (12.0d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 9.98% of total Finney subnet TAO emission)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 8.605 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.54% emission share backed by only 644.0 TAO reserve (17.5d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 13.48% price impact (1348 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9771802 dTAO Pulse:
> • 142 active subnets | 1,830,476 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (179k TAO), SN51 lium.io (172k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 10 thin-liquidity/slippage redlines across Finney.

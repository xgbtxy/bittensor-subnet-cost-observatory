# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-19T05:08:47.610Z` · **Finney Block**: `#9,754,372`
- **TAO Spot**: **$172.82** (+8.62% 24h) · **Market Cap**: $2.03B
- **Active dTAO Subnets**: **140** · **Locked AMM Reserve**: **1,825,267 TAO** ($630.9M bilateral depth)
- **Emission Concentration**: **HHI 297.1** (Distributed / Competitive) · **Gini 0.7286** · **Top-5 Share 26.59%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 126.8 TAO ($21,910) | 8.81% | 1,321 TAO | 10.4d | 7.08% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 91.3 TAO ($15,784) | 6.34% | 172,756 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 58.0 TAO ($10,024) | 4.03% | 2,648 TAO | 45.7d | 3.69% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 54.7 TAO ($9,448) | 3.80% | 4,996 TAO | 91.4d | 2.01% | `WATCH` |
| [SN120 Affine](https://taostats.io/subnets/120) | 52.0 TAO ($8,986) | 3.61% | 73,890 TAO | 999+d | 0.19% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **179,909 TAO** reserve ($62.18M bilateral TVL), spot `0.05288 TAO` (-1.19% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **172,756 TAO** reserve ($59.71M bilateral TVL), spot `0.09509 TAO` (-1.81% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **133,389 TAO** reserve ($46.10M bilateral TVL), spot `0.04917 TAO` (-0.44% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00301 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (11 Critical / 27 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (8.81% emission share backed by only 1320.8 TAO reserve (10.4d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 7.08% price impact (708 bps)); `EMISSION_WHALE_SHARE` (Captures 8.81% of total Finney subnet TAO emission)
- **SN82 Noah**: `MINER_BURN_WALL` (UID table 100% full (82/82) with 4.009 TAO registration burn)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.32% emission share backed by only 549.3 TAO reserve (16.5d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 15.44% price impact (1544 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9754372 dTAO Pulse:
> • 140 active subnets | 1,825,267 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (180k TAO), SN51 lium.io (173k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 11 thin-liquidity/slippage redlines across Finney.

# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-17T12:59:50.997Z` · **Finney Block**: `#9,742,328`
- **TAO Spot**: **$161.00** (+6.85% 24h) · **Market Cap**: $1.89B
- **Active dTAO Subnets**: **139** · **Locked AMM Reserve**: **1,841,446 TAO** ($592.9M bilateral depth)
- **Emission Concentration**: **HHI 292.4** (Distributed / Competitive) · **Gini 0.7238** · **Top-5 Share 26.48%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 131.8 TAO ($21,214) | 8.84% | 1,045 TAO | 7.9d | 8.77% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 95.3 TAO ($15,350) | 6.39% | 176,771 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 59.3 TAO ($9,541) | 3.97% | 2,570 TAO | 43.4d | 3.79% | `HEALTHY` |
| [SN92 REAX](https://taostats.io/subnets/92) | 57.2 TAO ($9,206) | 3.83% | 5,003 TAO | 87.5d | 2.01% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 51.3 TAO ($8,258) | 3.44% | 184,644 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **184,644 TAO** reserve ($59.46M bilateral TVL), spot `0.05565 TAO` (-0.91% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **176,771 TAO** reserve ($56.92M bilateral TVL), spot `0.09955 TAO` (-1.75% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **132,910 TAO** reserve ($42.80M bilateral TVL), spot `0.04875 TAO` (-0.80% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.417/1M** (`0.00259 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$554.3** vs **$1,937.5** pure centralized -> **71.4% savings ($16,598.4/yr)**.

## 4. Concentration & Thin-Pool Redlines (14 Critical / 27 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (8.84% emission share backed by only 1045.5 TAO reserve (7.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 8.77% price impact (877 bps)); `EMISSION_WHALE_SHARE` (Captures 8.84% of total Finney subnet TAO emission)
- **SN84 Soren**: `THIN_ALPHA_LIQUIDITY` (3.32% emission share backed by only 895.4 TAO reserve (18.1d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 10.09% price impact (1009 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN82 Noah**: `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 6.13% price impact (613 bps)); `MINER_BURN_WALL` (UID table 100% full (82/82) with 3.268 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9742328 dTAO Pulse:
> • 139 active subnets | 1,841,446 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (185k TAO), SN51 lium.io (177k TAO), SN4 Targon (133k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 71.4% ($16,598.4/yr)
> • Flagged 14 thin-liquidity/slippage redlines across Finney.

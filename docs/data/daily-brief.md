# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-13T04:23:56.871Z` · **Finney Block**: `#9,710,964`
- **TAO Spot**: **$148.25** (+0.68% 24h) · **Market Cap**: $1.74B
- **Active dTAO Subnets**: **137** · **Locked AMM Reserve**: **1,881,823 TAO** ($558.0M bilateral depth)
- **Emission Concentration**: **HHI 326.6** (Distributed / Competitive) · **Gini 0.763** · **Top-5 Share 29.89%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 138.7 TAO ($20,569) | 8.77% | 1,828 TAO | 13.2d | 5.23% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 100.2 TAO ($14,859) | 6.34% | 180,636 TAO | 999+d | 0.11% | `WATCH` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 93.2 TAO ($13,811) | 5.89% | 693 TAO | 7.4d | 12.65% | `REDLINE` |
| [SN92 REAX](https://taostats.io/subnets/92) | 70.9 TAO ($10,511) | 4.48% | 5,214 TAO | 73.5d | 1.93% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 69.6 TAO ($10,319) | 4.40% | 2,659 TAO | 38.2d | 3.67% | `WATCH` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **186,313 TAO** reserve ($55.24M bilateral TVL), spot `0.05675 TAO` (-0.15% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **180,636 TAO** reserve ($53.56M bilateral TVL), spot `0.10437 TAO` (-0.62% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **136,022 TAO** reserve ($40.33M bilateral TVL), spot `0.05110 TAO` (-0.22% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.417/1M** (`0.00281 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$554.3** vs **$1,937.5** pure centralized -> **71.4% savings ($16,598.4/yr)**.

## 4. Concentration & Thin-Pool Redlines (10 Critical / 25 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (8.77% emission share backed by only 1827.9 TAO reserve (13.2d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 8.77% of total Finney subnet TAO emission)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (5.89% emission share backed by only 693.1 TAO reserve (7.4d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 12.65% price impact (1265 bps)); `EMISSION_WHALE_SHARE` (Captures 5.89% of total Finney subnet TAO emission); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.04305 TAO) diverges +94.4% from on-chain EMA)
- **SN84 Soren**: `THIN_ALPHA_LIQUIDITY` (3.08% emission share backed by only 677.2 TAO reserve (13.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 12.90% price impact (1290 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9710964 dTAO Pulse:
> • 137 active subnets | 1,881,823 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (186k TAO), SN51 lium.io (181k TAO), SN4 Targon (136k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 71.4% ($16,598.4/yr)
> • Flagged 10 thin-liquidity/slippage redlines across Finney.

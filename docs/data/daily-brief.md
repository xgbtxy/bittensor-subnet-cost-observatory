# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-08T18:21:18.770Z` · **Finney Block**: `#9,679,155`
- **TAO Spot**: **$153.47** (-0.74% 24h) · **Market Cap**: $1.80B
- **Active dTAO Subnets**: **135** · **Locked AMM Reserve**: **1,891,394 TAO** ($580.5M bilateral depth)
- **Emission Concentration**: **HHI 338.6** (Distributed / Competitive) · **Gini 0.7614** · **Top-5 Share 30.88%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 129.5 TAO ($19,868) | 8.93% | 1,158 TAO | 8.9d | 7.99% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 102.4 TAO ($15,720) | 7.07% | 182,283 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 83.5 TAO ($12,816) | 5.76% | 2,696 TAO | 32.3d | 3.62% | `REDLINE` |
| [SN92 REAX](https://taostats.io/subnets/92) | 78.6 TAO ($12,067) | 5.42% | 5,088 TAO | 64.7d | 1.98% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 53.6 TAO ($8,222) | 3.70% | 188,237 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **188,237 TAO** reserve ($57.78M bilateral TVL), spot `0.05808 TAO` (-0.02% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **182,283 TAO** reserve ($55.95M bilateral TVL), spot `0.10681 TAO` (-0.09% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **135,810 TAO** reserve ($41.69M bilateral TVL), spot `0.05110 TAO` (-0.17% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.399/1M** (`0.00260 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$547.02** vs **$1,937.5** pure centralized -> **71.8% savings ($16,685.76/yr)**.

## 4. Concentration & Thin-Pool Redlines (14 Critical / 23 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (8.93% emission share backed by only 1158.2 TAO reserve (8.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 7.99% price impact (799 bps)); `EMISSION_WHALE_SHARE` (Captures 8.93% of total Finney subnet TAO emission)
- **SN116 Carbon**: `EMISSION_WHALE_SHARE` (Captures 5.76% of total Finney subnet TAO emission); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02486 TAO) diverges +27.2% from on-chain EMA)
- **SN113 Elo**: `THIN_ALPHA_LIQUIDITY` (3.48% emission share backed by only 668.0 TAO reserve (13.3d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 13.06% price impact (1306 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9679155 dTAO Pulse:
> • 135 active subnets | 1,891,394 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (188k TAO), SN51 lium.io (182k TAO), SN4 Targon (136k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 71.8% ($16,685.76/yr)
> • Flagged 14 thin-liquidity/slippage redlines across Finney.

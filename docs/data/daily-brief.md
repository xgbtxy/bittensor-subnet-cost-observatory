# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-09T11:18:56.715Z` · **Finney Block**: `#9,684,243`
- **TAO Spot**: **$149.76** (-4.06% 24h) · **Market Cap**: $1.76B
- **Active dTAO Subnets**: **135** · **Locked AMM Reserve**: **1,890,479 TAO** ($566.2M bilateral depth)
- **Emission Concentration**: **HHI 336** (Distributed / Competitive) · **Gini 0.7593** · **Top-5 Share 30.78%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN35 TTedu](https://taostats.io/subnets/35) | 124.9 TAO ($18,700) | 8.57% | 1,233 TAO | 9.9d | 7.54% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 101.9 TAO ($15,255) | 6.99% | 181,844 TAO | 999+d | 0.11% | `WATCH` |
| [SN116 Carbon](https://taostats.io/subnets/116) | 94.2 TAO ($14,112) | 6.47% | 2,620 TAO | 27.8d | 3.72% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 74.8 TAO ($11,202) | 5.13% | 5,027 TAO | 67.2d | 2.00% | `WATCH` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 52.9 TAO ($7,923) | 3.63% | 187,079 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN64 Chutes** (`AI Inference & Serverless`): **187,079 TAO** reserve ($56.03M bilateral TVL), spot `0.05734 TAO` (-0.63% vs EMA).
- **SN51 lium.io** (`GPU & Confidential Compute`): **181,844 TAO** reserve ($54.47M bilateral TVL), spot `0.10621 TAO` (-0.47% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **135,883 TAO** reserve ($40.70M bilateral TVL), spot `0.05113 TAO` (-0.01% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.399/1M** (`0.00266 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$547.02** vs **$1,937.5** pure centralized -> **71.8% savings ($16,685.76/yr)**.

## 4. Concentration & Thin-Pool Redlines (11 Critical / 26 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (8.57% emission share backed by only 1233.2 TAO reserve (9.9d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 7.54% price impact (754 bps)); `EMISSION_WHALE_SHARE` (Captures 8.57% of total Finney subnet TAO emission)
- **SN113 Elo**: `THIN_ALPHA_LIQUIDITY` (3.54% emission share backed by only 724.6 TAO reserve (14.0d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 12.17% price impact (1217 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.01377 TAO) diverges +8.8% from on-chain EMA); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)
- **SN84 Soren**: `THIN_ALPHA_LIQUIDITY` (3.16% emission share backed by only 510.8 TAO reserve (11.1d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 16.41% price impact (1641 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.01272 TAO) diverges +11.0% from on-chain EMA); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9684243 dTAO Pulse:
> • 135 active subnets | 1,890,479 TAO locked in subnet AMM pools
> • Deepest pools: SN64 Chutes (187k TAO), SN51 lium.io (182k TAO), SN4 Targon (136k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 71.8% ($16,685.76/yr)
> • Flagged 11 thin-liquidity/slippage redlines across Finney.

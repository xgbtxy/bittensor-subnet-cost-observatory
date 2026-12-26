# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-26T05:50:46.934Z` · **Finney Block**: `#9,804,982`
- **TAO Spot**: **$172.94** (+2.49% 24h) · **Market Cap**: $2.03B
- **Active dTAO Subnets**: **144** · **Locked AMM Reserve**: **1,839,428 TAO** ($636.2M bilateral depth)
- **Emission Concentration**: **HHI 314.8** (Distributed / Competitive) · **Gini 0.7534** · **Top-5 Share 28.38%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 135.4 TAO ($23,424) | 8.97% | 2,213 TAO | 16.3d | 4.37% | `REDLINE` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 115.5 TAO ($19,971) | 7.65% | 192,830 TAO | 999+d | 0.10% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 64.7 TAO ($11,190) | 4.28% | 5,952 TAO | 92d | 1.70% | `WATCH` |
| [SN141 TensorArx](https://taostats.io/subnets/141) | 60.0 TAO ($10,376) | 3.97% | 512 TAO | 8.5d | 16.38% | `REDLINE` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 53.0 TAO ($9,170) | 3.51% | 181,731 TAO | 999+d | 0.11% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **192,830 TAO** reserve ($66.70M bilateral TVL), spot `0.11931 TAO` (+3.96% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **181,731 TAO** reserve ($62.86M bilateral TVL), spot `0.05684 TAO` (+0.30% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,384 TAO** reserve ($44.41M bilateral TVL), spot `0.04562 TAO` (+0.05% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00301 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (9 Critical / 20 Watch)
- **SN135 Layer 1**: `THIN_ALPHA_LIQUIDITY` (8.97% emission share backed by only 2213.4 TAO reserve (16.3d emission coverage)); `EMISSION_WHALE_SHARE` (Captures 8.97% of total Finney subnet TAO emission)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (3.97% emission share backed by only 511.9 TAO reserve (8.5d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 16.38% price impact (1638 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02379 TAO) diverges +29.9% from on-chain EMA)
- **SN130 Atlas**: `THIN_ALPHA_LIQUIDITY` (2.39% emission share backed by only 787.2 TAO reserve (21.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 11.31% price impact (1131 bps)); `MINER_BURN_WALL` (UID table 100% full (256/256) with 1.000 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9804982 dTAO Pulse:
> • 144 active subnets | 1,839,428 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (193k TAO), SN64 Chutes (182k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 9 thin-liquidity/slippage redlines across Finney.

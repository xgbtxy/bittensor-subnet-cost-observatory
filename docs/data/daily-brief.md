# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-27T05:42:30.850Z` · **Finney Block**: `#9,812,141`
- **TAO Spot**: **$180.91** (+4.77% 24h) · **Market Cap**: $2.12B
- **Active dTAO Subnets**: **144** · **Locked AMM Reserve**: **1,840,817 TAO** ($666.0M bilateral depth)
- **Emission Concentration**: **HHI 306.8** (Distributed / Competitive) · **Gini 0.7537** · **Top-5 Share 28.28%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN135 Layer 1](https://taostats.io/subnets/135) | 130.1 TAO ($23,540) | 8.17% | 2,354 TAO | 18.1d | 4.12% | `WATCH` |
| [SN51 lium.io](https://taostats.io/subnets/51) | 118.0 TAO ($21,341) | 7.41% | 194,942 TAO | 999+d | 0.10% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 75.9 TAO ($13,725) | 4.76% | 1,752 TAO | 23.1d | 5.44% | `REDLINE` |
| [SN141 TensorArx](https://taostats.io/subnets/141) | 69.5 TAO ($12,574) | 4.36% | 572 TAO | 8.2d | 14.92% | `REDLINE` |
| [SN92 REAX](https://taostats.io/subnets/92) | 56.9 TAO ($10,302) | 3.58% | 5,652 TAO | 99.3d | 1.79% | `WATCH` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **194,942 TAO** reserve ($70.53M bilateral TVL), spot `0.12187 TAO` (+1.70% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **184,084 TAO** reserve ($66.61M bilateral TVL), spot `0.05835 TAO` (+1.98% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,651 TAO** reserve ($46.55M bilateral TVL), spot `0.04579 TAO` (+0.19% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00288 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (8 Critical / 22 Watch)
- **SN35 TTedu**: `THIN_ALPHA_LIQUIDITY` (4.76% emission share backed by only 1752.4 TAO reserve (23.1d emission coverage)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02435 TAO) diverges +23.9% from on-chain EMA)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (4.36% emission share backed by only 571.9 TAO reserve (8.2d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.92% price impact (1492 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02362 TAO) diverges +17.0% from on-chain EMA)
- **SN140 Honmono**: `THIN_ALPHA_LIQUIDITY` (2.96% emission share backed by only 359.7 TAO reserve (7.6d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 21.78% price impact (2178 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02213 TAO) diverges +38.8% from on-chain EMA)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9812141 dTAO Pulse:
> • 144 active subnets | 1,840,817 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (195k TAO), SN64 Chutes (184k TAO), SN4 Targon (129k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 8 thin-liquidity/slippage redlines across Finney.

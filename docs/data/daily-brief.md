# Bittensor dTAO Subnet Economics & Inference Cost Brief

- **Captured (UTC)**: `2026-12-27T22:14:48.812Z` · **Finney Block**: `#9,817,102`
- **TAO Spot**: **$184.32** (+0.95% 24h) · **Market Cap**: $2.16B
- **Active dTAO Subnets**: **145** · **Locked AMM Reserve**: **1,841,688 TAO** ($678.9M bilateral depth)
- **Emission Concentration**: **HHI 311.4** (Distributed / Competitive) · **Gini 0.7474** · **Top-5 Share 29.24%**

## 1. Top Emission Subnets vs Pool Depth Coverage
| Subnet | Daily Emission | Share | TAO Pool Reserve | Coverage | 100-TAO Slippage | Status |
|---|---:|---:|---:|---:|---:|---|
| [SN51 lium.io](https://taostats.io/subnets/51) | 120.0 TAO ($22,124) | 9.03% | 196,628 TAO | 999+d | 0.10% | `REDLINE` |
| [SN135 Layer 1](https://taostats.io/subnets/135) | 96.8 TAO ($17,841) | 7.28% | 2,321 TAO | 24d | 4.18% | `WATCH` |
| [SN92 REAX](https://taostats.io/subnets/92) | 58.9 TAO ($10,856) | 4.43% | 5,795 TAO | 98.4d | 1.74% | `WATCH` |
| [SN35 TTedu](https://taostats.io/subnets/35) | 58.1 TAO ($10,716) | 4.37% | 1,665 TAO | 28.6d | 5.71% | `HEALTHY` |
| [SN64 Chutes](https://taostats.io/subnets/64) | 54.7 TAO ($10,086) | 4.12% | 184,521 TAO | 999+d | 0.10% | `HEALTHY` |

## 2. Deepest Liquidity Anchors
- **SN51 lium.io** (`GPU & Confidential Compute`): **196,628 TAO** reserve ($72.48M bilateral TVL), spot `0.12401 TAO` (+1.60% vs EMA).
- **SN64 Chutes** (`AI Inference & Serverless`): **184,521 TAO** reserve ($68.02M bilateral TVL), spot `0.05865 TAO` (+0.74% vs EMA).
- **SN4 Targon** (`AI Inference & Serverless`): **128,300 TAO** reserve ($47.30M bilateral TVL), spot `0.04556 TAO` (-0.56% vs EMA).

## 3. 80/20 Hybrid AI Inference Routing Benchmark (500M tokens/mo, 70/30 I/O)
- **Bittensor Primary (80%)**: `Qwen/Qwen3.8-27B-TEE` @ **$0.520/1M** (`0.00282 TAO/1M`, TEE: `true`)
- **Centralized Fallback (20%)**: `google/gemini-2.5-pro-preview` @ **$3.875/1M**
- **Monthly Spend**: **$595.7** vs **$1,937.5** pure centralized -> **69.3% savings ($16,101.6/yr)**.

## 4. Concentration & Thin-Pool Redlines (8 Critical / 22 Watch)
- **SN51 lium.io**: `EMISSION_WHALE_SHARE` (Captures 9.03% of total Finney subnet TAO emission); `MINER_BURN_WALL` (UID table 100% full (256/256) with 0.500 TAO registration burn)
- **SN141 TensorArx**: `THIN_ALPHA_LIQUIDITY` (1.93% emission share backed by only 611.0 TAO reserve (23.8d emission coverage)); `HIGH_AMM_SLIPPAGE` (100 TAO alpha order incurs 14.10% price impact (1410 bps)); `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.02347 TAO) diverges +10.5% from on-chain EMA)
- **SN82 Noah**: `SPOT_EMA_DIVERGENCE` (Spot alpha price (0.00805 TAO) diverges -13.1% from on-chain EMA); `MINER_BURN_WALL` (UID table 100% full (82/82) with 10.818 TAO registration burn)

## 5. Ready-to-Post X / Developer Thread Snippet
> Bittensor Finney Block #9817102 dTAO Pulse:
> • 145 active subnets | 1,841,688 TAO locked in subnet AMM pools
> • Deepest pools: SN51 lium.io (197k TAO), SN64 Chutes (185k TAO), SN4 Targon (128k TAO)
> • 80/20 hybrid LLM routing (SN64 · Qwen3.8-27B-TEE + Google: Gemini 2.5 Pro Preview 06-05) cuts 500M-tok/mo spend by 69.3% ($16,101.6/yr)
> • Flagged 8 thin-liquidity/slippage redlines across Finney.

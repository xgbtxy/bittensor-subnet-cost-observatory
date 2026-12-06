# 3-Minute Demo Script — Bittensor Subnet Economics & AI Inference Cost Observatory

**Event**: 2026 Bittensor Global Hackathon (HackQuest)  
**Track**: Track 2 — Bittensor Developer Tools & Infrastructure (`$3,000 USD` pool)  
**Live App**: `https://xgbtxy.github.io/bittensor-subnet-cost-observatory/`  
**Repository**: `https://github.com/xgbtxy/bittensor-subnet-cost-observatory`

---

## 0:00 – 0:35 · The Developer Problem on Dynamic TAO (dTAO)

> "Since Bittensor transitioned to Dynamic TAO, builders and AI routing teams face two acute blind spots:
> 1. **Headline Emission Illusion**: A subnet can rank top-3 in daily TAO emissions while sitting on a thin `<1,000 TAO` AMM reserve — meaning a single 100-TAO alpha swap triggers `>10%` on-chain slippage.
> 2. **Opaque Inference Unit Economics**: Teams spending `$2k–$50k/month` on centralized frontier APIs lack a live, verifiable calculator comparing real Bittensor decentralized inference gateways (including hardware-attested TEE models in native TAO and USD) against OpenAI, Anthropic, and Google."

---

## 0:35 – 1:30 · Zero-Key L1 Subtensor SCALE Telemetry & Slippage Quadrant

1. **Point to the Top Telemetry Strip**:
   - Highlight the live Finney Mainnet block number, live TAO/USD multi-oracle spot cross-check (CoinGecko + Coinbase), total active dTAO subnets (`134`), and total locked AMM pool reserve (`~1.89M TAO` / `~$560M` bilateral depth).
   - Emphasize **zero npm bloat & zero required API keys**: `src/lib/scale-subtensor.mjs` decodes `subnetInfo_getAllDynamicInfo`, `subnetInfo_getSubnetsInfo_v2`, and `swap_simSwapTaoForAlpha` binary SCALE payloads directly from Opentensor's Finney L1 RPC (`entrypoint-finney.opentensor.ai`).
2. **Walk through Panel 1 (`dTAO Liquidity Depth vs Emission Share Quadrant`)**:
   - Show the **Deep Liquidity Anchor Zone** on the right (`SN64 Chutes` with `~188k TAO`, `SN51 lium.io` with `~183k TAO`, `SN4 Targon` with `~136k TAO` — `<0.15%` slippage on 100-TAO swaps).
   - Contrast with the **Thin-Pool Exit Slippage Zone** on the top-left (subnets capturing `3%–9%` of network emission backed by `<900 TAO` reserves and `>10%` 100-TAO slippage).

---

## 1:30 – 2:15 · Live 80/20 Decentralized vs Centralized LLM Cost Router

1. **Scroll to Panel 2 (`Decentralized Bittensor Inference vs Centralized Frontier API Cost Comparator`)**:
   - Show that pricing is fetched live from `https://llm.chutes.ai/v1/models` (both USD and native `TAO/1M` tokens, plus Intel TDX / confidential `TEE` attestation flags) alongside live centralized frontier rates (`Claude Sonnet 4.6`, `Gemini 2.5 Pro`, `GPT-4o`, `DeepSeek`).
2. **Drag the Monthly Token Slider (`500M` -> `2,000M` tokens/mo) & Bittensor Route Slider (`80% BT / 20% Frontier`)**:
   - Demonstrate how routing 80% of production RAG/coding workloads to `SN64 · Qwen3.8-27B-TEE` (confidential compute) while keeping a 20% centralized frontier fallback cuts TCO by **`~71.7%`** — saving **`>$16,600/year`** at 500M tokens/month (`>$66,000/year` at 2B tokens/month).
3. **Click `Export SVG` / `Copy <iframe>` / `Copy Daily X / MD Brief`**:
   - Show instant deterministic brief generation for subnet researchers and ecosystem analysts.

---

## 2:15 – 3:00 · Multi-Subnet Operator Audit & Streamable HTTP MCP Server

1. **Show Panel 3 & Panel 4 (`Concentration Waterfall + Operator Clusters + Explorer`)**:
   - Highlight how combining L1 coldkey fingerprints with verified `SubnetIdentityV3` GitHub organizations uncovers real multi-subnet operators (`macrocosm-os` across SN1/SN9/SN13, `datura-ai` across SN51/SN22, `taostat`, `qbittensor-labs`).
2. **Show Terminal / AI Coding Agent MCP Call (`npm run mcp`)**:
   - Run `npm run mcp` (`http://127.0.0.1:8788/mcp`) and show any MCP-compatible coding agent (Claude Code, Cursor, Windsurf) calling:
     - `get_bittensor_subnet_snapshot`
     - `compare_tao_vs_centralized_llm`
     - `audit_subnet_concentration`
   - **Go-to-Market**: Free open-source MIT static observatory (auto-refreshed every 6h via GitHub Actions) + zero-install local MCP server turning every AI coding assistant into a Bittensor-aware inference router.

#!/usr/bin/env node
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  auditSubnetConcentration,
  compareInferenceCosts
} from './lib/economics-engine.mjs';
import { collectSnapshot } from '../scripts/collect.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT_DIR, 'docs');
const DEFAULT_SNAPSHOT_PATH = path.join(DOCS_DIR, 'data', 'snapshot.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

export const MCP_TOOLS = [
  {
    name: 'get_bittensor_subnet_snapshot',
    description:
      'Query live Bittensor Finney dTAO subnet economics, AMM pool reserves (tao_in/alpha_in), spot vs EMA prices, 100-TAO swap slippage bps, neuron UID utilization, and Taostats links.',
    inputSchema: {
      type: 'object',
      properties: {
        netuid: {
          type: 'integer',
          description: 'Optional exact subnet NetUID (e.g., 64 for Chutes, 4 for Targon, 51 for lium.io).'
        },
        category: {
          type: 'string',
          description: 'Optional category substring filter (e.g., "Inference", "Compute", "Agents", "Training").'
        },
        status: {
          type: 'string',
          enum: ['all', 'healthy', 'watch', 'redline'],
          description: 'Filter subnets by health status.'
        },
        sortBy: {
          type: 'string',
          enum: ['emission', 'liquidity', 'score', 'volume', 'slippage'],
          description: 'Sort order for returned subnets (default: emission).'
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 150,
          description: 'Maximum subnets to return (default: 15).'
        }
      }
    }
  },
  {
    name: 'compare_tao_vs_centralized_llm',
    description:
      'Compare live Bittensor decentralized LLM inference pricing (SN64 Chutes in USD & TAO/1M tokens, including confidential TEE models) against centralized frontier APIs (Anthropic, OpenAI, Google, DeepSeek) with an 80/20 hybrid routing TCO calculator.',
    inputSchema: {
      type: 'object',
      properties: {
        monthlyTokensM: {
          type: 'number',
          description: 'Monthly token volume in millions (default: 500).'
        },
        inputShare: {
          type: 'number',
          description: 'Prompt/input token fraction between 0.05 and 0.95 (default: 0.70).'
        },
        bittensorShare: {
          type: 'number',
          description: 'Traffic share routed to Bittensor decentralized subnets between 0 and 1 (default: 0.80).'
        },
        selectedBittensorId: {
          type: 'string',
          description: 'Optional exact Bittensor model ID (e.g., "Qwen/Qwen3.8-27B-TEE").'
        },
        selectedCentralizedId: {
          type: 'string',
          description: 'Optional exact centralized model ID (e.g., "anthropic/claude-sonnet-4.6").'
        }
      }
    }
  },
  {
    name: 'audit_subnet_concentration',
    description:
      'Audit Bittensor Finney network-wide emission HHI, Gini coefficients, multi-subnet owner coldkey clusters, and thin alpha-pool liquidity / burn / slippage redlines.',
    inputSchema: {
      type: 'object',
      properties: {
        onlyCritical: {
          type: 'boolean',
          description: 'If true, include only critical redline subnets in flaggedSubnets.'
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 100,
          description: 'Maximum flagged subnets to return (default: 20).'
        }
      }
    }
  }
];

async function loadSnapshot(snapshotPath = DEFAULT_SNAPSHOT_PATH) {
  try {
    const raw = await fs.readFile(snapshotPath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return collectSnapshot();
  }
}

export function executeMcpTool(name, args = {}, snapshot) {
  if (name === 'get_bittensor_subnet_snapshot') {
    let list = [...(snapshot.subnets || [])];
    if (args.netuid !== undefined && args.netuid !== null) {
      list = list.filter((s) => s.netuid === Number(args.netuid));
    }
    if (args.category) {
      const q = String(args.category).toLowerCase();
      list = list.filter((s) => s.category.toLowerCase().includes(q));
    }
    if (args.status && args.status !== 'all') {
      list = list.filter((s) => s.status === args.status);
    }

    const sortBy = args.sortBy || 'emission';
    list.sort((a, b) => {
      if (sortBy === 'liquidity') return b.taoIn - a.taoIn;
      if (sortBy === 'score') return b.economicsScore - a.economicsScore;
      if (sortBy === 'volume') return b.subnetVolumeTao - a.subnetVolumeTao;
      if (sortBy === 'slippage') return b.slippage100TaoBps - a.slippage100TaoBps;
      return b.dailyTaoEmission - a.dailyTaoEmission;
    });

    const limit = Math.min(150, Math.max(1, Number(args.limit || 15)));
    return {
      generatedAt: snapshot.generatedAt,
      finneyBlock: snapshot.network?.finneyBlock,
      taoUsd: snapshot.market?.taoUsd,
      matchedCount: list.length,
      subnets: list.slice(0, limit)
    };
  }

  if (name === 'compare_tao_vs_centralized_llm') {
    return compareInferenceCosts(snapshot.inferenceCatalog, {
      monthlyTokensM: args.monthlyTokensM,
      inputShare: args.inputShare,
      bittensorShare: args.bittensorShare,
      selectedBittensorId: args.selectedBittensorId,
      selectedCentralizedId: args.selectedCentralizedId
    });
  }

  if (name === 'audit_subnet_concentration') {
    const full = snapshot.concentration || auditSubnetConcentration(snapshot.subnets || []);
    const limit = Math.min(100, Math.max(1, Number(args.limit || 20)));
    const filteredFlags = (full.flaggedSubnets || []).filter((f) =>
      args.onlyCritical ? f.status === 'redline' : true
    );
    return {
      generatedAt: snapshot.generatedAt,
      finneyBlock: snapshot.network?.finneyBlock,
      activeSubnetCount: full.activeSubnetCount,
      hhi: full.hhi,
      concentrationRegime: full.concentrationRegime,
      emissionGini: full.emissionGini,
      liquidityGini: full.liquidityGini,
      top1EmissionSharePct: full.top1EmissionSharePct,
      top3EmissionSharePct: full.top3EmissionSharePct,
      top5EmissionSharePct: full.top5EmissionSharePct,
      top10EmissionSharePct: full.top10EmissionSharePct,
      top5LiquiditySharePct: full.top5LiquiditySharePct,
      criticalRedlineSubnets: full.criticalRedlineSubnets,
      watchSubnets: full.watchSubnets,
      redlineCounts: full.redlineCounts,
      operatorClusters: full.operatorClusters,
      flaggedSubnets: filteredFlags.slice(0, limit)
    };
  }

  throw new Error(`Unknown MCP tool: ${name}`);
}

export function handleSingleJsonRpc(rpcReq, snapshot) {
  if (!rpcReq || rpcReq.jsonrpc !== '2.0' || typeof rpcReq.method !== 'string') {
    return {
      jsonrpc: '2.0',
      id: rpcReq?.id ?? null,
      error: { code: -32600, message: 'Invalid JSON-RPC 2.0 request' }
    };
  }

  // Notifications have no id
  if (rpcReq.id === undefined) {
    return null;
  }

  const { id, method, params = {} } = rpcReq;

  if (method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: params.protocolVersion || '2025-03-26',
        capabilities: {
          tools: { listChanged: false }
        },
        serverInfo: {
          name: 'bittensor-subnet-cost-observatory',
          version: '1.0.0'
        }
      }
    };
  }

  if (method === 'ping') {
    return { jsonrpc: '2.0', id, result: {} };
  }

  if (method === 'tools/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: { tools: MCP_TOOLS }
    };
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    if (!toolName || !MCP_TOOLS.some((t) => t.name === toolName)) {
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32602, message: `Unknown tool: ${toolName || '(empty)'}` }
      };
    }
    try {
      const structured = executeMcpTool(toolName, params.arguments || {}, snapshot);
      return {
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify(structured, null, 2) }],
          structuredContent: structured,
          isError: false
        }
      };
    } catch (err) {
      return {
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: `Tool execution error: ${err.message}` }],
          isError: true
        }
      };
    }
  }

  return {
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: `Method not found: ${method}` }
  };
}

export function createObservatoryServer(options = {}) {
  const snapshotPath = options.snapshotPath || DEFAULT_SNAPSHOT_PATH;
  const docsDir = options.docsDir || DOCS_DIR;
  let cachedSnapshot = options.snapshot || null;

  return http.createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Mcp-Session-Id');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');

    if (req.method === 'GET' && reqUrl.pathname === '/health') {
      if (!cachedSnapshot) cachedSnapshot = await loadSnapshot(snapshotPath);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(
        JSON.stringify({
          ok: true,
          service: 'bittensor-subnet-cost-observatory',
          finneyBlock: cachedSnapshot.network?.finneyBlock,
          activeSubnets: cachedSnapshot.network?.activeSubnets,
          generatedAt: cachedSnapshot.generatedAt
        })
      );
      return;
    }

    if (req.method === 'POST' && reqUrl.pathname === '/mcp') {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      let body;
      try {
        body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(
          JSON.stringify({
            jsonrpc: '2.0',
            id: null,
            error: { code: -32700, message: 'Parse error' }
          })
        );
        return;
      }

      if (!cachedSnapshot) cachedSnapshot = await loadSnapshot(snapshotPath);

      if (Array.isArray(body)) {
        const responses = body.map((item) => handleSingleJsonRpc(item, cachedSnapshot)).filter(Boolean);
        if (responses.length === 0) {
          res.writeHead(202);
          res.end();
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(responses));
        return;
      }

      const reply = handleSingleJsonRpc(body, cachedSnapshot);
      if (reply === null) {
        res.writeHead(202);
        res.end();
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(reply));
      return;
    }

    if (req.method === 'GET') {
      const relPath = reqUrl.pathname === '/' ? '/index.html' : reqUrl.pathname;
      const safePath = path.normalize(path.join(docsDir, relPath));
      if (!safePath.startsWith(docsDir)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      try {
        const buf = await fs.readFile(safePath);
        const ext = path.extname(safePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        res.end(buf);
      } catch {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
      }
      return;
    }

    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
  });
}

async function main() {
  const port = Number(process.env.MCP_PORT || 8788);
  const host = process.env.MCP_HOST || '127.0.0.1';
  const server = createObservatoryServer();
  server.listen(port, host, () => {
    console.log(`[mcp] Bittensor Observatory + Streamable HTTP MCP listening on http://${host}:${port}`);
    console.log(`[mcp] Web UI:   http://${host}:${port}/`);
    console.log(`[mcp] MCP RPC:  POST http://${host}:${port}/mcp`);
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error('[mcp] FATAL:', err);
    process.exit(1);
  });
}

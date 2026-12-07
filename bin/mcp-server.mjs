#!/usr/bin/env node
/**
 * Zero-dependency MCP (Model Context Protocol) stdio server for bittensor-subnet-cost-observatory.
 * Implements strict JSON-RPC 2.0 over stdin/stdout with a hard 2MB frame limit.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleSingleJsonRpc } from '../src/mcp-server.mjs';
import { collectSnapshot } from '../scripts/collect.mjs';

export const MAX_FRAME_BYTES = 2 * 1024 * 1024; // Hard 2MB frame ceiling
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_SNAPSHOT_PATH = path.resolve(__dirname, '..', 'docs', 'data', 'snapshot.json');

let cachedSnapshot = null;

async function getSnapshot() {
  if (cachedSnapshot) return cachedSnapshot;
  try {
    const raw = await fs.readFile(DEFAULT_SNAPSHOT_PATH, 'utf8');
    cachedSnapshot = JSON.parse(raw);
  } catch {
    cachedSnapshot = await collectSnapshot();
  }
  return cachedSnapshot;
}

function writeResponse(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

function makeError(id, code, message, data = undefined) {
  const err = { code, message };
  if (data !== undefined) err.data = data;
  return { jsonrpc: '2.0', id: id ?? null, error: err };
}

async function processFrame(rawStr) {
  const trimmed = rawStr.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    writeResponse(makeError(null, -32700, 'Parse error'));
    return;
  }
  try {
    const snapshot = await getSnapshot();
    const resp = handleSingleJsonRpc(parsed, snapshot);
    if (resp) writeResponse(resp);
  } catch (err) {
    writeResponse(makeError(parsed?.id ?? null, -32603, err?.message || 'Internal error'));
  }
}

let buffer = Buffer.alloc(0);
let processing = Promise.resolve();

process.stdin.on('data', (chunk) => {
  buffer = Buffer.concat([buffer, chunk]);

  if (buffer.length > MAX_FRAME_BYTES) {
    buffer = Buffer.alloc(0);
    writeResponse(makeError(null, -32600, `Frame exceeds maximum allowed size (${MAX_FRAME_BYTES} bytes)`));
    return;
  }

  while (buffer.length > 0) {
    const headerEnd = buffer.indexOf('\r\n\r\n');
    const preview = buffer.slice(0, Math.min(32, buffer.length)).toString('utf8');
    if (preview.toLowerCase().startsWith('content-length:')) {
      if (headerEnd === -1) break;
      const headerText = buffer.slice(0, headerEnd).toString('utf8');
      const match = /content-length:\s*(\d+)/i.exec(headerText);
      if (!match) {
        buffer = Buffer.alloc(0);
        writeResponse(makeError(null, -32600, 'Malformed Content-Length header'));
        return;
      }
      const len = Number(match[1]);
      if (len > MAX_FRAME_BYTES) {
        buffer = Buffer.alloc(0);
        writeResponse(makeError(null, -32600, `Frame exceeds maximum allowed size (${MAX_FRAME_BYTES} bytes)`));
        return;
      }
      const totalNeeded = headerEnd + 4 + len;
      if (buffer.length < totalNeeded) break;
      const bodyStr = buffer.slice(headerEnd + 4, totalNeeded).toString('utf8');
      buffer = buffer.slice(totalNeeded);
      processing = processing.then(() => processFrame(bodyStr));
      continue;
    }

    const nlIndex = buffer.indexOf('\n');
    if (nlIndex === -1) break;
    const lineStr = buffer.slice(0, nlIndex).toString('utf8');
    buffer = buffer.slice(nlIndex + 1);
    processing = processing.then(() => processFrame(lineStr));
  }
});

process.stdin.on('end', () => {
  processing.finally(() => process.exit(0));
});

#!/usr/bin/env node
/**
 * Zero-dependency deterministic .mcpb (ZIP) bundler for bittensor-subnet-cost-observatory.
 * Produces dist/bittensor-subnet-cost-observatory-mcp.mcpb and prints its SHA-256.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'dist');
const OUT_FILE = path.join(OUT_DIR, 'bittensor-subnet-cost-observatory-mcp.mcpb');

const INCLUDE_PATHS = [
  'manifest.json',
  'package.json',
  'bin/mcp-server.mjs',
  'src/mcp-server.mjs',
  'src/lib',
  'scripts/collect.mjs',
  'docs/data/snapshot.json'
];

const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[i] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function collectFiles(relPaths) {
  const out = [];
  for (const rel of relPaths) {
    const abs = path.join(ROOT, rel);
    const st = fs.statSync(abs);
    if (st.isDirectory()) {
      for (const entry of fs.readdirSync(abs).sort()) {
        out.push(...collectFiles([path.posix.join(rel.replace(/\\/g, '/'), entry)]));
      }
    } else {
      out.push(rel.replace(/\\/g, '/'));
    }
  }
  return out;
}

function buildZip(entries) {
  const locals = [];
  const centrals = [];
  let offset = 0;

  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const crc = crc32(data);
    const size = data.length;

    const local = Buffer.alloc(30 + nameBuf.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(0, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0x5421, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(size, 18);
    local.writeUInt32LE(size, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    nameBuf.copy(local, 30);
    locals.push(local, data);

    const central = Buffer.alloc(46 + nameBuf.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(0, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0x5421, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(size, 20);
    central.writeUInt32LE(size, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    nameBuf.copy(central, 46);
    centrals.push(central);

    offset += local.length + data.length;
  }

  const centralBuf = Buffer.concat(centrals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...locals, centralBuf, eocd]);
}

const files = collectFiles(INCLUDE_PATHS);
const entries = files.map((name) => ({ name, data: fs.readFileSync(path.join(ROOT, name)) }));
const zipBuf = buildZip(entries);

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, zipBuf);
const sha256 = crypto.createHash('sha256').update(zipBuf).digest('hex');

if (process.argv.includes('--update-server-json')) {
  const serverJsonPath = path.join(ROOT, 'server.json');
  const serverJson = JSON.parse(fs.readFileSync(serverJsonPath, 'utf8'));
  if (serverJson.packages?.[0]) serverJson.packages[0].fileSha256 = sha256;
  fs.writeFileSync(serverJsonPath, JSON.stringify(serverJson, null, 2) + '\n');
}

console.log(JSON.stringify({ file: OUT_FILE, bytes: zipBuf.length, files: files.length, sha256 }));

import { fetchJson } from './http-client.mjs';

const RAO_PER_TAO = 1_000_000_000;
const I96F32_DIVISOR = 4294967296; // 2^32

/**
 * Zero-dependency Substrate SCALE binary reader tailored to Opentensor Subtensor runtime structs:
 * - pallets/subtensor/src/rpc_info/dynamic_info.rs (`DynamicInfo`)
 * - pallets/subtensor/src/rpc_info/subnet_info.rs (`SubnetInfov2`)
 * - swap runtime API (`SimSwapResult`)
 */
export class ScaleReader {
  constructor(bytes) {
    this.u8 = bytes instanceof Uint8Array ? bytes : Uint8Array.from(bytes);
    this.pos = 0;
  }

  get remaining() {
    return this.u8.length - this.pos;
  }

  readByte() {
    if (this.pos >= this.u8.length) {
      throw new RangeError(`SCALE EOF at byte ${this.pos} of ${this.u8.length}`);
    }
    return this.u8[this.pos++];
  }

  readBytes(len) {
    if (this.pos + len > this.u8.length) {
      throw new RangeError(`SCALE EOF reading ${len} bytes at ${this.pos} of ${this.u8.length}`);
    }
    const slice = this.u8.subarray(this.pos, this.pos + len);
    this.pos += len;
    return slice;
  }

  readU16() {
    const b0 = this.readByte();
    const b1 = this.readByte();
    return b0 | (b1 << 8);
  }

  readU64Big() {
    const b = this.readBytes(8);
    let v = 0n;
    for (let i = 7; i >= 0; i--) {
      v = (v << 8n) | BigInt(b[i]);
    }
    return v;
  }

  readI128Big() {
    const b = this.readBytes(16);
    let v = 0n;
    for (let i = 15; i >= 0; i--) {
      v = (v << 8n) | BigInt(b[i]);
    }
    if (b[15] & 0x80) {
      v -= 1n << 128n;
    }
    return v;
  }

  readCompactBig() {
    const b0 = this.readByte();
    const mode = b0 & 0x03;
    if (mode === 0) return BigInt(b0 >>> 2);
    if (mode === 1) {
      const b1 = this.readByte();
      return BigInt((b0 | (b1 << 8)) >>> 2);
    }
    if (mode === 2) {
      const b1 = this.readByte();
      const b2 = this.readByte();
      const b3 = this.readByte();
      const val = (b0 >>> 2) | (b1 << 6) | (b2 << 14) | (b3 << 22);
      return BigInt(val >>> 0);
    }
    const byteLen = (b0 >>> 2) + 4;
    const bytes = this.readBytes(byteLen);
    let v = 0n;
    for (let i = byteLen - 1; i >= 0; i--) {
      v = (v << 8n) | BigInt(bytes[i]);
    }
    return v;
  }

  readCompactNum() {
    return Number(this.readCompactBig());
  }

  readString() {
    const len = this.readCompactNum();
    return Buffer.from(this.readBytes(len)).toString('utf8');
  }

  readCompactByteVecUtf8() {
    const len = this.readCompactNum();
    const raw = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      raw[i] = this.readCompactNum();
    }
    return Buffer.from(raw).toString('utf8');
  }

  /**
   * Reads a 32-byte AccountId and returns a non-sensitive 8-hex public cluster tag
   * plus full 32-byte key hash strictly for in-memory operator cluster grouping.
   */
  readAccountTag() {
    const raw = Buffer.from(this.readBytes(32)).toString('hex');
    return {
      rawKeyId: raw,
      clusterTag: `ck-${raw.slice(0, 8)}`
    };
  }

  readOption(decodeItem) {
    const flag = this.readByte();
    if (flag === 0) return null;
    if (flag === 1) return decodeItem();
    throw new Error(`Invalid SCALE Option tag ${flag} at byte ${this.pos - 1}`);
  }

  readVec(decodeItem) {
    const count = this.readCompactNum();
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push(decodeItem());
    }
    return out;
  }
}

function normalizeUrl(raw) {
  const s = (raw || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(s)) return `https://${s}`;
  return '';
}

export function decodeSubnetIdentityV3(reader) {
  const subnetName = reader.readString().trim();
  const githubRepo = normalizeUrl(reader.readString());
  const _subnetContact = reader.readString(); // intentionally omitted from public snapshot (PII hygiene)
  void _subnetContact;
  const subnetUrl = normalizeUrl(reader.readString());
  const discord = normalizeUrl(reader.readString());
  const description = reader.readString().trim();
  const logoUrl = normalizeUrl(reader.readString());
  const additional = reader.readString().trim();
  return {
    subnetName,
    githubRepo,
    subnetUrl,
    discord,
    description,
    logoUrl,
    additional
  };
}

export function decodeDynamicInfoItem(reader) {
  const netuid = reader.readCompactNum();
  const ownerHotkey = reader.readAccountTag();
  const ownerColdkey = reader.readAccountTag();
  const subnetName = reader.readCompactByteVecUtf8().trim();
  const tokenSymbol = reader.readCompactByteVecUtf8().trim();
  const tempo = reader.readCompactNum();
  const lastStep = reader.readCompactNum();
  const blocksSinceLastStep = reader.readCompactNum();
  const emission = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const alphaIn = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const alphaOut = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const taoIn = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const alphaOutEmission = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const alphaInEmission = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const taoInEmission = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const pendingAlphaEmission = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const pendingRootEmission = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const subnetVolume = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const networkRegisteredAt = reader.readCompactNum();
  const subnetIdentity = reader.readOption(() => decodeSubnetIdentityV3(reader));
  const movingPrice = Number(reader.readI128Big()) / I96F32_DIVISOR;

  return {
    netuid,
    ownerHotkeyTag: ownerHotkey.clusterTag,
    ownerColdkeyRaw: ownerColdkey.rawKeyId,
    ownerClusterTag: ownerColdkey.clusterTag,
    subnetName,
    tokenSymbol,
    tempo,
    lastStep,
    blocksSinceLastStep,
    emission,
    alphaIn,
    alphaOut,
    taoIn,
    alphaOutEmission,
    alphaInEmission,
    taoInEmission,
    pendingAlphaEmission,
    pendingRootEmission,
    subnetVolumeTao: subnetVolume,
    networkRegisteredAt,
    subnetIdentity,
    movingPriceTao: movingPrice
  };
}

export function decodeAllDynamicInfo(bytes) {
  const reader = new ScaleReader(bytes);
  const items = reader.readVec(() => reader.readOption(() => decodeDynamicInfoItem(reader)));
  if (reader.remaining !== 0) {
    throw new Error(`DynamicInfo trailing bytes: ${reader.remaining}`);
  }
  return items.filter(Boolean);
}

export function decodeSubnetInfoV2Item(reader) {
  const netuid = reader.readCompactNum();
  const rho = reader.readCompactNum();
  const kappa = reader.readCompactNum();
  const difficulty = Number(reader.readCompactBig());
  const immunityPeriod = reader.readCompactNum();
  const maxAllowedValidators = reader.readCompactNum();
  const minAllowedWeights = reader.readCompactNum();
  const maxWeightsLimit = reader.readCompactNum();
  const scalingLawPower = reader.readCompactNum();
  const subnetworkN = reader.readCompactNum();
  const maxAllowedUids = reader.readCompactNum();
  const blocksSinceLastStep = reader.readCompactNum();
  const tempo = reader.readCompactNum();
  const networkModality = reader.readCompactNum();
  const networkConnect = reader.readVec(() => [reader.readU16(), reader.readU16()]);
  const emissionValue = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const burnTao = Number(reader.readCompactBig()) / RAO_PER_TAO;
  const owner = reader.readAccountTag();
  const identity = reader.readOption(() => decodeSubnetIdentityV3(reader));

  return {
    netuid,
    rho,
    kappa,
    difficulty,
    immunityPeriod,
    maxAllowedValidators,
    minAllowedWeights,
    maxWeightsLimit,
    scalingLawPower,
    subnetworkN,
    maxAllowedUids,
    blocksSinceLastStep,
    tempo,
    networkModality,
    networkConnectCount: networkConnect.length,
    emissionValue,
    burnTao,
    ownerClusterTag: owner.clusterTag,
    identity
  };
}

export function decodeAllSubnetsInfoV2(bytes) {
  const reader = new ScaleReader(bytes);
  const items = reader.readVec(() => reader.readOption(() => decodeSubnetInfoV2Item(reader)));
  if (reader.remaining !== 0) {
    throw new Error(`SubnetInfov2 trailing bytes: ${reader.remaining}`);
  }
  return items.filter(Boolean);
}

/**
 * Decodes `swap_simSwapTaoForAlpha` 48-byte result:
 * [tao_amount_u64, alpha_amount_u64, tao_fee_u64, alpha_fee_u64, current_price_i96f32]
 */
export function decodeSimSwapTaoForAlpha(bytes) {
  const reader = new ScaleReader(bytes);
  const netTaoSwapped = Number(reader.readU64Big()) / RAO_PER_TAO;
  const alphaReceived = Number(reader.readU64Big()) / RAO_PER_TAO;
  const taoFee = Number(reader.readU64Big()) / RAO_PER_TAO;
  const alphaFee = Number(reader.readU64Big()) / RAO_PER_TAO;
  return {
    netTaoSwapped,
    alphaReceived,
    taoFee,
    alphaFee
  };
}

export async function subtensorRpc(rpcUrl, method, params = []) {
  const payload = await fetchJson(rpcUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method,
      params
    }),
    timeoutMs: 18000
  });
  if (payload.error) {
    throw new Error(`Subtensor RPC ${method} error: ${payload.error.message || JSON.stringify(payload.error)}`);
  }
  return payload.result;
}

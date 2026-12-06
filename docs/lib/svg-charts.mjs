/**
 * Pure deterministic SVG chart builders for Bittensor Subnet Cost Observatory.
 * Engineered with generous margins and bounding-box collision avoidance so zero labels clip or overlap.
 */

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const STATUS_COLOR = {
  healthy: '#10b981',
  watch: '#f59e0b',
  redline: '#f43f5e'
};

/**
 * Chart 1: dTAO Pool Reserve (Log10 TAO) vs Daily Emission Share (%) Bubble Quadrant
 */
export function renderQuadrantSvg(subnets) {
  const width = 920;
  const height = 430;
  const padL = 78;
  const padR = 42;
  const padT = 44;
  const padB = 56;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const active = (subnets || []).filter((s) => s.netuid > 0 && s.taoIn > 0);
  const minLogX = 2.0; // 100 TAO
  const maxLogX = 5.45; // ~280k TAO
  const maxY = Math.max(6, Math.ceil(Math.max(...active.map((s) => s.emissionSharePct || 0), 5) * 1.15));

  const mapX = (taoIn) => {
    const lg = Math.min(maxLogX, Math.max(minLogX, Math.log10(Math.max(100, taoIn))));
    return padL + ((lg - minLogX) / (maxLogX - minLogX)) * plotW;
  };
  const mapY = (sharePct) => {
    const clamped = Math.min(maxY, Math.max(0, sharePct));
    return padT + plotH - (clamped / maxY) * plotH;
  };

  const xSplit = mapX(2500);
  const ySplit = mapY(1.8);

  const gridLines = [];
  for (const tickTao of [100, 500, 1000, 5000, 10000, 50000, 100000, 200000]) {
    const x = mapX(tickTao);
    const label = tickTao >= 1000 ? `${tickTao / 1000}k τ` : `${tickTao} τ`;
    gridLines.push(
      `<line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${padT + plotH}" stroke="#1e293b" stroke-dasharray="3,3"/>`,
      `<text x="${x.toFixed(1)}" y="${padT + plotH + 20}" fill="#94a3b8" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" text-anchor="middle">${label}</text>`
    );
  }

  const ySteps = 5;
  for (let i = 0; i <= ySteps; i++) {
    const val = (maxY / ySteps) * i;
    const y = mapY(val);
    gridLines.push(
      `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${padL + plotW}" y2="${y.toFixed(1)}" stroke="#1e293b" stroke-dasharray="3,3"/>`,
      `<text x="${padL - 10}" y="${(y + 4).toFixed(1)}" fill="#94a3b8" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" text-anchor="end">${val.toFixed(1)}%</text>`
    );
  }

  // Sort smaller bubbles on top of larger so nothing is buried
  const plotted = [...active]
    .sort((a, b) => b.subnetVolumeTao - a.subnetVolumeTao)
    .map((s) => {
      const cx = mapX(s.taoIn);
      const cy = mapY(s.emissionSharePct);
      const r = Math.min(18, Math.max(4.5, Math.log10(Math.max(10, s.subnetVolumeTao || 10)) * 2.5));
      const color = STATUS_COLOR[s.status] || '#38bdf8';
      return { s, cx, cy, r, color };
    });

  const circles = plotted.map(({ s, cx, cy, r, color }) =>
    `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${color}" fill-opacity="0.28" stroke="${color}" stroke-width="1.6"><title>SN${s.netuid} ${esc(s.name)} | Reserve: ${Math.round(s.taoIn).toLocaleString()} TAO | Emission: ${s.emissionSharePct.toFixed(2)}% | 100τ Slippage: ${(s.slippage100TaoBps / 100).toFixed(2)}%</title></circle>`
  );

  // Select notable subnets to label with non-overlapping bounding box placement
  const labelCandidates = [...plotted]
    .sort((a, b) => (b.s.emissionSharePct * 2.2 + Math.log10(b.s.taoIn + 1)) - (a.s.emissionSharePct * 2.2 + Math.log10(a.s.taoIn + 1)))
    .slice(0, 13);

  const placedBoxes = [];
  const labelNodes = [];
  const candidateOffsets = [
    { dx: 10, dy: -8, anchor: 'start' },
    { dx: -10, dy: -8, anchor: 'end' },
    { dx: 10, dy: 14, anchor: 'start' },
    { dx: -10, dy: 14, anchor: 'end' },
    { dx: 0, dy: -14, anchor: 'middle' },
    { dx: 14, dy: -20, anchor: 'start' },
    { dx: -14, dy: -20, anchor: 'end' },
    { dx: 14, dy: 22, anchor: 'start' }
  ];

  for (const item of labelCandidates) {
    const tag = `SN${item.s.netuid} ${item.s.name.slice(0, 12)}`;
    const textW = tag.length * 6.4 + 8;
    const textH = 15;

    let chosen = null;
    for (const off of candidateOffsets) {
      let lx = item.cx + off.dx;
      const ly = item.cy + off.dy;
      let boxX = off.anchor === 'end' ? lx - textW : off.anchor === 'middle' ? lx - textW / 2 : lx;
      const boxY = ly - 11;

      if (boxX < padL + 4 || boxX + textW > width - padR - 4) continue;
      if (boxY < padT + 4 || boxY + textH > padT + plotH - 4) continue;

      const collides = placedBoxes.some(
        (b) => !(boxX + textW < b.x || boxX > b.x + b.w || boxY + textH < b.y || boxY > b.y + b.h)
      );
      if (!collides) {
        chosen = { lx, ly, anchor: off.anchor, box: { x: boxX - 4, y: boxY - 4, w: textW + 8, h: textH + 8 } };
        break;
      }
    }

    if (chosen) {
      placedBoxes.push(chosen.box);
      labelNodes.push(
        `<line x1="${item.cx.toFixed(1)}" y1="${item.cy.toFixed(1)}" x2="${chosen.lx.toFixed(1)}" y2="${(chosen.ly - 3).toFixed(1)}" stroke="#475569" stroke-width="0.9"/>`,
        `<text x="${chosen.lx.toFixed(1)}" y="${chosen.ly.toFixed(1)}" fill="#e2e8f0" font-size="10.5" font-weight="600" font-family="Inter, system-ui, sans-serif" text-anchor="${chosen.anchor}">${esc(tag)}</text>`
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Bittensor dTAO Liquidity vs Emission Quadrant">
  <rect width="${width}" height="${height}" rx="12" fill="#0b1120"/>
  <!-- Quadrant Zones -->
  <rect x="${padL}" y="${padT}" width="${(xSplit - padL).toFixed(1)}" height="${(ySplit - padT).toFixed(1)}" fill="#f43f5e" fill-opacity="0.06"/>
  <rect x="${xSplit.toFixed(1)}" y="${padT}" width="${(padL + plotW - xSplit).toFixed(1)}" height="${(ySplit - padT).toFixed(1)}" fill="#10b981" fill-opacity="0.06"/>
  <line x1="${xSplit.toFixed(1)}" y1="${padT}" x2="${xSplit.toFixed(1)}" y2="${padT + plotH}" stroke="#334155" stroke-dasharray="5,4"/>
  <line x1="${padL}" y1="${ySplit.toFixed(1)}" x2="${padL + plotW}" y2="${ySplit.toFixed(1)}" stroke="#334155" stroke-dasharray="5,4"/>
  <text x="${padL + 10}" y="${padT + 18}" fill="#fb7185" font-size="10" font-weight="700" letter-spacing="0.06em" font-family="Inter, system-ui, sans-serif">THIN-POOL EXIT SLIPPAGE ZONE (&lt;2.5k τ)</text>
  <text x="${padL + plotW - 10}" y="${padT + 18}" fill="#34d399" font-size="10" font-weight="700" letter-spacing="0.06em" font-family="Inter, system-ui, sans-serif" text-anchor="end">DEEP LIQUIDITY ANCHOR ZONE (&gt;2.5k τ)</text>
  ${gridLines.join('\n  ')}
  <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="none" stroke="#334155" stroke-width="1"/>
  ${circles.join('\n  ')}
  ${labelNodes.join('\n  ')}
  <!-- Axis Titles -->
  <text x="${padL + plotW / 2}" y="${height - 12}" fill="#cbd5e1" font-size="11.5" font-weight="600" font-family="Inter, system-ui, sans-serif" text-anchor="middle">On-Chain dTAO Pool Reserve (Log10 TAO Locked in Subtensor AMM)</text>
  <text x="18" y="${padT + plotH / 2}" fill="#cbd5e1" font-size="11.5" font-weight="600" font-family="Inter, system-ui, sans-serif" text-anchor="middle" transform="rotate(-90 18 ${padT + plotH / 2})">Daily TAO Emission Share (%)</text>
</svg>`;
}

/**
 * Chart 2: Bittensor Decentralized Inference vs Centralized Frontier API Cost Comparator
 * Generous left margin (265px) and right margin (135px) prevent any label-to-bar contact.
 */
export function renderCostComparatorSvg(comparison) {
  const width = 920;
  const btAll = comparison?.bittensorModels || [];
  const ceAll = comparison?.centralizedModels || [];
  const selBt = comparison?.selectedPair?.bittensor;
  const selCe = comparison?.selectedPair?.centralized;

  const btRows = [...btAll.slice(0, 5)];
  if (selBt && !btRows.some((m) => m.id === selBt.id)) {
    btRows[btRows.length - 1] = selBt;
  }

  // Show representative centralized spectrum including the selected fallback model
  const ceSortedDesc = [...ceAll].sort((a, b) => b.blendedUsdPer1M - a.blendedUsdPer1M);
  const ceRows = ceSortedDesc.slice(0, 5).reverse();
  if (selCe && !ceRows.some((m) => m.id === selCe.id)) {
    ceRows[ceRows.length - 1] = selCe;
  }
  const summary = comparison?.routingSummary || {};
  const params = comparison?.parameters || { monthlyTokensM: 500, bittensorShare: 0.8 };

  const hybridBlendedPer1M = params.monthlyTokensM > 0
    ? summary.hybridMonthlyUsd / params.monthlyTokensM
    : 0;

  const rows = [
    ...btRows.map((m) => ({
      title: m.label.replace(/^SN64 · /, '').slice(0, 26),
      subtitle: `SN64 Chutes${m.confidentialCompute ? ' · TEE' : ''}`,
      blended: m.blendedUsdPer1M,
      monthly: m.monthlyPureUsd,
      color: '#10b981'
    })),
    {
      title: `80/20 Hybrid Router (${Math.round(params.bittensorShare * 100)}/${Math.round((1 - params.bittensorShare) * 100)})`,
      subtitle: `Save ${summary.savingsPct}% ($${Math.round(summary.annualSavingsUsd || 0).toLocaleString()}/yr)`,
      blended: Number(hybridBlendedPer1M.toFixed(3)),
      monthly: summary.hybridMonthlyUsd || 0,
      color: '#38bdf8',
      highlight: true
    },
    ...ceRows.map((m) => ({
      title: (m.id || m.label).replace(/^[^/]+\//, '').slice(0, 26),
      subtitle: m.provider,
      blended: m.blendedUsdPer1M,
      monthly: m.monthlyPureUsd,
      color: '#64748b'
    }))
  ];

  const rowH = 34;
  const padT = 42;
  const padB = 42;
  const padL = 268;
  const padR = 148;
  const height = padT + rows.length * rowH + padB;
  const plotW = width - padL - padR;

  const maxBlended = Math.max(1, ...rows.map((r) => r.blended)) * 1.08;
  const mapW = (val) => Math.max(3, (val / maxBlended) * plotW);

  const ticks = 4;
  const grid = [];
  for (let i = 0; i <= ticks; i++) {
    const val = (maxBlended / ticks) * i;
    const x = padL + (val / maxBlended) * plotW;
    grid.push(
      `<line x1="${x.toFixed(1)}" y1="${padT - 6}" x2="${x.toFixed(1)}" y2="${padT + rows.length * rowH}" stroke="#1e293b" stroke-dasharray="3,3"/>`,
      `<text x="${x.toFixed(1)}" y="${height - 14}" fill="#94a3b8" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" text-anchor="middle">$${val.toFixed(2)}/1M</text>`
    );
  }

  const barElements = rows.map((r, idx) => {
    const y = padT + idx * rowH;
    const bw = mapW(r.blended);
    const barY = y + 6;
    const barH = 20;
    const rowBg = r.highlight
      ? `<rect x="12" y="${y + 1}" width="${width - 24}" height="${rowH - 2}" rx="6" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-opacity="0.35"/>`
      : '';
    return `${rowBg}
  <text x="${padL - 14}" y="${y + 15}" fill="${r.highlight ? '#38bdf8' : '#f1f5f9'}" font-size="11.5" font-weight="600" font-family="Inter, system-ui, sans-serif" text-anchor="end">${esc(r.title)}</text>
  <text x="${padL - 14}" y="${y + 27}" fill="#94a3b8" font-size="9.5" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" text-anchor="end">${esc(r.subtitle)}</text>
  <rect x="${padL}" y="${barY}" width="${bw.toFixed(1)}" height="${barH}" rx="4" fill="${r.color}" fill-opacity="${r.highlight ? '0.95' : '0.82'}"/>
  <text x="${(padL + bw + 8).toFixed(1)}" y="${y + 20}" fill="#e2e8f0" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">$${r.blended.toFixed(2)}/1M · $${Math.round(r.monthly).toLocaleString()}/mo</text>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Bittensor Decentralized vs Centralized LLM Cost Comparison">
  <rect width="${width}" height="${height}" rx="12" fill="#0b1120"/>
  <text x="${padL}" y="24" fill="#cbd5e1" font-size="12" font-weight="700" font-family="Inter, system-ui, sans-serif">Blended $/1M Tokens &amp; Monthly Spend @ ${params.monthlyTokensM.toLocaleString()}M tok/mo (${Math.round((params.inputShare || 0.7) * 100)}/${Math.round((1 - (params.inputShare || 0.7)) * 100)} Prompt/Completion)</text>
  ${grid.join('\n  ')}
  <line x1="${padL}" y1="${padT - 6}" x2="${padL}" y2="${padT + rows.length * rowH}" stroke="#475569" stroke-width="1.2"/>
  ${barElements.join('\n  ')}
</svg>`;
}

/**
 * Chart 3: Top-12 Subnet Emission Share & Slippage Redline Waterfall
 * Left axis padding (245px) guarantees zero overlap with the 0% axis line.
 */
export function renderConcentrationSvg(subnets) {
  const width = 920;
  const top12 = [...(subnets || [])]
    .filter((s) => s.netuid > 0)
    .sort((a, b) => b.emissionSharePct - a.emissionSharePct)
    .slice(0, 12);

  const rowH = 31;
  const padT = 40;
  const padB = 38;
  const padL = 248;
  const padR = 165;
  const height = padT + top12.length * rowH + padB;
  const plotW = width - padL - padR;

  const maxShare = Math.max(5, ...top12.map((s) => s.emissionSharePct || 0)) * 1.1;

  const grid = [];
  for (let i = 0; i <= 5; i++) {
    const val = (maxShare / 5) * i;
    const x = padL + (val / maxShare) * plotW;
    grid.push(
      `<line x1="${x.toFixed(1)}" y1="${padT - 6}" x2="${x.toFixed(1)}" y2="${padT + top12.length * rowH}" stroke="#1e293b" stroke-dasharray="3,3"/>`,
      `<text x="${x.toFixed(1)}" y="${height - 12}" fill="#94a3b8" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" text-anchor="middle">${val.toFixed(1)}%</text>`
    );
  }

  const rows = top12.map((s, idx) => {
    const y = padT + idx * rowH;
    const bw = Math.max(3, (s.emissionSharePct / maxShare) * plotW);
    const color = STATUS_COLOR[s.status] || '#38bdf8';
    const covTag = s.liquidityCoverageDays >= 999 ? '999+d cov' : `${s.liquidityCoverageDays.toFixed(1)}d cov`;
    const reserveTag = s.taoIn >= 1000 ? `${(s.taoIn / 1000).toFixed(1)}k τ` : `${Math.round(s.taoIn)} τ`;
    return `
  <text x="${padL - 14}" y="${y + 14}" fill="#f1f5f9" font-size="11.5" font-weight="600" font-family="Inter, system-ui, sans-serif" text-anchor="end">SN${s.netuid} · ${esc(s.name.slice(0, 18))}</text>
  <text x="${padL - 14}" y="${y + 25}" fill="#94a3b8" font-size="9.5" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" text-anchor="end">${reserveTag} · ${covTag}</text>
  <rect x="${padL}" y="${y + 5}" width="${bw.toFixed(1)}" height="18" rx="4" fill="${color}" fill-opacity="0.86"/>
  <text x="${(padL + bw + 8).toFixed(1)}" y="${y + 18}" fill="#e2e8f0" font-size="10.5" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">${s.emissionSharePct.toFixed(2)}% · ${(s.slippage100TaoBps / 100).toFixed(2)}% slip</text>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Finney Top-12 Emission Concentration and Slippage Waterfall">
  <rect width="${width}" height="${height}" rx="12" fill="#0b1120"/>
  <text x="${padL}" y="24" fill="#cbd5e1" font-size="12" font-weight="700" font-family="Inter, system-ui, sans-serif">Top-12 Finney Subnets by Emission Share (Color = Liquidity &amp; Redline Health)</text>
  ${grid.join('\n  ')}
  <line x1="${padL}" y1="${padT - 6}" x2="${padL}" y2="${padT + top12.length * rowH}" stroke="#475569" stroke-width="1.2"/>
  ${rows.join('\n')}
</svg>`;
}

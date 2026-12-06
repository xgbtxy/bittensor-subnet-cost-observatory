import {
  compareInferenceCosts,
  generateDailyBrief
} from './lib/economics-core.mjs';
import {
  renderQuadrantSvg,
  renderCostComparatorSvg,
  renderConcentrationSvg
} from './lib/svg-charts.mjs';

const state = {
  snapshot: null,
  monthlyTokensM: 500,
  inputShare: 0.70,
  bittensorShare: 0.80,
  selectedBittensorId: '',
  selectedCentralizedId: '',
  search: '',
  category: 'all',
  status: 'all',
  sort: 'emission'
};

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove('visible'), 2400);
}

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function applyEmbedMode() {
  const params = new URLSearchParams(window.location.search);
  const embed = params.get('embed');
  if (!embed) return;
  const map = {
    quadrant: 'panel-quadrant',
    comparator: 'panel-comparator',
    cost: 'panel-comparator',
    concentration: 'panel-concentration'
  };
  const targetId = map[embed];
  if (targetId) {
    document.body.classList.add('embed-mode');
    document.getElementById(targetId)?.classList.add('embed-active');
  }
}

function renderKpis(snap) {
  const m = snap.market || {};
  const n = snap.network || {};
  const c = snap.concentration || {};

  document.getElementById('pill-block').textContent = `Finney #${Number(n.finneyBlock || 0).toLocaleString('en-US')}`;
  document.getElementById('pill-updated').textContent = `UTC ${String(snap.generatedAt || '').slice(0, 16).replace('T', ' ')}`;

  const chg = Number(m.change24hPct || 0);
  document.getElementById('kpi-tao-price').textContent = `$${Number(m.taoUsd || 0).toFixed(2)}`;
  document.getElementById('kpi-tao-sub').textContent = `${chg >= 0 ? '+' : ''}${chg.toFixed(2)}% 24h · MCap $${(Number(m.marketCapUsd || 0) / 1e9).toFixed(2)}B`;

  document.getElementById('kpi-subnets').textContent = `${n.activeSubnets || 0}`;
  document.getElementById('kpi-subnets-sub').textContent = `Lock cost ${n.subnetLockCostTao} τ ($${Number(n.subnetLockCostUsd || 0).toLocaleString('en-US')})`;

  document.getElementById('kpi-tvl').textContent = `${Math.round((n.totalSubnetTaoIn || 0) / 1000).toLocaleString('en-US')}k τ`;
  document.getElementById('kpi-tvl-sub').textContent = `$${((n.totalSubnetPoolUsd || 0) / 1e6).toFixed(1)}M bilateral AMM depth`;

  document.getElementById('kpi-hhi').textContent = `${c.hhi} / ${c.emissionGini}`;
  document.getElementById('kpi-hhi-sub').textContent = `Top-5 emission share: ${c.top5EmissionSharePct}%`;

  document.getElementById('kpi-redlines').textContent = `${c.criticalRedlineSubnets} Crit · ${c.watchSubnets} Watch`;
  document.getElementById('kpi-redlines-sub').textContent = `${n.l1SimSwapVerifiedSubnets || 0} L1 simSwap verified pools`;
}

function populateModelSelects(catalog) {
  const selBt = document.getElementById('sel-bt-model');
  const selCe = document.getElementById('sel-ce-model');

  const btList = catalog?.bittensorModels || [];
  const ceList = catalog?.centralizedModels || [];

  selBt.innerHTML = btList
    .map((m) => `<option value="${escHtml(m.id)}">${escHtml(m.label)} ($${m.inputUsdPer1M}/$${m.outputUsdPer1M})</option>`)
    .join('');

  selCe.innerHTML = ceList
    .map((m) => `<option value="${escHtml(m.id)}">${escHtml(m.provider)} · ${escHtml(m.id.split('/').pop())} ($${m.inputUsdPer1M}/$${m.outputUsdPer1M})</option>`)
    .join('');

  const defaultBt = btList.find((m) => /Qwen3\.8-27B-TEE/i.test(m.id)) || btList[0];
  const defaultCe = ceList.find((m) => /claude-sonnet|gpt-4o|gemini-2\.5-pro/i.test(m.id)) || ceList[0];

  if (defaultBt) {
    state.selectedBittensorId = defaultBt.id;
    selBt.value = defaultBt.id;
  }
  if (defaultCe) {
    state.selectedCentralizedId = defaultCe.id;
    selCe.value = defaultCe.id;
  }
}

function renderComparator() {
  const snap = state.snapshot;
  if (!snap) return;

  const comp = compareInferenceCosts(snap.inferenceCatalog, {
    monthlyTokensM: state.monthlyTokensM,
    inputShare: state.inputShare,
    bittensorShare: state.bittensorShare,
    selectedBittensorId: state.selectedBittensorId,
    selectedCentralizedId: state.selectedCentralizedId
  });

  const s = comp.routingSummary;
  const bt = comp.selectedPair.bittensor;
  const ce = comp.selectedPair.centralized;

  document.getElementById('lbl-tokens').textContent = `${state.monthlyTokensM.toLocaleString('en-US')}M`;
  document.getElementById('lbl-io').textContent = `${Math.round(state.inputShare * 100)}% in / ${Math.round((1 - state.inputShare) * 100)}% out`;
  document.getElementById('lbl-offload').textContent = `${Math.round(state.bittensorShare * 100)}% BT / ${Math.round((1 - state.bittensorShare) * 100)}% Frontier`;

  document.getElementById('tco-centralized').textContent = `$${Math.round(s.pureCentralizedMonthlyUsd).toLocaleString('en-US')}/mo`;
  document.getElementById('tco-centralized-sub').textContent = ce ? `${ce.provider} @ $${ce.blendedUsdPer1M.toFixed(2)}/1M` : '--';

  document.getElementById('tco-bittensor').textContent = `$${Math.round(s.pureBittensorMonthlyUsd).toLocaleString('en-US')}/mo`;
  document.getElementById('tco-bittensor-sub').textContent = bt ? `${bt.blendedTaoPer1M.toFixed(5)} τ/1M (${bt.confidentialCompute ? 'TEE' : 'FP8'})` : '--';

  document.getElementById('tco-hybrid').textContent = `$${Math.round(s.hybridMonthlyUsd).toLocaleString('en-US')}/mo`;
  document.getElementById('tco-hybrid-sub').textContent = `${s.hybridMonthlyTao.toFixed(2)} τ/mo eq.`;

  document.getElementById('tco-annual').textContent = `$${Math.round(s.annualSavingsUsd).toLocaleString('en-US')}/yr`;
  document.getElementById('tco-annual-sub').textContent = `${s.savingsPct}% TCO reduction`;

  document.getElementById('kpi-savings').textContent = `${s.savingsPct}%`;
  document.getElementById('kpi-savings-sub').textContent = `Save $${Math.round(s.annualSavingsUsd).toLocaleString('en-US')}/yr @ ${state.monthlyTokensM}M/mo`;

  document.getElementById('stage-comparator').innerHTML = renderCostComparatorSvg(comp);
}

function renderClustersAndAlerts(snap) {
  const c = snap.concentration || {};
  const box = document.getElementById('cluster-list');
  const clusters = (c.operatorClusters || []).slice(0, 4);
  const crits = (c.flaggedSubnets || []).filter((f) => f.status === 'redline').slice(0, 4);

  const html = [];
  for (const r of crits) {
    html.push(`<div class="cluster-item">
      <div class="cluster-head">
        <span style="color:#fb7185;">REDLINE · SN${r.netuid} ${escHtml(r.name)}</span>
        <span>${r.emissionSharePct.toFixed(2)}% emis</span>
      </div>
      <div style="color:#cbd5e1;">${escHtml(r.redlines.map((x) => x.detail).join(' · '))}</div>
    </div>`);
  }

  for (const cl of clusters) {
    html.push(`<div class="cluster-item">
      <div class="cluster-head">
        <span style="color:#38bdf8;">Operator ${escHtml(cl.clusterTag)} (${cl.subnetCount} subnets)</span>
        <span>${cl.combinedEmissionSharePct.toFixed(2)}% share</span>
      </div>
      <div style="color:#94a3b8;">Controls ${escHtml(cl.subnetNames.slice(0, 5).join(', '))}${cl.subnetNames.length > 5 ? '…' : ''} · ${Math.round(cl.combinedTaoIn).toLocaleString('en-US')} τ combined pool</div>
    </div>`);
  }

  box.innerHTML = html.join('');
}

function renderExplorerTable() {
  const snap = state.snapshot;
  if (!snap) return;

  const q = state.search.trim().toLowerCase();
  let rows = [...(snap.subnets || [])];

  if (q) {
    rows = rows.filter((s) =>
      `sn${s.netuid} ${s.netuid} ${s.name} ${s.symbol} ${s.description} ${s.ownerClusterTag}`.toLowerCase().includes(q)
    );
  }
  if (state.category !== 'all') {
    rows = rows.filter((s) => s.category === state.category);
  }
  if (state.status === 'cluster') {
    rows = rows.filter((s) => s.ownerSubnetCount >= 2);
  } else if (state.status !== 'all') {
    rows = rows.filter((s) => s.status === state.status);
  }

  rows.sort((a, b) => {
    if (state.sort === 'liquidity') return b.taoIn - a.taoIn;
    if (state.sort === 'score') return b.economicsScore - a.economicsScore;
    if (state.sort === 'slippage') return b.slippage100TaoBps - a.slippage100TaoBps;
    if (state.sort === 'burn') return b.burnTao - a.burnTao;
    return b.dailyTaoEmission - a.dailyTaoEmission;
  });

  const tbody = document.getElementById('subnet-tbody');
  tbody.innerHTML = rows.slice(0, 80).map((s) => {
    const badgeCls = s.status === 'redline' ? 'badge-redline' : s.status === 'watch' ? 'badge-watch' : 'badge-healthy';
    const redlineNote = s.redlines?.length
      ? s.redlines.map((r) => r.code).join(', ')
      : `Clean (${s.liquidityCoverageDays >= 999 ? '999+d' : `${s.liquidityCoverageDays}d`} cov)`;
    const repoLink = s.githubRepo ? ` · <a href="${escHtml(s.githubRepo)}" target="_blank" rel="noopener">GitHub</a>` : '';
    const divSign = s.spotEmaDivergencePct >= 0 ? '+' : '';
    return `<tr>
      <td>
        <strong><a href="${escHtml(s.taostatsUrl)}" target="_blank" rel="noopener">SN${s.netuid} · ${escHtml(s.name)}</a></strong>
        <div style="font-size:0.72rem;color:#94a3b8;">${escHtml(s.ownerClusterTag)}${s.ownerSubnetCount > 1 ? ` (${s.ownerSubnetCount}x)` : ''}${repoLink}</div>
      </td>
      <td>${escHtml(s.category)}</td>
      <td class="num">${s.dailyTaoEmission.toFixed(1)} τ<div style="font-size:0.71rem;color:#94a3b8;">$${Math.round(s.dailyUsdEmission).toLocaleString('en-US')}/d</div></td>
      <td class="num">${s.emissionSharePct.toFixed(2)}%</td>
      <td class="num">${Math.round(s.taoIn).toLocaleString('en-US')} τ<div style="font-size:0.71rem;color:#94a3b8;">$${(s.poolLiquidityUsd / 1e6).toFixed(2)}M TVL</div></td>
      <td class="num">${s.spotPriceTao.toFixed(4)} τ<div style="font-size:0.71rem;color:#94a3b8;">${divSign}${s.spotEmaDivergencePct.toFixed(1)}% vs EMA</div></td>
      <td class="num">${(s.slippage100TaoBps / 100).toFixed(2)}%</td>
      <td class="num">${s.subnetworkN}/${s.maxAllowedUids}<div style="font-size:0.71rem;color:#94a3b8;">${s.burnTao.toFixed(3)} τ burn</div></td>
      <td class="num"><strong>${s.economicsScore.toFixed(1)}</strong></td>
      <td>
        <span class="badge ${badgeCls}">${escHtml(s.status)}</span>
        <span style="font-size:0.73rem;color:#94a3b8;margin-left:6px;">${escHtml(redlineNote)}</span>
      </td>
    </tr>`;
  }).join('');
}

function downloadSvg(stageId, filename) {
  const svgEl = document.querySelector(`#${stageId} svg`);
  if (!svgEl) return;
  const blob = new Blob([svgEl.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.svg`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Exported ${filename}.svg`);
}

function downloadPng(stageId, filename) {
  const svgEl = document.querySelector(`#${stageId} svg`);
  if (!svgEl) return;
  const vb = svgEl.viewBox.baseVal;
  const w = (vb?.width || 920) * 2;
  const h = (vb?.height || 430) * 2;
  const svgBlob = new Blob([svgEl.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0b1120';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url);
    canvas.toBlob((pngBlob) => {
      if (!pngBlob) return;
      const pngUrl = URL.createObjectURL(pngBlob);
      const a = document.createElement('a');
      a.href = pngUrl;
      a.download = `${filename}.png`;
      a.click();
      URL.revokeObjectURL(pngUrl);
      showToast(`Exported ${filename}.png`);
    }, 'image/png');
  };
  img.src = url;
}

function wireEvents() {
  document.getElementById('inp-tokens').addEventListener('input', (e) => {
    state.monthlyTokensM = Number(e.target.value);
    renderComparator();
  });
  document.getElementById('inp-io').addEventListener('input', (e) => {
    state.inputShare = Number(e.target.value) / 100;
    renderComparator();
  });
  document.getElementById('inp-offload').addEventListener('input', (e) => {
    state.bittensorShare = Number(e.target.value) / 100;
    renderComparator();
  });
  document.getElementById('sel-bt-model').addEventListener('change', (e) => {
    state.selectedBittensorId = e.target.value;
    renderComparator();
  });
  document.getElementById('sel-ce-model').addEventListener('change', (e) => {
    state.selectedCentralizedId = e.target.value;
    renderComparator();
  });

  document.getElementById('inp-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderExplorerTable();
  });
  document.getElementById('sel-category').addEventListener('change', (e) => {
    state.category = e.target.value;
    renderExplorerTable();
  });
  document.getElementById('sel-status').addEventListener('change', (e) => {
    state.status = e.target.value;
    renderExplorerTable();
  });
  document.getElementById('sel-sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderExplorerTable();
  });

  document.getElementById('btn-copy-brief').addEventListener('click', async () => {
    if (!state.snapshot) return;
    const md = generateDailyBrief(state.snapshot);
    await navigator.clipboard.writeText(md);
    showToast('Copied deterministic Daily Markdown / X Brief!');
  });

  document.getElementById('btn-copy-mcp').addEventListener('click', async () => {
    const snippet = document.getElementById('mcp-snippet').textContent;
    await navigator.clipboard.writeText(snippet);
    showToast('Copied Streamable HTTP MCP JSON config!');
  });

  document.querySelectorAll('[data-export-svg]').forEach((btn) => {
    btn.addEventListener('click', () => downloadSvg(btn.dataset.exportSvg, btn.dataset.name));
  });
  document.querySelectorAll('[data-export-png]').forEach((btn) => {
    btn.addEventListener('click', () => downloadPng(btn.dataset.exportPng, btn.dataset.name));
  });
  document.querySelectorAll('[data-copy-embed]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const panel = btn.dataset.copyEmbed;
      const base = window.location.origin + window.location.pathname;
      const code = `<iframe src="${base}?embed=${panel}" width="100%" height="560" style="border:0;border-radius:12px;" loading="lazy"></iframe>`;
      await navigator.clipboard.writeText(code);
      showToast(`Copied <iframe> embed for ${panel}!`);
    });
  });
}

async function boot() {
  applyEmbedMode();
  wireEvents();

  const res = await fetch('./data/snapshot.json', { cache: 'no-store' });
  const snap = await res.json();
  state.snapshot = snap;

  renderKpis(snap);
  document.getElementById('stage-quadrant').innerHTML = renderQuadrantSvg(snap.subnets);
  populateModelSelects(snap.inferenceCatalog);
  renderComparator();
  document.getElementById('stage-concentration').innerHTML = renderConcentrationSvg(snap.subnets);
  renderClustersAndAlerts(snap);
  renderExplorerTable();
}

boot().catch((err) => {
  console.error('Observatory boot error:', err);
});

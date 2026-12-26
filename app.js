'use strict';

const el = id => document.getElementById(id);
const storageKey = 'nl-bruto-netto.language';
const stateKey = 'nl-bruto-netto.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  period: 'monthly',
  grossInput: 4000,
  vakMode: 'plus8',
  taxYear: '2026',
  taxCredit: true
});

const PRESETS = Object.freeze({
  monthly: [2500, 3500, 4500, 6000],
  annual: [35000, 50000, 65000, 90000]
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatEur(amount, decimals = 2) {
  const locale = currentLang() === 'nl' ? 'nl-NL' : 'en-IE';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(amount);
}

function formatEurWhole(amount) {
  return formatEur(Math.round(amount), 0);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'nl-bruto-netto', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(res) {
  const svg = el('bracketSvg');
  if (!svg) return;
  const W = 640;
  const barX = 12;
  const barW = W - 24;
  const barY = 18;
  const barH = 26;

  const gross = res.totalAnnualGross;
  const net = res.totalEval.netAnnual;
  const netTax = res.totalEval.netTax;
  const credits = res.totalEval.totalCredits;
  const totalPool = gross > 0 ? gross : 1;

  const netPct = (net / totalPool) * 100;
  const taxPct = (netTax / totalPool) * 100;
  const savedPct = Math.max(0, 100 - netPct - taxPct);

  const wNet = (net / totalPool) * barW;
  const wTax = (netTax / totalPool) * barW;
  const wSaved = Math.max(0, barW - wNet - wTax);

  const nodes = [];
  nodes.push(svgEl('rect', {
    x: barX, y: barY, width: barW, height: barH, rx: 6,
    fill: '#e2e0d5'
  }));

  if (gross > 0) {
    if (wNet > 0.5) {
      nodes.push(svgEl('rect', {
        x: barX, y: barY, width: wNet, height: barH, rx: 6,
        fill: '#2f5746'
      }));
    }
    if (wTax > 0.5) {
      nodes.push(svgEl('rect', {
        x: barX + wNet, y: barY, width: wTax, height: barH, rx: 0,
        fill: '#c56542'
      }));
    }
    if (wSaved > 0.5) {
      nodes.push(svgEl('rect', {
        x: barX + wNet + wTax, y: barY, width: wSaved, height: barH, rx: 4,
        fill: '#d6c38d'
      }));
    }
  }

  nodes.push(svgEl('text', {
    x: barX, y: 62, fill: '#252f28', 'font-size': 12, 'font-weight': 700
  }, netPct.toFixed(1) + '%'));

  if (taxPct > 0.1) {
    nodes.push(svgEl('text', {
      x: barX + Math.min(barW - 60, wNet + wTax / 2), y: 62,
      'text-anchor': 'middle', fill: '#a63429', 'font-size': 12, 'font-weight': 600
    }, taxPct.toFixed(1) + '%'));
  }

  if (savedPct > 0.5) {
    nodes.push(svgEl('text', {
      x: barX + barW, y: 62, 'text-anchor': 'end',
      fill: '#756125', 'font-size': 12, 'font-weight': 600
    }, '+' + savedPct.toFixed(1) + '%'));
  }

  svg.replaceChildren(...nodes);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const res = calculateNetSalary(state);
  state = res.config;

  // Hero card
  el('effBadge').textContent = t.effBadge
    .replace('{year}', state.taxYear)
    .replace('{eff}', res.effectiveTaxPct.toFixed(1));
  el('monthlyNet').textContent = formatEur(res.monthlyNet);
  el('vakNet').textContent = formatEur(res.vakNet);
  el('vakNote').textContent = state.vakMode === 'none'
    ? t.vakNoneNote
    : t.vakTaxNote.replace('{pct}', res.vakMarginalPct.toFixed(1));
  el('annualNet').textContent = formatEur(res.totalEval.netAnnual);
  el('annualGrossSub').textContent = formatEurWhole(res.totalAnnualGross);
  el('marginalRate').textContent = res.marginalPct.toFixed(2) + '%';

  // Period, year, vakMode, credit active states
  for (const btn of document.querySelectorAll('[data-period]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.period === state.period));
  }
  for (const btn of document.querySelectorAll('[data-year]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.year === state.taxYear));
  }
  for (const btn of document.querySelectorAll('[data-vak]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.vak === state.vakMode));
  }
  for (const btn of document.querySelectorAll('[data-credit]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.credit === 'on') === state.taxCredit));
  }

  // Gross label, stepper, slider & presets
  el('grossLabel').textContent = state.period === 'monthly' ? t.grossLabelMonthly : t.grossLabelAnnual;
  const step = state.period === 'monthly' ? 100 : 1000;
  el('grossDown').textContent = '−' + step;
  el('grossDown').setAttribute('aria-label', '-' + step);
  el('grossUp').textContent = '+' + step;
  el('grossUp').setAttribute('aria-label', '+' + step);

  const grossInput = el('grossInput');
  if (document.activeElement !== grossInput) grossInput.value = String(state.grossInput);

  const range = el('grossRange');
  range.min = state.period === 'monthly' ? '1500' : '18000';
  range.max = state.period === 'monthly' ? '12000' : '150000';
  range.step = state.period === 'monthly' ? '50' : '500';
  range.value = String(Math.min(Number(range.max), Math.max(Number(range.min), state.grossInput)));

  const presetValues = PRESETS[state.period];
  for (const btn of document.querySelectorAll('[data-preset]')) {
    const val = presetValues[Number(btn.dataset.preset)];
    btn.textContent = formatEurWhole(val);
    btn.setAttribute('aria-pressed', String(Math.abs(state.grossInput - val) < 0.01));
  }

  // Chart & ledger
  renderChart(res);
  const b = res.totalEval.bracketTaxes;
  el('bracketSummary').textContent = t.bracketSummary
    .replace('{b1}', formatEurWhole(b[0]))
    .replace('{b2}', formatEurWhole(b[1]))
    .replace('{b3}', formatEurWhole(b[2]));

  el('bdBaseGross').textContent = formatEur(res.baseAnnualGross);
  el('bdVakGross').textContent = formatEur(res.vakGross);
  el('bdVakNet').textContent = formatEur(res.vakNet);
  el('bdTotalGross').textContent = formatEur(res.totalAnnualGross);
  el('bdBox1Tax').textContent = formatEur(res.totalEval.grossBox1Tax);
  el('bdAhk').textContent = '−' + formatEur(res.totalEval.ahk);
  el('bdAk').textContent = '−' + formatEur(res.totalEval.ak);
  el('bdTotalTax').textContent = '−' + formatEur(res.totalEval.netTax);
  el('bdTotalNet').textContent = formatEur(res.totalEval.netAnnual);
}

// Event wiring
for (const btn of document.querySelectorAll('[data-period]')) {
  btn.onclick = () => {
    const nextPeriod = btn.dataset.period;
    if (nextPeriod === state.period) return;
    const converted = nextPeriod === 'annual'
      ? Math.round(state.grossInput * 12)
      : Math.round(state.grossInput / 12);
    state = normalizeConfig({ ...state, period: nextPeriod, grossInput: converted });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-year]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, taxYear: btn.dataset.year });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-vak]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, vakMode: btn.dataset.vak });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-credit]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, taxCredit: btn.dataset.credit === 'on' });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-preset]')) {
  btn.onclick = () => {
    const val = PRESETS[state.period][Number(btn.dataset.preset)];
    state = normalizeConfig({ ...state, grossInput: val });
    saveState();
    render();
  };
}

function updateGross(next) {
  state = normalizeConfig({ ...state, grossInput: next });
  saveState();
  render();
}

el('grossDown').onclick = () => {
  const step = state.period === 'monthly' ? 100 : 1000;
  updateGross(Math.max(0, state.grossInput - step));
};

el('grossUp').onclick = () => {
  const step = state.period === 'monthly' ? 100 : 1000;
  updateGross(state.grossInput + step);
};

el('grossInput').oninput = () => {
  const v = Number(el('grossInput').value);
  if (Number.isFinite(v) && v >= 0) updateGross(v);
};

el('grossInput').onblur = () => {
  el('grossInput').value = String(state.grossInput);
};

el('grossRange').oninput = () => {
  updateGross(Number(el('grossRange').value));
};

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const res = calculateNetSalary(state);
  const vakLabel = state.vakMode === 'plus8' ? t.vakPlus8
    : state.vakMode === 'incl8' ? t.vakIncl8 : t.vakNone;
  const text = t.summaryTemplate
    .replace('{year}', state.taxYear)
    .replace('{grossTotal}', formatEur(res.totalAnnualGross))
    .replace('{vakMode}', vakLabel)
    .replace('{monthlyNet}', formatEur(res.monthlyNet))
    .replace('{vakNet}', formatEur(res.vakNet))
    .replace('{annualNet}', formatEur(res.totalEval.netAnnual))
    .replace('{eff}', res.effectiveTaxPct.toFixed(1))
    .replace('{marg}', res.marginalPct.toFixed(2));
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } else {
      showToast(t.copyFallback);
    }
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

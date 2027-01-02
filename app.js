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
  const barY = 14;
  const barH = 24;

  const gross = res.totalAnnualGross;
  const net = res.totalEval.netAnnual;
  const netTax = res.totalEval.netTax;
  const grossBox1 = res.totalEval.grossBox1Tax;
  const credits = res.totalEval.totalCredits;
  const totalPool = gross > 0 ? gross : 1;

  const netPct = gross > 0 ? (net / totalPool) * 100 : 0;
  const taxPct = gross > 0 ? (netTax / totalPool) * 100 : 0;
  const wNet = gross > 0 ? (net / totalPool) * barW : 0;
  const wTax = gross > 0 ? Math.max(0, barW - wNet) : 0;

  const nodes = [];
  // Main bar: 100% of total annual gross = Net take-home + Net Box 1 tax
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
        x: barX + wNet, y: barY, width: wTax, height: barH, rx: 4,
        fill: '#c56542'
      }));
    }
  }

  nodes.push(svgEl('text', {
    x: barX, y: 54, fill: '#252f28', 'font-size': 12, 'font-weight': 700
  }, netPct.toFixed(1) + '%'));

  if (taxPct > 0.1) {
    nodes.push(svgEl('text', {
      x: barX + barW, y: 54,
      'text-anchor': 'end', fill: '#a63429', 'font-size': 12, 'font-weight': 600
    }, taxPct.toFixed(1) + '%'));
  }

  // Secondary bar: Credits saved relative to gross Box 1 tax before credits
  const credY = 64;
  const credH = 6;
  const credRatio = grossBox1 > 0 ? Math.min(1, credits / grossBox1) : 0;
  nodes.push(svgEl('rect', {
    x: barX, y: credY, width: barW, height: credH, rx: 3,
    fill: '#ebe8dd'
  }));
  if (credRatio > 0.002) {
    nodes.push(svgEl('rect', {
      x: barX, y: credY, width: Math.max(4, credRatio * barW), height: credH, rx: 3,
      fill: '#d6c38d'
    }));
  }
  svg.replaceChildren(...nodes);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const res = calculateNetSalary(state);
  state = res.config;

  // Hero card
  const reviewNoticeEl = el('reviewNotice');
  if (reviewNoticeEl && typeof checkReviewDue === 'function') {
    const rev = checkReviewDue();
    reviewNoticeEl.textContent = t.reviewDueWarning.replace('{date}', LAW_META.reviewDue);
    reviewNoticeEl.hidden = !rev.due;
  }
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
  grossInput.max = state.period === 'monthly' ? '100000' : '1200000';
  if (document.activeElement !== grossInput) grossInput.value = String(state.grossInput);

  const range = el('grossRange');
  if (state.period === 'monthly') syncAmountRange(range, state.grossInput, 1500, 12000, 50);
  else syncAmountRange(range, state.grossInput, 18000, 150000, 500);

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
      ? state.exactAnnual ?? Math.round(state.grossInput * 1200) / 100
      : Math.round(state.grossInput * 100 / 12) / 100;
    state = normalizeConfig({ ...state, period: nextPeriod, grossInput: converted, exactAnnual: nextPeriod === 'monthly' ? state.grossInput : null });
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
    state = normalizeConfig({ ...state, grossInput: val, exactAnnual: null });
    saveState();
    render();
  };
}

function updateGross(next) {
  state = normalizeConfig({ ...state, grossInput: next, exactAnnual: null });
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

// Anchor the original step at the accepted amount. Keep the window while
// dragging so the opposite arrow can return to the starting amount.
function syncAmountRange(range, value, low, high, step) {
  const ticks = n => Math.floor(n / step + 1e-8);
  const offset = (value - Number(range.min)) / step;
  if (Number(range.step) !== step || value < Number(range.min) ||
      value > Number(range.max) || Math.abs(offset - Math.round(offset)) > 1e-8) {
    range.step = String(step);
    range.min = String(+(value - Math.max(0, ticks(value - low)) * step).toFixed(8));
    range.max = String(+(value + Math.max(0, ticks(high - value)) * step).toFixed(8));
  }
  range.value = String(value);
}

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined' || typeof document.getElementById !== 'function') return;
  function getFields() {
    var form = (document.querySelector && (document.querySelector('main form') || document.querySelector('form') || document.querySelector('main'))) || document.body;
    if (!form || typeof form.querySelectorAll !== 'function') return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || !el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    if (typeof location === 'undefined') return;
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = typeof v.closest === 'function' ? v.closest('.kpi, .kpi-card, .metric, div') : null;
      var lblEl = card && typeof card.querySelector === 'function' ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1 && typeof document.querySelectorAll === 'function') {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = typeof location !== 'undefined' && /^https?:$/.test(location.protocol || '');
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = (document.documentElement && document.documentElement.lang) || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn || typeof btn.addEventListener !== 'function') return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      try {
        btn.disabled = !!copyBtn.disabled;
        new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
          .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
      } catch (_) {}
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      if (typeof area.focus === 'function') area.focus();
      if (typeof area.select === 'function') area.select();
    }
  }
  try {
    if (document.readyState === 'loading' && typeof document.addEventListener === 'function') {
      document.addEventListener('DOMContentLoaded', initShareResult);
    } else {
      initShareResult();
    }
  } catch (_) {}
})();

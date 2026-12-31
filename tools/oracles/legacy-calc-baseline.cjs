'use strict';

// Netherlands Box 1 Income Tax & Statutory Tax Credits (Under AOW State Pension Age)
// Official Belastingdienst constants for 2025 and 2026.
const TAX_YEARS = Object.freeze({
  '2026': Object.freeze({
    year: '2026',
    brackets: Object.freeze([
      Object.freeze({ upTo: 38883, rate: 0.3575 }),
      Object.freeze({ upTo: 78426, rate: 0.3756 }),
      Object.freeze({ upTo: Infinity, rate: 0.4950 })
    ]),
    ahk: Object.freeze({ max: 3115, start: 29736, end: 78426, taper: 0.06398 }),
    ak: Object.freeze({
      t1: 11965, r1: 0.08324,
      t2: 25845, base2: 996, r2: 0.31009,
      t3: 45592, base3: 5300, r3: 0.01950, max: 5685,
      t4: 132920, taper: 0.06510
    })
  }),
  '2025': Object.freeze({
    year: '2025',
    brackets: Object.freeze([
      Object.freeze({ upTo: 38441, rate: 0.3582 }),
      Object.freeze({ upTo: 76817, rate: 0.3748 }),
      Object.freeze({ upTo: Infinity, rate: 0.4950 })
    ]),
    ahk: Object.freeze({ max: 3068, start: 28406, end: 76817, taper: 0.06337 }),
    ak: Object.freeze({
      t1: 12169, r1: 0.08053,
      t2: 26288, base2: 980, r2: 0.30030,
      t3: 43071, base3: 5220, r3: 0.02258, max: 5599,
      t4: 129078, taper: 0.06510
    })
  })
});

const VAKANTIEGELD_RATE = 0.08;

function clamp(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

function normalizeConfig(raw = {}) {
  const period = raw.period === 'annual' ? 'annual' : 'monthly';
  const defaultGross = period === 'annual' ? 48000 : 4000;
  const maxGross = period === 'annual' ? 1200000 : 100000;
  const grossInput = Math.round(clamp(raw.grossInput, 0, maxGross, defaultGross) * 100) / 100;
  const vakMode = raw.vakMode === 'incl8' || raw.vakMode === 'none' ? raw.vakMode : 'plus8';
  const taxYear = raw.taxYear === '2025' ? '2025' : '2026';
  const taxCredit = raw.taxCredit !== false;
  const exactAnnual = period === 'monthly' && Number.isFinite(raw.exactAnnual) &&
    raw.exactAnnual >= 0 && raw.exactAnnual <= 1200000 &&
    Math.round(raw.exactAnnual * 100 / 12) / 100 === grossInput ? raw.exactAnnual : null;
  return { period, grossInput, vakMode, taxYear, taxCredit, exactAnnual };
}

function computeAHK(income, taxYear = '2026') {
  const y = TAX_YEARS[taxYear] || TAX_YEARS['2026'];
  const { max, start, end, taper } = y.ahk;
  if (income <= 0) return max;
  if (income <= start) return max;
  if (income >= end) return 0;
  return Math.max(0, max - taper * (income - start));
}

function computeAK(income, taxYear = '2026') {
  const y = TAX_YEARS[taxYear] || TAX_YEARS['2026'];
  const ak = y.ak;
  if (income <= 0) return 0;
  if (income <= ak.t1) return ak.r1 * income;
  if (income <= ak.t2) return ak.base2 + ak.r2 * (income - ak.t1);
  if (income <= ak.t3) return Math.min(ak.max, ak.base3 + ak.r3 * (income - ak.t2));
  if (income <= ak.t4) return Math.max(0, ak.max - ak.taper * (income - ak.t3));
  return 0;
}

function evaluateAnnualTax(incomeInput, taxYear = '2026', taxCredit = true) {
  const income = Math.max(0, Number(incomeInput) || 0);
  const y = TAX_YEARS[taxYear] || TAX_YEARS['2026'];
  const [b1, b2, b3] = y.brackets;

  const slice1 = Math.min(income, b1.upTo);
  const slice2 = Math.max(0, Math.min(income, b2.upTo) - b1.upTo);
  const slice3 = Math.max(0, income - b2.upTo);

  const b1Tax = slice1 * b1.rate;
  const b2Tax = slice2 * b2.rate;
  const b3Tax = slice3 * b3.rate;
  const grossBox1Tax = b1Tax + b2Tax + b3Tax;

  const rawAhk = taxCredit ? computeAHK(income, y.year) : 0;
  const rawAk = taxCredit ? computeAK(income, y.year) : 0;
  const totalRawCredits = rawAhk + rawAk;

  // Tax credits reduce Box 1 tax down to €0 (non-refundable standard cap).
  const appliedCredits = Math.min(grossBox1Tax, totalRawCredits);
  const creditRatio = totalRawCredits > 0 ? appliedCredits / totalRawCredits : 0;
  const ahk = rawAhk * creditRatio;
  const ak = rawAk * creditRatio;

  const netTax = Math.max(0, grossBox1Tax - appliedCredits);
  const netAnnual = Math.max(0, income - netTax);

  return {
    taxYear: y.year,
    income,
    slices: [slice1, slice2, slice3],
    bracketTaxes: [b1Tax, b2Tax, b3Tax],
    grossBox1Tax,
    rawAhk,
    rawAk,
    ahk,
    ak,
    totalCredits: appliedCredits,
    netTax,
    netAnnual
  };
}

function computeMarginalRate(income, taxYear = '2026', taxCredit = true) {
  if (income < 0) return 0;
  const base = evaluateAnnualTax(income, taxYear, taxCredit);
  const next = evaluateAnnualTax(income + 1, taxYear, taxCredit);
  return Math.max(0, Math.min(1, next.netTax - base.netTax));
}

function calculateNetSalary(rawConfig = {}) {
  const config = normalizeConfig(rawConfig);
  const annualInput = config.exactAnnual ?? (config.period === 'monthly' ? config.grossInput * 12 : config.grossInput);

  let baseAnnualGross = annualInput;
  let vakGross = 0;
  let totalAnnualGross = annualInput;

  if (config.vakMode === 'plus8') {
    baseAnnualGross = annualInput;
    vakGross = baseAnnualGross * VAKANTIEGELD_RATE;
    totalAnnualGross = baseAnnualGross + vakGross;
  } else if (config.vakMode === 'incl8') {
    totalAnnualGross = annualInput;
    baseAnnualGross = totalAnnualGross / (1 + VAKANTIEGELD_RATE);
    vakGross = totalAnnualGross - baseAnnualGross;
  }

  const baseEval = evaluateAnnualTax(baseAnnualGross, config.taxYear, config.taxCredit);
  const totalEval = evaluateAnnualTax(totalAnnualGross, config.taxYear, config.taxCredit);

  const monthlyGross = baseAnnualGross / 12;
  const monthlyNet = baseEval.netAnnual / 12;
  const vakNet = Math.max(0, totalEval.netAnnual - baseEval.netAnnual);
  const vakTax = Math.max(0, vakGross - vakNet);
  const vakMarginalPct = vakGross > 0 ? (vakTax / vakGross) * 100 : 0;
  const effectiveTaxPct = totalAnnualGross > 0 ? (totalEval.netTax / totalAnnualGross) * 100 : 0;
  const marginalPct = computeMarginalRate(totalAnnualGross, config.taxYear, config.taxCredit) * 100;

  return {
    config,
    constants: TAX_YEARS[config.taxYear],
    baseAnnualGross,
    vakGross,
    totalAnnualGross,
    monthlyGross,
    monthlyNet,
    vakNet,
    vakTax,
    vakMarginalPct,
    effectiveTaxPct,
    marginalPct,
    totalEval
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    TAX_YEARS,
    VAKANTIEGELD_RATE,
    normalizeConfig,
    computeAHK,
    computeAK,
    evaluateAnnualTax,
    computeMarginalRate,
    calculateNetSalary
  };
}

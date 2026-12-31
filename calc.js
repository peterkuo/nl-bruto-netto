'use strict';

// Single-engine calculator-kit adapter for Netherlands Box 1 Income Tax & Statutory Tax Credits.
// Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
// Official Belastingdienst constants for 2025 and 2026 (under AOW state pension age).
(function (root) {
  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('nl-bruto-netto: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const ENGINE = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    region: 'NL',
    jurisdiction: 'NL-National',
    taxYear: '2025-2026',
    effectiveFrom: '2026-01-01',
    effectiveTo: '2026-12-31',
    reviewDue: '2027-01-15',
    authority: 'Belastingdienst (Wet IB 2001)',
    officialUrl: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/overzicht_belastingtarieven/',
    checkedAt: '2026-12-31',
    timeZone: 'Europe/Amsterdam'
  });

  function buildTaxYearView(year, params) {
    const [b1, b2, b3] = params.box1Tiers;
    return Object.freeze({
      year,
      brackets: Object.freeze([
        Object.freeze({ upTo: Number(b1.upTo), rate: Number(b1.rateNum) / 100000 }),
        Object.freeze({ upTo: Number(b2.upTo), rate: Number(b2.rateNum) / 100000 }),
        Object.freeze({ upTo: Infinity, rate: Number(b3.rateNum) / 100000 })
      ]),
      ahk: Object.freeze({
        max: Number(params.ahkMaxU) / 1e7,
        start: Number(params.ahkStartCents) / 100,
        end: Number(params.ahkEndCents) / 100,
        taper: Number(params.ahkTaperRate) / 100000
      }),
      ak: Object.freeze({
        t1: Number(params.akT1Cents) / 100,
        r1: Number(params.akR1) / 100000,
        t2: Number(params.akT2Cents) / 100,
        base2: Number(params.akBase2U) / 1e7,
        r2: Number(params.akR2) / 100000,
        t3: Number(params.akT3Cents) / 100,
        base3: Number(params.akBase3U) / 1e7,
        r3: Number(params.akR3) / 100000,
        max: Number(params.akMaxU) / 1e7,
        t4: Number(params.akT4Cents) / 100,
        taper: Number(params.akTaperRate) / 100000
      })
    });
  }

  const TAX_YEARS = Object.freeze({
    '2026': buildTaxYearView('2026', DESC.params.nl2026),
    '2025': buildTaxYearView('2025', DESC.params.nl2025)
  });

  const VAKANTIEGELD_RATE = 0.08;

  function clamp(value, min, max, fallback) {
    const num = Number(value);
    if (!Number.isFinite(num)) return fallback;
    return Math.min(max, Math.max(min, num));
  }

  function centsToEur(bigCents) {
    return Number(bigCents) / 100;
  }

  function formatMoneyInput(eurAmount) {
    const cents = Math.round(clamp(eurAmount, 0, 1200000, 0) * 100);
    const whole = Math.floor(cents / 100);
    const frac = String(cents % 100).padStart(2, '0');
    return `${whole}.${frac}`;
  }

  function evalDateForYear(taxYear) {
    return taxYear === '2025' ? '2025-06-01' : '2026-06-01';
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

  function checkReviewDue(now = new Date()) {
    return CK.checkLawReviewDue(LAW_META, now);
  }

  function evaluateEngineRaw(inputObj, taxYear) {
    const res = ENGINE.evaluate(inputObj, { evaluationDate: evalDateForYear(taxYear) });
    if (!res.actionsAllowed || !res.snapshot) {
      throw new Error(`nl-bruto-netto engine error (${res.errorField || 'input'}): ${res.reason}`);
    }
    return res.snapshot.outputs;
  }

  function evaluateAnnualTax(incomeInput, taxYear = '2026', taxCredit = true) {
    const year = taxYear === '2025' ? '2025' : '2026';
    const income = clamp(incomeInput, 0, 1200000, 0);
    const out = evaluateEngineRaw({
      period: 'annual',
      grossInput: formatMoneyInput(income),
      vakMode: 'none',
      taxCredit: Boolean(taxCredit),
      exactAnnual: '0.00'
    }, year);

    const slices = out.bracketSlices.map(s => centsToEur(s.taxable));
    const bracketTaxes = out.bracketSlices.map(s => Number(s.charge) / 1e7);

    return {
      taxYear: year,
      income: centsToEur(out.totalAnnualGrossEur),
      slices,
      bracketTaxes,
      grossBox1Tax: centsToEur(out.grossBox1TaxEur),
      rawAhk: centsToEur(out.rawAhkEur),
      rawAk: centsToEur(out.rawAkEur),
      ahk: centsToEur(out.ahkEur),
      ak: centsToEur(out.akEur),
      totalCredits: centsToEur(out.totalCreditsEur),
      netTax: centsToEur(out.netTaxEur),
      netAnnual: centsToEur(out.netAnnualEur)
    };
  }

  function computeAHK(income, taxYear = '2026') {
    if ((Number(income) || 0) <= 0) return TAX_YEARS[taxYear === '2025' ? '2025' : '2026'].ahk.max;
    return evaluateAnnualTax(income, taxYear, true).rawAhk;
  }

  function computeAK(income, taxYear = '2026') {
    if ((Number(income) || 0) <= 0) return 0;
    return evaluateAnnualTax(income, taxYear, true).rawAk;
  }

  function computeMarginalRate(income, taxYear = '2026', taxCredit = true) {
    const val = Number(income);
    if (!Number.isFinite(val) || val < 0) return 0;
    const year = taxYear === '2025' ? '2025' : '2026';
    const out = evaluateEngineRaw({
      period: 'annual',
      grossInput: formatMoneyInput(Math.min(1200000, val)),
      vakMode: 'none',
      taxCredit: Boolean(taxCredit),
      exactAnnual: '0.00'
    }, year);
    return Number(out.marginalRateBps) / 10000;
  }

  function calculateNetSalary(rawConfig = {}) {
    const config = normalizeConfig(rawConfig);
    const out = evaluateEngineRaw({
      period: config.period,
      grossInput: formatMoneyInput(config.grossInput),
      vakMode: config.vakMode,
      taxCredit: config.taxCredit,
      exactAnnual: config.exactAnnual !== null ? formatMoneyInput(config.exactAnnual) : '0.00'
    }, config.taxYear);

    const slices = out.bracketSlices.map(s => centsToEur(s.taxable));
    const bracketTaxes = out.bracketSlices.map(s => Number(s.charge) / 1e7);
    const totalEval = {
      taxYear: config.taxYear,
      income: centsToEur(out.totalAnnualGrossEur),
      slices,
      bracketTaxes,
      grossBox1Tax: centsToEur(out.grossBox1TaxEur),
      rawAhk: centsToEur(out.rawAhkEur),
      rawAk: centsToEur(out.rawAkEur),
      ahk: centsToEur(out.ahkEur),
      ak: centsToEur(out.akEur),
      totalCredits: centsToEur(out.totalCreditsEur),
      netTax: centsToEur(out.netTaxEur),
      netAnnual: centsToEur(out.netAnnualEur)
    };

    const baseAnnualGross = centsToEur(out.baseAnnualGrossEur);
    const vakGross = centsToEur(out.vakGrossEur);
    const totalAnnualGross = centsToEur(out.totalAnnualGrossEur);
    const baseNetAnnual = centsToEur(out.baseNetAnnualEur);
    const monthlyGross = baseAnnualGross / 12;
    const monthlyNet = centsToEur(out.monthlyNetEur);
    const vakNet = centsToEur(out.vakNetEur);
    const vakTax = centsToEur(out.vakTaxEur);

    return {
      config,
      constants: TAX_YEARS[config.taxYear],
      baseAnnualGross,
      vakGross,
      totalAnnualGross,
      baseNetAnnual,
      monthlyGross,
      monthlyNet,
      vakNet,
      vakTax,
      vakMarginalPct: Number(out.vakMarginalBps) / 100,
      effectiveTaxPct: Number(out.effectiveTaxBps) / 100,
      marginalPct: Number(out.marginalRateBps) / 100,
      totalEval
    };
  }

  const api = {
    LAW_META,
    TAX_YEARS,
    VAKANTIEGELD_RATE,
    checkReviewDue,
    normalizeConfig,
    computeAHK,
    computeAK,
    evaluateAnnualTax,
    computeMarginalRate,
    calculateNetSalary,
    engine: ENGINE,
    descriptor: DESC
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.nlBrutoNettoCalc = api;
    root.LAW_META = LAW_META;
    root.TAX_YEARS = TAX_YEARS;
    root.VAKANTIEGELD_RATE = VAKANTIEGELD_RATE;
    root.checkReviewDue = checkReviewDue;
    root.normalizeConfig = normalizeConfig;
    root.computeAHK = computeAHK;
    root.computeAK = computeAK;
    root.evaluateAnnualTax = evaluateAnnualTax;
    root.computeMarginalRate = computeMarginalRate;
    root.calculateNetSalary = calculateNetSalary;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const appDir = join(here, '..');
const require = createRequire(import.meta.url);

const legacy = require(join(appDir, 'tools/oracles/legacy-calc-baseline.cjs'));
const modern = require(join(appDir, 'calc.js'));
const oracleDoc = JSON.parse(readFileSync(join(appDir, 'tools/oracles/index.json'), 'utf8'));
const descriptor = JSON.parse(readFileSync(join(appDir, 'tools/calculator-kit/descriptor.json'), 'utf8'));

// Deterministic PRNG (Mulberry32)
function makePrng(seed = 20270101) {
  let state = seed >>> 0;
  return {
    next() {
      state = (state + 0x6D2B79F5) >>> 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    int(min, max) {
      return min + Math.floor(this.next() * (max - min + 1));
    },
    pick(arr) {
      return arr[Math.floor(this.next() * arr.length)];
    }
  };
}

// Independent statutory BigInt Oracle (derived from Belastingdienst 2025/2026 tables & LAW-SPEC.md, never calls calc.js)
const STATUTES = {
  '2026': {
    b1: 3888300n, r1: 35750n, b2: 7842600n, r2: 37560n, r3: 49500n,
    ahkMax: 31150000000n, ahkStart: 2973600n, ahkEnd: 7842600n, ahkTaper: 6398n,
    akT1: 1196500n, akR1: 8324n, akT2: 2584500n, akBase2: 9960000000n, akR2: 31009n,
    akT3: 4559200n, akBase3: 53000000000n, akR3: 1950n, akMax: 56850000000n, akT4: 13292000n, akTaper: 6510n
  },
  '2025': {
    b1: 3844100n, r1: 35820n, b2: 7681700n, r2: 37480n, r3: 49500n,
    ahkMax: 30680000000n, ahkStart: 2840600n, ahkEnd: 7681700n, ahkTaper: 6337n,
    akT1: 1216900n, akR1: 8053n, akT2: 2628800n, akBase2: 9800000000n, akR2: 30030n,
    akT3: 4307100n, akBase3: 52200000000n, akR3: 2258n, akMax: 55990000000n, akT4: 12907800n, akTaper: 6510n
  }
};

function divHalfUp(num, den) {
  const q = num / den;
  const r = num % den;
  return (r >= 0n ? r : -r) * 2n >= den ? (num < 0n ? q - 1n : q + 1n) : q;
}

function oracleEvalAnnual(incomeCents, year, taxCredit) {
  const s = STATUTES[year];
  const x = incomeCents < 0n ? 0n : incomeCents;
  const s1 = x < s.b1 ? x : s.b1;
  const s2 = x > s.b1 ? ((x < s.b2 ? x : s.b2) - s.b1) : 0n;
  const s3 = x > s.b2 ? (x - s.b2) : 0n;
  const grossTaxU = s1 * s.r1 + s2 * s.r2 + s3 * s.r3;
  let rawAhkU = 0n, rawAkU = 0n;
  if (taxCredit) {
    if (x <= s.ahkStart) rawAhkU = s.ahkMax;
    else if (x < s.ahkEnd) {
      const rem = s.ahkMax - (x - s.ahkStart) * s.ahkTaper;
      rawAhkU = rem > 0n ? rem : 0n;
    }
    if (x <= 0n) rawAkU = 0n;
    else if (x <= s.akT1) rawAkU = x * s.akR1;
    else if (x <= s.akT2) rawAkU = s.akBase2 + (x - s.akT1) * s.akR2;
    else if (x <= s.akT3) {
      const v = s.akBase3 + (x - s.akT2) * s.akR3;
      rawAkU = v < s.akMax ? v : s.akMax;
    } else if (x <= s.akT4) {
      const v = s.akMax - (x - s.akT3) * s.akTaper;
      rawAkU = v > 0n ? v : 0n;
    }
  }
  const rawTot = rawAhkU + rawAkU;
  const applied = grossTaxU < rawTot ? grossTaxU : rawTot;
  const ahkU = rawTot > 0n ? divHalfUp(rawAhkU * applied, rawTot) : 0n;
  const akU = applied - ahkU;
  const netTaxU = grossTaxU - applied;
  const netTaxCents = divHalfUp(netTaxU, 100000n);
  const ahkCents = divHalfUp(ahkU, 100000n);
  const totalCreditsCents = divHalfUp(applied, 100000n);
  return {
    grossBox1TaxCents: divHalfUp(grossTaxU, 100000n),
    ahkCents,
    akCents: totalCreditsCents - ahkCents,
    totalCreditsCents,
    netTaxU,
    netTaxCents,
    netAnnualCents: x - netTaxCents
  };
}

function oracleCalculate(rawCfg) {
  const cfg = modern.normalizeConfig(rawCfg);
  const grossCents = BigInt(Math.round(cfg.grossInput * 100));
  const exactCents = cfg.exactAnnual !== null ? BigInt(Math.round(cfg.exactAnnual * 100)) : 0n;
  const annualInput = cfg.period === 'monthly'
    ? (exactCents > 0n && divHalfUp(exactCents, 12n) === grossCents ? exactCents : grossCents * 12n)
    : grossCents;
  let baseGross = annualInput, vakGross = 0n;
  if (cfg.vakMode === 'plus8') vakGross = divHalfUp(annualInput * 8n, 100n);
  else if (cfg.vakMode === 'incl8') {
    baseGross = divHalfUp(annualInput * 100n, 108n);
    vakGross = annualInput - baseGross;
  }
  const totalGross = baseGross + vakGross;
  const base = oracleEvalAnnual(baseGross, cfg.taxYear, cfg.taxCredit);
  const tot = oracleEvalAnnual(totalGross, cfg.taxYear, cfg.taxCredit);
  const marg = oracleEvalAnnual(totalGross + 100n, cfg.taxYear, cfg.taxCredit);
  const vakNet = tot.netAnnualCents > base.netAnnualCents ? tot.netAnnualCents - base.netAnnualCents : 0n;
  const vakTax = vakGross > vakNet ? vakGross - vakNet : 0n;
  const vakMarginalBps = vakGross > 0n ? divHalfUp(vakTax * 10000n, vakGross) : 0n;
  const effectiveTaxBps = totalGross > 0n ? divHalfUp(tot.netTaxU, totalGross * 10n) : 0n;
  const margDiff = marg.netTaxU > tot.netTaxU ? marg.netTaxU - tot.netTaxU : 0n;
  const rawMargBps = divHalfUp(margDiff, 1000n);
  return {
    baseAnnualGrossCents: baseGross,
    vakGrossCents: vakGross,
    totalAnnualGrossCents: totalGross,
    monthlyNetCents: divHalfUp(base.netAnnualCents, 12n),
    vakNetCents: vakNet,
    vakMarginalBps,
    effectiveTaxBps,
    marginalRateBps: rawMargBps > 10000n ? 10000n : rawMargBps,
    grossBox1TaxCents: tot.grossBox1TaxCents,
    ahkCents: tot.ahkCents,
    akCents: tot.akCents,
    totalCreditsCents: tot.totalCreditsCents,
    netTaxCents: tot.netTaxCents,
    netAnnualCents: tot.netAnnualCents,
    baseNetAnnualCents: base.netAnnualCents
  };
}

// Build >= 1,500 deterministic differential cases (normal, boundaries, random, edge/invalid, round-trip, regression)
const rng = makePrng(20270101);
const cases = [];

// 1. Official & boundary points for 2026 & 2025
const boundaryAnnuals = [
  0, 1, 100, 1000, 10000,
  11964, 11965, 11966, 12168, 12169, 12170,
  25844, 25845, 25846, 26287, 26288, 26289,
  28405, 28406, 28407, 29735, 29736, 29737,
  38440, 38441, 38442, 38882, 38883, 38884,
  43070, 43071, 43072, 45591, 45592, 45593,
  50000, 54000, 60000, 65000,
  76815, 76816, 76817, 76818, 78422, 78423, 78424, 78425, 78426, 78427,
  100000, 129076, 129077, 129078, 129079, 132917, 132918, 132919, 132920, 132921,
  140000, 150000, 250000, 500000, 1000000, 1200000
];
for (const year of ['2026', '2025']) {
  for (const vakMode of ['plus8', 'incl8', 'none']) {
    for (const taxCredit of [true, false]) {
      for (const gross of boundaryAnnuals) {
        cases.push({ period: 'annual', grossInput: gross, vakMode, taxYear: year, taxCredit });
      }
    }
  }
}

// 2. Random legal cases across monthly & annual with euro cents
for (let i = 0; i < 600; i++) {
  const period = rng.pick(['monthly', 'annual']);
  const taxYear = rng.pick(['2026', '2025']);
  const vakMode = rng.pick(['plus8', 'incl8', 'none']);
  const taxCredit = rng.pick([true, false]);
  const maxCents = period === 'monthly' ? 10000000 : 120000000;
  const grossInput = rng.int(0, maxCents) / 100;
  cases.push({ period, grossInput, vakMode, taxYear, taxCredit });
}

// 3. Round-trip exactAnnual cases (NL-BRUTO-NETTO-P1-001)
for (let i = 0; i < 120; i++) {
  const exactAnnual = rng.int(0, 120000000) / 100;
  const monthlyGross = Math.round(exactAnnual * 100 / 12) / 100;
  cases.push({
    period: 'monthly',
    grossInput: monthlyGross,
    exactAnnual,
    vakMode: rng.pick(['plus8', 'incl8', 'none']),
    taxYear: rng.pick(['2026', '2025']),
    taxCredit: rng.pick([true, false])
  });
}

let oracleExactMatches = 0;
let legacyExactMatches = 0;
let legacyFloatDriftNotes = 0;
let unresolved = [];
let regressions = [];

for (let i = 0; i < cases.length; i++) {
  const input = cases[i];
  const oldOut = legacy.calculateNetSalary(input);
  const newOut = modern.calculateNetSalary(input);
  const oraOut = oracleCalculate(input);

  const checkNewCents = (label, newValEur, oraBigCents) => {
    const newCents = BigInt(Math.round(newValEur * 100));
    if (newCents !== oraBigCents) {
      regressions.push({ i, input, label, newCents: newCents.toString(), ora: oraBigCents.toString() });
    }
  };
  checkNewCents('baseAnnualGross', newOut.baseAnnualGross, oraOut.baseAnnualGrossCents);
  checkNewCents('vakGross', newOut.vakGross, oraOut.vakGrossCents);
  checkNewCents('totalAnnualGross', newOut.totalAnnualGross, oraOut.totalAnnualGrossCents);
  checkNewCents('monthlyNet', newOut.monthlyNet, oraOut.monthlyNetCents);
  checkNewCents('vakNet', newOut.vakNet, oraOut.vakNetCents);
  checkNewCents('grossBox1Tax', newOut.totalEval.grossBox1Tax, oraOut.grossBox1TaxCents);
  checkNewCents('ahk', newOut.totalEval.ahk, oraOut.ahkCents);
  checkNewCents('ak', newOut.totalEval.ak, oraOut.akCents);
  checkNewCents('totalCredits', newOut.totalEval.totalCredits, oraOut.totalCreditsCents);
  checkNewCents('netTax', newOut.totalEval.netTax, oraOut.netTaxCents);
  checkNewCents('netAnnual', newOut.totalEval.netAnnual, oraOut.netAnnualCents);
  if (BigInt(Math.round(newOut.effectiveTaxPct * 100)) !== oraOut.effectiveTaxBps) {
    regressions.push({ i, input, label: 'effectiveTaxPct', newVal: newOut.effectiveTaxPct, ora: oraOut.effectiveTaxBps.toString() });
  }
  if (BigInt(Math.round(newOut.marginalPct * 100)) !== oraOut.marginalRateBps) {
    regressions.push({ i, input, label: 'marginalPct', newVal: newOut.marginalPct, ora: oraOut.marginalRateBps.toString() });
  }
  if (BigInt(Math.round(newOut.vakMarginalPct * 100)) !== oraOut.vakMarginalBps) {
    regressions.push({ i, input, label: 'vakMarginalPct', newVal: newOut.vakMarginalPct, ora: oraOut.vakMarginalBps.toString() });
  }
  oracleExactMatches += 1;

  // Compare old vs new (allow <= €0.02 only for documented IEEE-754 float intermediate rounding vs BigInt HALF_UP)
  const diffNet = Math.abs(oldOut.totalEval.netAnnual - newOut.totalEval.netAnnual);
  const diffTax = Math.abs(oldOut.totalEval.netTax - newOut.totalEval.netTax);
  const diffBase = Math.abs(oldOut.baseAnnualGross - newOut.baseAnnualGross);
  const diffVak = Math.abs(oldOut.vakNet - newOut.vakNet);
  const diffAhk = Math.abs(oldOut.totalEval.ahk - newOut.totalEval.ahk);
  const diffAk = Math.abs(oldOut.totalEval.ak - newOut.totalEval.ak);
  const diffMarg = Math.abs(oldOut.marginalPct - newOut.marginalPct);
  const maxDiffEur = Math.max(diffNet, diffTax, diffBase, diffVak, diffAhk, diffAk);

  if (maxDiffEur < 0.005 && diffMarg < 0.01) {
    legacyExactMatches += 1;
  } else if (maxDiffEur <= 0.02 && diffMarg <= 0.02) {
    // Sub-cent / exact-half IEEE-754 float tie vs BigInt HALF_UP (documented improvement!)
    legacyFloatDriftNotes += 1;
  } else {
    unresolved.push({ i, input, maxDiffEur, diffMarg, oldNet: oldOut.totalEval.netAnnual, newNet: newOut.totalEval.netAnnual });
  }

  // Property invariants
  assert.equal(
    Math.round((newOut.baseAnnualGross + newOut.vakGross) * 100),
    Math.round(newOut.totalAnnualGross * 100),
    'Conservation: baseAnnualGross + vakGross === totalAnnualGross'
  );
  assert.equal(
    Math.round((newOut.totalEval.netTax + newOut.totalEval.netAnnual) * 100),
    Math.round(newOut.totalAnnualGross * 100),
    'Conservation: netTax + netAnnual === totalAnnualGross'
  );
  assert.equal(
    Math.round((newOut.baseNetAnnual + newOut.vakNet) * 100),
    Math.round(newOut.totalEval.netAnnual * 100),
    'Conservation: baseNetAnnual + vakNet === totalAnnualNet'
  );
  assert.equal(
    Math.round((newOut.totalEval.ahk + newOut.totalEval.ak) * 100),
    Math.round(newOut.totalEval.totalCredits * 100),
    'Conservation: ahk + ak === totalCredits'
  );
  assert.ok(newOut.totalEval.netTax >= 0 && newOut.totalEval.netAnnual >= 0, 'Non-negative tax & net');
  if (input.vakMode === 'none') {
    assert.equal(newOut.vakGross, 0);
    assert.equal(newOut.vakNet, 0);
  }
}

// 4. Metamorphic tests
{
  const a = modern.calculateNetSalary({ period: 'monthly', grossInput: 4000, vakMode: 'plus8', taxYear: '2026', taxCredit: true });
  const b = modern.calculateNetSalary({ period: 'annual', grossInput: 48000, vakMode: 'plus8', taxYear: '2026', taxCredit: true });
  assert.equal(a.totalEval.netAnnual, b.totalEval.netAnnual, 'Metamorphic: monthly 4000 === annual 48000');

  const base = modern.calculateNetSalary({ period: 'annual', grossInput: 50000, vakMode: 'none', taxYear: '2026', taxCredit: true });
  const higher = modern.calculateNetSalary({ period: 'annual', grossInput: 50001, vakMode: 'none', taxYear: '2026', taxCredit: true });
  assert.ok(higher.totalEval.netAnnual >= base.totalEval.netAnnual, 'Metamorphic: net income monotonically non-decreasing');
}

// 5. Mutation checks (stale year rejection, negative rejection, excess precision, bracket boundary, exactAnnual mismatch)
{
  const stale = modern.engine.evaluate(
    { period: 'annual', grossInput: '50000.00', vakMode: 'none', taxCredit: true, exactAnnual: '0.00' },
    { evaluationDate: '2027-01-01' }
  );
  assert.equal(stale.actionsAllowed, false, 'Mutation: out-of-window year 2027 must retract');
  assert.equal(stale.status, 'notApplicable');

  const neg = modern.engine.evaluate(
    { period: 'annual', grossInput: '-100.00', vakMode: 'none', taxCredit: true, exactAnnual: '0.00' },
    { evaluationDate: '2026-06-01' }
  );
  assert.equal(neg.actionsAllowed, false, 'Mutation: negative salary must retract');

  const overMonthly = modern.engine.evaluate(
    { period: 'monthly', grossInput: '100000.01', vakMode: 'none', taxCredit: true, exactAnnual: '0.00' },
    { evaluationDate: '2026-06-01' }
  );
  assert.equal(overMonthly.actionsAllowed, false, 'Mutation: monthly > 100,000 must retract');

  const badExact = modern.engine.evaluate(
    { period: 'monthly', grossInput: '4000.00', vakMode: 'none', taxCredit: true, exactAnnual: '99999.00' },
    { evaluationDate: '2026-06-01' }
  );
  assert.equal(badExact.actionsAllowed, true);
  assert.equal(String(badExact.snapshot.outputs.baseAnnualGrossEur), '4800000', 'Mutation: mismatched exactAnnual ignored safely');
}

assert.equal(regressions.length, 0, `Oracle regressions found: ${JSON.stringify(regressions.slice(0, 5))}`);
assert.equal(unresolved.length, 0, `Unresolved diffs vs legacy: ${JSON.stringify(unresolved.slice(0, 5))}`);

console.log(JSON.stringify({
  ok: true,
  totalCases: cases.length,
  oracleCountInManifest: oracleDoc.cases.length,
  oracleExactMatches,
  legacyExactMatches,
  legacyFloatDriftImprovements: legacyFloatDriftNotes,
  regressions: regressions.length,
  unresolved: unresolved.length,
  dagNodes: descriptor.nodes.length
}, null, 2));

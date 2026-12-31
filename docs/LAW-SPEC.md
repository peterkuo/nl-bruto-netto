# LAW-SPEC: Netherlands 2026 Bruto-Netto Box 1 Income Tax & Heffingskortingen (`nl-bruto-netto`)

## 1. Metadata & Effective Window
- **App Slug**: `nl-bruto-netto`
- **Jurisdiction**: Netherlands (NL — Belastingdienst)
- **Statute / Scheme**: Wet IB 2001 (2026 Box 1 3-Bracket Tariff Under AOW: 35.75% / 37.56% / 49.50%; Algemene Heffingskorting Max €3,115; Arbeidskorting Max €5,685)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Belastingdienst (Netherlands Tax Administration) | Tarieven Box 1 2026 (35,75% tot €38.883; 37,56% tot €78.426; 49,50% daarboven) | https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/overzicht_belastingtarieven/ |
| S2 | Belastingdienst (Netherlands Tax Administration) | Heffingskortingen 2026 — Algemene heffingskorting (max €3.115) & Arbeidskorting (max €5.685) | https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossAnnualSalaryEur` | number | `>= 0` | `50000` | Annual taxable employment income (Box 1, under AOW age) in EUR. |

### 3.2 Core Statutory Constants (2026, Under AOW Age, S1, S2)
1. **Box 1 Brackets (incl. *premie volksverzekeringen*)**:
   - Bracket 1 (`€0 – €38,883`): **`35.75%`**
   - Bracket 2 (`€38,883 – €78,426`): **`37.56%`**
   - Bracket 3 (`> €78,426`): **`49.50%`**
2. **Algemene Heffingskorting (AHK, 2026)**:
   - `<= €29,736`: **`€3,115`**
   - `€29,736 – €78,426`: `3,115 - 0.06398 × (income - 29,736)`
   - `>= €78,426`: **`€0`**
3. **Arbeidskorting (AK, 2026)**:
   - Peak **`€5,685`** at `€45,592`; tapers at `6.510%` from `€45,592` down to **`€0`** at `€132,920`.

### 3.3 Exact Calculation Algorithm
```text
grossBox1Tax = 0.3575 * min(Y, 38883)
             + 0.3756 * max(0, min(Y, 78426) - 38883)
             + 0.4950 * max(0, Y - 78426)
ahk = (Y <= 29736) ? 3115 : max(0, 3115 - 0.06398 * (Y - 29736))
# Simplified AK above peak (Y >= 45592): max(0, 5685 - 0.06510 * (Y - 45592))
netTaxEur = round2(max(0, grossBox1Tax - ahk - ak))
netAnnualEur = round2(Y - netTaxEur)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Gross €38,883 top of Bracket 1 -> gross Box 1 tax €13,900.67)**: `grossAnnualSalaryEur=38883, grossBox1TaxEur=13900.67` (S1).
2. **Case 2 (Gross €78,426 top of Bracket 2 -> gross Box 1 tax €28,753.02, AHK €0.00)**: `grossAnnualSalaryEur=78426, grossBox1TaxEur=28753.02, ahkEur=0` (S1, S2).
3. **Case 3 (Gross €100,000 in Bracket 3 -> gross Box 1 tax €28,753.02 + €10,679.13 = €39,432.15, AHK €0, AK €2,143.04, net tax €37,289.11, net €62,710.89)**: `grossAnnualSalaryEur=100000, grossBox1TaxEur=39432.15, ahkEur=0, akEur=2143.04, netTaxEur=37289.11, netAnnualEur=62710.89` (S1, S2).
4. **Case 4 (Gross €140,000 above AK phase-out -> AHK €0, AK €0, net tax = gross Box 1 tax €59,232.15, net €80,767.85)**: `grossAnnualSalaryEur=140000, ahkEur=0, akEur=0, netTaxEur=59232.15, netAnnualEur=80767.85` (S1, S2).
5. **Case 5 (Gross €45,592 at AK peak -> gross Box 1 tax €16,420.57, AHK €2,100.53, AK €5,685.00, net tax €8,635.04, net €36,956.96)**: `grossAnnualSalaryEur=45592, grossBox1TaxEur=16420.57, ahkEur=2100.53, akEur=5685, netTaxEur=8635.04, netAnnualEur=36956.96` (S1, S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Netherlands 2026 Box 1 (35.75%/37.56%/49.50% at €38,883/€78,426), AHK max €3,115, and AK max €5,685 across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T3-B10 NL | `verified-enacted-in-force` | MATCH (LOW): calc.js TAX_YEARS[2026] matches all 2026 Box 1 brackets, AHK/AK tapers, and all 5 spot checks to the cent. | S1, S2 |

'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "nl-bruto-netto",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "NL",
    "jurisdiction": "NL-National",
    "taxYear": "2025-2026",
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Belastingdienst (Wet IB 2001)",
    "officialUrl": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/overzicht_belastingtarieven/",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Amsterdam",
    "sources": [
      "Belastingdienst — Tarieven Box 1 2026 (35.75% up to EUR 38,883; 37.56% up to EUR 78,426; 49.50%) & 2025 (35.82% up to EUR 38,441; 37.48% up to EUR 76,817; 49.50%)",
      "Belastingdienst — Heffingskortingen 2026 (Algemene heffingskorting max EUR 3,115; Arbeidskorting max EUR 5,685) & 2025 (EUR 3,068; EUR 5,599)"
    ],
    "exclusions": [
      "Excludes employer pension premiums (pensioenpremie), employer Zvw health contribution, AOW-age reduced rates, and the 30% ruling"
    ],
    "assumptions": [
      "Under AOW state pension age, employment Box 1 income only, EUR rounded half-up to 2 decimal places (cents)"
    ]
  },
  "ruleSets": [
    {
      "id": "nl-box1-2025",
      "from": "2025-01-01",
      "toExclusive": "2026-01-01",
      "paramsRef": "nl2025"
    },
    {
      "id": "nl-box1-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "nl2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "period",
      "type": "enum",
      "options": [
        "monthly",
        "annual"
      ],
      "default": "monthly",
      "privacy": "public",
      "required": true
    },
    {
      "id": "grossInput",
      "type": "money",
      "min": "0",
      "max": "120000000",
      "default": "4000.00",
      "allowGrouping": true,
      "privacy": "private",
      "required": true
    },
    {
      "id": "vakMode",
      "type": "enum",
      "options": [
        "plus8",
        "incl8",
        "none"
      ],
      "default": "plus8",
      "privacy": "public",
      "required": true
    },
    {
      "id": "taxCredit",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "exactAnnual",
      "type": "money",
      "min": "0",
      "max": "120000000",
      "default": "0.00",
      "emptyValue": "0",
      "allowGrouping": true,
      "privacy": "private",
      "required": false
    }
  ],
  "presets": [
    {
      "id": "monthly-2500",
      "kind": "synthetic",
      "values": {
        "period": "monthly",
        "grossInput": "2500.00",
        "vakMode": "plus8",
        "taxCredit": true,
        "exactAnnual": "0.00"
      }
    },
    {
      "id": "monthly-3500",
      "kind": "synthetic",
      "values": {
        "period": "monthly",
        "grossInput": "3500.00",
        "vakMode": "plus8",
        "taxCredit": true,
        "exactAnnual": "0.00"
      }
    },
    {
      "id": "monthly-4500",
      "kind": "synthetic",
      "values": {
        "period": "monthly",
        "grossInput": "4500.00",
        "vakMode": "plus8",
        "taxCredit": true,
        "exactAnnual": "0.00"
      }
    },
    {
      "id": "monthly-6000",
      "kind": "synthetic",
      "values": {
        "period": "monthly",
        "grossInput": "6000.00",
        "vakMode": "plus8",
        "taxCredit": true,
        "exactAnnual": "0.00"
      }
    },
    {
      "id": "annual-35000",
      "kind": "synthetic",
      "values": {
        "period": "annual",
        "grossInput": "35000.00",
        "vakMode": "plus8",
        "taxCredit": true,
        "exactAnnual": "0.00"
      }
    },
    {
      "id": "annual-50000",
      "kind": "synthetic",
      "values": {
        "period": "annual",
        "grossInput": "50000.00",
        "vakMode": "plus8",
        "taxCredit": true,
        "exactAnnual": "0.00"
      }
    },
    {
      "id": "annual-65000",
      "kind": "synthetic",
      "values": {
        "period": "annual",
        "grossInput": "65000.00",
        "vakMode": "plus8",
        "taxCredit": true,
        "exactAnnual": "0.00"
      }
    },
    {
      "id": "annual-90000",
      "kind": "synthetic",
      "values": {
        "period": "annual",
        "grossInput": "90000.00",
        "vakMode": "plus8",
        "taxCredit": true,
        "exactAnnual": "0.00"
      }
    }
  ],
  "params": {
    "nl2026": {
      "maxMonthlyCents": "10000000",
      "maxAnnualCents": "120000000",
      "box1Tiers": [
        {
          "upTo": "38883",
          "rateNum": "35750"
        },
        {
          "upTo": "78426",
          "rateNum": "37560"
        },
        {
          "upTo": null,
          "rateNum": "49500"
        }
      ],
      "ahkMaxU": "31150000000",
      "ahkStartCents": "2973600",
      "ahkEndCents": "7842600",
      "ahkTaperRate": "6398",
      "akT1Cents": "1196500",
      "akR1": "8324",
      "akT2Cents": "2584500",
      "akBase2U": "9960000000",
      "akR2": "31009",
      "akT3Cents": "4559200",
      "akBase3U": "53000000000",
      "akR3": "1950",
      "akMaxU": "56850000000",
      "akT4Cents": "13292000",
      "akTaperRate": "6510"
    },
    "nl2025": {
      "maxMonthlyCents": "10000000",
      "maxAnnualCents": "120000000",
      "box1Tiers": [
        {
          "upTo": "38441",
          "rateNum": "35820"
        },
        {
          "upTo": "76817",
          "rateNum": "37480"
        },
        {
          "upTo": null,
          "rateNum": "49500"
        }
      ],
      "ahkMaxU": "30680000000",
      "ahkStartCents": "2840600",
      "ahkEndCents": "7681700",
      "ahkTaperRate": "6337",
      "akT1Cents": "1216900",
      "akR1": "8053",
      "akT2Cents": "2628800",
      "akBase2U": "9800000000",
      "akR2": "30030",
      "akT3Cents": "4307100",
      "akBase3U": "52200000000",
      "akR3": "2258",
      "akMaxU": "55990000000",
      "akT4Cents": "12907800",
      "akTaperRate": "6510"
    }
  },
  "nodes": [
    {
      "id": "isMonthly",
      "op": "logic.eq",
      "args": [
        "$in.period",
        {
          "literal": "monthly"
        }
      ]
    },
    {
      "id": "maxGrossForPeriod",
      "op": "logic.if",
      "args": [
        "$n.isMonthly",
        "$p.maxMonthlyCents",
        "$p.maxAnnualCents"
      ]
    },
    {
      "id": "checkedGrossCents",
      "op": "round.clamp",
      "args": [
        "$in.grossInput"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$n.maxGrossForPeriod",
      "errorField": "grossInput"
    },
    {
      "id": "monthlyTimes12Cents",
      "op": "math.mul",
      "args": [
        "$n.checkedGrossCents",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "exactAnnualPositive",
      "op": "logic.gt",
      "args": [
        "$in.exactAnnual",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "exactAnnualMonthlyDiv",
      "op": "math.divRound",
      "args": [
        "$in.exactAnnual",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "exactAnnualMatchesGross",
      "op": "logic.eq",
      "args": [
        "$n.exactAnnualMonthlyDiv",
        "$n.checkedGrossCents"
      ]
    },
    {
      "id": "useExactAnnual",
      "op": "logic.and",
      "args": [
        "$n.isMonthly",
        "$n.exactAnnualPositive",
        "$n.exactAnnualMatchesGross"
      ]
    },
    {
      "id": "monthlyAnnualInputCents",
      "op": "logic.if",
      "args": [
        "$n.useExactAnnual",
        "$in.exactAnnual",
        "$n.monthlyTimes12Cents"
      ]
    },
    {
      "id": "annualInputCents",
      "op": "logic.if",
      "args": [
        "$n.isMonthly",
        "$n.monthlyAnnualInputCents",
        "$n.checkedGrossCents"
      ]
    },
    {
      "id": "isPlus8",
      "op": "logic.eq",
      "args": [
        "$in.vakMode",
        {
          "literal": "plus8"
        }
      ]
    },
    {
      "id": "isIncl8",
      "op": "logic.eq",
      "args": [
        "$in.vakMode",
        {
          "literal": "incl8"
        }
      ]
    },
    {
      "id": "plus8VakCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualInputCents",
        {
          "int": "8"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "plus8TotalCents",
      "op": "math.add",
      "args": [
        "$n.annualInputCents",
        "$n.plus8VakCents"
      ]
    },
    {
      "id": "incl8BaseCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualInputCents",
        {
          "int": "100"
        },
        {
          "int": "108"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "incl8VakCents",
      "op": "math.sub",
      "args": [
        "$n.annualInputCents",
        "$n.incl8BaseCents"
      ]
    },
    {
      "id": "baseOrNoneCents",
      "op": "logic.if",
      "args": [
        "$n.isIncl8",
        "$n.incl8BaseCents",
        "$n.annualInputCents"
      ]
    },
    {
      "id": "baseAnnualGrossCents",
      "op": "logic.if",
      "args": [
        "$n.isPlus8",
        "$n.annualInputCents",
        "$n.baseOrNoneCents"
      ]
    },
    {
      "id": "vakInclOrNoneCents",
      "op": "logic.if",
      "args": [
        "$n.isIncl8",
        "$n.incl8VakCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "vakGrossCents",
      "op": "logic.if",
      "args": [
        "$n.isPlus8",
        "$n.plus8VakCents",
        "$n.vakInclOrNoneCents"
      ]
    },
    {
      "id": "totalAnnualGrossCents",
      "op": "math.add",
      "args": [
        "$n.baseAnnualGrossCents",
        "$n.vakGrossCents"
      ]
    },
    {
      "id": "marginalIncomeCents",
      "op": "math.add",
      "args": [
        "$n.totalAnnualGrossCents",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "base_grossTaxU",
      "op": "tier.progressive",
      "args": [
        "$n.baseAnnualGrossCents",
        "$p.box1Tiers"
      ],
      "thresholdScale": {
        "int": "100"
      },
      "rateDenominator": 1,
      "roundAt": "total",
      "errorField": "grossInput"
    },
    {
      "id": "base_ahkBelowEnd",
      "op": "logic.lt",
      "args": [
        "$n.baseAnnualGrossCents",
        "$p.ahkEndCents"
      ]
    },
    {
      "id": "base_ahkEligible",
      "op": "logic.and",
      "args": [
        "$in.taxCredit",
        "$n.base_ahkBelowEnd"
      ]
    },
    {
      "id": "base_ahkDeltaRaw",
      "op": "math.sub",
      "args": [
        "$n.baseAnnualGrossCents",
        "$p.ahkStartCents"
      ]
    },
    {
      "id": "base_ahkDeltaPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.base_ahkDeltaRaw"
      ]
    },
    {
      "id": "base_ahkTaperU",
      "op": "math.mul",
      "args": [
        "$n.base_ahkDeltaPos",
        "$p.ahkTaperRate"
      ]
    },
    {
      "id": "base_ahkAfterTaperU",
      "op": "math.sub",
      "args": [
        "$p.ahkMaxU",
        "$n.base_ahkTaperU"
      ]
    },
    {
      "id": "base_ahkPosU",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.base_ahkAfterTaperU"
      ]
    },
    {
      "id": "base_rawAhkU",
      "op": "logic.if",
      "args": [
        "$n.base_ahkEligible",
        "$n.base_ahkPosU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "base_akLeT1",
      "op": "logic.lte",
      "args": [
        "$n.baseAnnualGrossCents",
        "$p.akT1Cents"
      ]
    },
    {
      "id": "base_akLeT2",
      "op": "logic.lte",
      "args": [
        "$n.baseAnnualGrossCents",
        "$p.akT2Cents"
      ]
    },
    {
      "id": "base_akLeT3",
      "op": "logic.lte",
      "args": [
        "$n.baseAnnualGrossCents",
        "$p.akT3Cents"
      ]
    },
    {
      "id": "base_akLeT4",
      "op": "logic.lte",
      "args": [
        "$n.baseAnnualGrossCents",
        "$p.akT4Cents"
      ]
    },
    {
      "id": "base_akS1U",
      "op": "math.mul",
      "args": [
        "$n.baseAnnualGrossCents",
        "$p.akR1"
      ]
    },
    {
      "id": "base_akD2",
      "op": "math.sub",
      "args": [
        "$n.baseAnnualGrossCents",
        "$p.akT1Cents"
      ]
    },
    {
      "id": "base_akS2AddU",
      "op": "math.mul",
      "args": [
        "$n.base_akD2",
        "$p.akR2"
      ]
    },
    {
      "id": "base_akS2U",
      "op": "math.add",
      "args": [
        "$p.akBase2U",
        "$n.base_akS2AddU"
      ]
    },
    {
      "id": "base_akD3",
      "op": "math.sub",
      "args": [
        "$n.baseAnnualGrossCents",
        "$p.akT2Cents"
      ]
    },
    {
      "id": "base_akS3AddU",
      "op": "math.mul",
      "args": [
        "$n.base_akD3",
        "$p.akR3"
      ]
    },
    {
      "id": "base_akS3RawU",
      "op": "math.add",
      "args": [
        "$p.akBase3U",
        "$n.base_akS3AddU"
      ]
    },
    {
      "id": "base_akS3U",
      "op": "math.min",
      "args": [
        "$p.akMaxU",
        "$n.base_akS3RawU"
      ]
    },
    {
      "id": "base_akD4",
      "op": "math.sub",
      "args": [
        "$n.baseAnnualGrossCents",
        "$p.akT3Cents"
      ]
    },
    {
      "id": "base_akS4SubU",
      "op": "math.mul",
      "args": [
        "$n.base_akD4",
        "$p.akTaperRate"
      ]
    },
    {
      "id": "base_akS4RawU",
      "op": "math.sub",
      "args": [
        "$p.akMaxU",
        "$n.base_akS4SubU"
      ]
    },
    {
      "id": "base_akS4U",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.base_akS4RawU"
      ]
    },
    {
      "id": "base_akLow",
      "op": "logic.if",
      "args": [
        "$n.base_akLeT1",
        "$n.base_akS1U",
        "$n.base_akS2U"
      ]
    },
    {
      "id": "base_akTail",
      "op": "logic.if",
      "args": [
        "$n.base_akLeT4",
        "$n.base_akS4U",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "base_akHigh",
      "op": "logic.if",
      "args": [
        "$n.base_akLeT3",
        "$n.base_akS3U",
        "$n.base_akTail"
      ]
    },
    {
      "id": "base_akBaseU",
      "op": "logic.if",
      "args": [
        "$n.base_akLeT2",
        "$n.base_akLow",
        "$n.base_akHigh"
      ]
    },
    {
      "id": "base_rawAkU",
      "op": "logic.if",
      "args": [
        "$in.taxCredit",
        "$n.base_akBaseU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "base_rawTotalCreditsU",
      "op": "math.add",
      "args": [
        "$n.base_rawAhkU",
        "$n.base_rawAkU"
      ]
    },
    {
      "id": "base_appliedCreditsU",
      "op": "math.min",
      "args": [
        "$n.base_grossTaxU",
        "$n.base_rawTotalCreditsU"
      ]
    },
    {
      "id": "base_hasCredits",
      "op": "logic.gt",
      "args": [
        "$n.base_rawTotalCreditsU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "base_safeCreditDen",
      "op": "logic.if",
      "args": [
        "$n.base_hasCredits",
        "$n.base_rawTotalCreditsU",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "base_appliedAhkRatioU",
      "op": "math.mulDivRound",
      "args": [
        "$n.base_rawAhkU",
        "$n.base_appliedCreditsU",
        "$n.base_safeCreditDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "base_appliedAhkU",
      "op": "logic.if",
      "args": [
        "$n.base_hasCredits",
        "$n.base_appliedAhkRatioU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "base_appliedAkU",
      "op": "math.sub",
      "args": [
        "$n.base_appliedCreditsU",
        "$n.base_appliedAhkU"
      ]
    },
    {
      "id": "base_netTaxU",
      "op": "math.sub",
      "args": [
        "$n.base_grossTaxU",
        "$n.base_appliedCreditsU"
      ]
    },
    {
      "id": "base_netTaxCents",
      "op": "math.divRound",
      "args": [
        "$n.base_netTaxU",
        {
          "int": "100000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "base_netAnnualCents",
      "op": "math.sub",
      "args": [
        "$n.baseAnnualGrossCents",
        "$n.base_netTaxCents"
      ]
    },
    {
      "id": "tot_grossTaxU",
      "op": "tier.progressive",
      "args": [
        "$n.totalAnnualGrossCents",
        "$p.box1Tiers"
      ],
      "thresholdScale": {
        "int": "100"
      },
      "rateDenominator": 1,
      "roundAt": "total",
      "errorField": "grossInput"
    },
    {
      "id": "tot_ahkBelowEnd",
      "op": "logic.lt",
      "args": [
        "$n.totalAnnualGrossCents",
        "$p.ahkEndCents"
      ]
    },
    {
      "id": "tot_ahkEligible",
      "op": "logic.and",
      "args": [
        "$in.taxCredit",
        "$n.tot_ahkBelowEnd"
      ]
    },
    {
      "id": "tot_ahkDeltaRaw",
      "op": "math.sub",
      "args": [
        "$n.totalAnnualGrossCents",
        "$p.ahkStartCents"
      ]
    },
    {
      "id": "tot_ahkDeltaPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.tot_ahkDeltaRaw"
      ]
    },
    {
      "id": "tot_ahkTaperU",
      "op": "math.mul",
      "args": [
        "$n.tot_ahkDeltaPos",
        "$p.ahkTaperRate"
      ]
    },
    {
      "id": "tot_ahkAfterTaperU",
      "op": "math.sub",
      "args": [
        "$p.ahkMaxU",
        "$n.tot_ahkTaperU"
      ]
    },
    {
      "id": "tot_ahkPosU",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.tot_ahkAfterTaperU"
      ]
    },
    {
      "id": "tot_rawAhkU",
      "op": "logic.if",
      "args": [
        "$n.tot_ahkEligible",
        "$n.tot_ahkPosU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "tot_akLeT1",
      "op": "logic.lte",
      "args": [
        "$n.totalAnnualGrossCents",
        "$p.akT1Cents"
      ]
    },
    {
      "id": "tot_akLeT2",
      "op": "logic.lte",
      "args": [
        "$n.totalAnnualGrossCents",
        "$p.akT2Cents"
      ]
    },
    {
      "id": "tot_akLeT3",
      "op": "logic.lte",
      "args": [
        "$n.totalAnnualGrossCents",
        "$p.akT3Cents"
      ]
    },
    {
      "id": "tot_akLeT4",
      "op": "logic.lte",
      "args": [
        "$n.totalAnnualGrossCents",
        "$p.akT4Cents"
      ]
    },
    {
      "id": "tot_akS1U",
      "op": "math.mul",
      "args": [
        "$n.totalAnnualGrossCents",
        "$p.akR1"
      ]
    },
    {
      "id": "tot_akD2",
      "op": "math.sub",
      "args": [
        "$n.totalAnnualGrossCents",
        "$p.akT1Cents"
      ]
    },
    {
      "id": "tot_akS2AddU",
      "op": "math.mul",
      "args": [
        "$n.tot_akD2",
        "$p.akR2"
      ]
    },
    {
      "id": "tot_akS2U",
      "op": "math.add",
      "args": [
        "$p.akBase2U",
        "$n.tot_akS2AddU"
      ]
    },
    {
      "id": "tot_akD3",
      "op": "math.sub",
      "args": [
        "$n.totalAnnualGrossCents",
        "$p.akT2Cents"
      ]
    },
    {
      "id": "tot_akS3AddU",
      "op": "math.mul",
      "args": [
        "$n.tot_akD3",
        "$p.akR3"
      ]
    },
    {
      "id": "tot_akS3RawU",
      "op": "math.add",
      "args": [
        "$p.akBase3U",
        "$n.tot_akS3AddU"
      ]
    },
    {
      "id": "tot_akS3U",
      "op": "math.min",
      "args": [
        "$p.akMaxU",
        "$n.tot_akS3RawU"
      ]
    },
    {
      "id": "tot_akD4",
      "op": "math.sub",
      "args": [
        "$n.totalAnnualGrossCents",
        "$p.akT3Cents"
      ]
    },
    {
      "id": "tot_akS4SubU",
      "op": "math.mul",
      "args": [
        "$n.tot_akD4",
        "$p.akTaperRate"
      ]
    },
    {
      "id": "tot_akS4RawU",
      "op": "math.sub",
      "args": [
        "$p.akMaxU",
        "$n.tot_akS4SubU"
      ]
    },
    {
      "id": "tot_akS4U",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.tot_akS4RawU"
      ]
    },
    {
      "id": "tot_akLow",
      "op": "logic.if",
      "args": [
        "$n.tot_akLeT1",
        "$n.tot_akS1U",
        "$n.tot_akS2U"
      ]
    },
    {
      "id": "tot_akTail",
      "op": "logic.if",
      "args": [
        "$n.tot_akLeT4",
        "$n.tot_akS4U",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "tot_akHigh",
      "op": "logic.if",
      "args": [
        "$n.tot_akLeT3",
        "$n.tot_akS3U",
        "$n.tot_akTail"
      ]
    },
    {
      "id": "tot_akBaseU",
      "op": "logic.if",
      "args": [
        "$n.tot_akLeT2",
        "$n.tot_akLow",
        "$n.tot_akHigh"
      ]
    },
    {
      "id": "tot_rawAkU",
      "op": "logic.if",
      "args": [
        "$in.taxCredit",
        "$n.tot_akBaseU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "tot_rawTotalCreditsU",
      "op": "math.add",
      "args": [
        "$n.tot_rawAhkU",
        "$n.tot_rawAkU"
      ]
    },
    {
      "id": "tot_appliedCreditsU",
      "op": "math.min",
      "args": [
        "$n.tot_grossTaxU",
        "$n.tot_rawTotalCreditsU"
      ]
    },
    {
      "id": "tot_hasCredits",
      "op": "logic.gt",
      "args": [
        "$n.tot_rawTotalCreditsU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "tot_safeCreditDen",
      "op": "logic.if",
      "args": [
        "$n.tot_hasCredits",
        "$n.tot_rawTotalCreditsU",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "tot_appliedAhkRatioU",
      "op": "math.mulDivRound",
      "args": [
        "$n.tot_rawAhkU",
        "$n.tot_appliedCreditsU",
        "$n.tot_safeCreditDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "tot_appliedAhkU",
      "op": "logic.if",
      "args": [
        "$n.tot_hasCredits",
        "$n.tot_appliedAhkRatioU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "tot_appliedAkU",
      "op": "math.sub",
      "args": [
        "$n.tot_appliedCreditsU",
        "$n.tot_appliedAhkU"
      ]
    },
    {
      "id": "tot_netTaxU",
      "op": "math.sub",
      "args": [
        "$n.tot_grossTaxU",
        "$n.tot_appliedCreditsU"
      ]
    },
    {
      "id": "tot_netTaxCents",
      "op": "math.divRound",
      "args": [
        "$n.tot_netTaxU",
        {
          "int": "100000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "tot_netAnnualCents",
      "op": "math.sub",
      "args": [
        "$n.totalAnnualGrossCents",
        "$n.tot_netTaxCents"
      ]
    },
    {
      "id": "marg_grossTaxU",
      "op": "tier.progressive",
      "args": [
        "$n.marginalIncomeCents",
        "$p.box1Tiers"
      ],
      "thresholdScale": {
        "int": "100"
      },
      "rateDenominator": 1,
      "roundAt": "total",
      "errorField": "grossInput"
    },
    {
      "id": "marg_ahkBelowEnd",
      "op": "logic.lt",
      "args": [
        "$n.marginalIncomeCents",
        "$p.ahkEndCents"
      ]
    },
    {
      "id": "marg_ahkEligible",
      "op": "logic.and",
      "args": [
        "$in.taxCredit",
        "$n.marg_ahkBelowEnd"
      ]
    },
    {
      "id": "marg_ahkDeltaRaw",
      "op": "math.sub",
      "args": [
        "$n.marginalIncomeCents",
        "$p.ahkStartCents"
      ]
    },
    {
      "id": "marg_ahkDeltaPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.marg_ahkDeltaRaw"
      ]
    },
    {
      "id": "marg_ahkTaperU",
      "op": "math.mul",
      "args": [
        "$n.marg_ahkDeltaPos",
        "$p.ahkTaperRate"
      ]
    },
    {
      "id": "marg_ahkAfterTaperU",
      "op": "math.sub",
      "args": [
        "$p.ahkMaxU",
        "$n.marg_ahkTaperU"
      ]
    },
    {
      "id": "marg_ahkPosU",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.marg_ahkAfterTaperU"
      ]
    },
    {
      "id": "marg_rawAhkU",
      "op": "logic.if",
      "args": [
        "$n.marg_ahkEligible",
        "$n.marg_ahkPosU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "marg_akLeT1",
      "op": "logic.lte",
      "args": [
        "$n.marginalIncomeCents",
        "$p.akT1Cents"
      ]
    },
    {
      "id": "marg_akLeT2",
      "op": "logic.lte",
      "args": [
        "$n.marginalIncomeCents",
        "$p.akT2Cents"
      ]
    },
    {
      "id": "marg_akLeT3",
      "op": "logic.lte",
      "args": [
        "$n.marginalIncomeCents",
        "$p.akT3Cents"
      ]
    },
    {
      "id": "marg_akLeT4",
      "op": "logic.lte",
      "args": [
        "$n.marginalIncomeCents",
        "$p.akT4Cents"
      ]
    },
    {
      "id": "marg_akS1U",
      "op": "math.mul",
      "args": [
        "$n.marginalIncomeCents",
        "$p.akR1"
      ]
    },
    {
      "id": "marg_akD2",
      "op": "math.sub",
      "args": [
        "$n.marginalIncomeCents",
        "$p.akT1Cents"
      ]
    },
    {
      "id": "marg_akS2AddU",
      "op": "math.mul",
      "args": [
        "$n.marg_akD2",
        "$p.akR2"
      ]
    },
    {
      "id": "marg_akS2U",
      "op": "math.add",
      "args": [
        "$p.akBase2U",
        "$n.marg_akS2AddU"
      ]
    },
    {
      "id": "marg_akD3",
      "op": "math.sub",
      "args": [
        "$n.marginalIncomeCents",
        "$p.akT2Cents"
      ]
    },
    {
      "id": "marg_akS3AddU",
      "op": "math.mul",
      "args": [
        "$n.marg_akD3",
        "$p.akR3"
      ]
    },
    {
      "id": "marg_akS3RawU",
      "op": "math.add",
      "args": [
        "$p.akBase3U",
        "$n.marg_akS3AddU"
      ]
    },
    {
      "id": "marg_akS3U",
      "op": "math.min",
      "args": [
        "$p.akMaxU",
        "$n.marg_akS3RawU"
      ]
    },
    {
      "id": "marg_akD4",
      "op": "math.sub",
      "args": [
        "$n.marginalIncomeCents",
        "$p.akT3Cents"
      ]
    },
    {
      "id": "marg_akS4SubU",
      "op": "math.mul",
      "args": [
        "$n.marg_akD4",
        "$p.akTaperRate"
      ]
    },
    {
      "id": "marg_akS4RawU",
      "op": "math.sub",
      "args": [
        "$p.akMaxU",
        "$n.marg_akS4SubU"
      ]
    },
    {
      "id": "marg_akS4U",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.marg_akS4RawU"
      ]
    },
    {
      "id": "marg_akLow",
      "op": "logic.if",
      "args": [
        "$n.marg_akLeT1",
        "$n.marg_akS1U",
        "$n.marg_akS2U"
      ]
    },
    {
      "id": "marg_akTail",
      "op": "logic.if",
      "args": [
        "$n.marg_akLeT4",
        "$n.marg_akS4U",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "marg_akHigh",
      "op": "logic.if",
      "args": [
        "$n.marg_akLeT3",
        "$n.marg_akS3U",
        "$n.marg_akTail"
      ]
    },
    {
      "id": "marg_akBaseU",
      "op": "logic.if",
      "args": [
        "$n.marg_akLeT2",
        "$n.marg_akLow",
        "$n.marg_akHigh"
      ]
    },
    {
      "id": "marg_rawAkU",
      "op": "logic.if",
      "args": [
        "$in.taxCredit",
        "$n.marg_akBaseU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "marg_rawTotalCreditsU",
      "op": "math.add",
      "args": [
        "$n.marg_rawAhkU",
        "$n.marg_rawAkU"
      ]
    },
    {
      "id": "marg_appliedCreditsU",
      "op": "math.min",
      "args": [
        "$n.marg_grossTaxU",
        "$n.marg_rawTotalCreditsU"
      ]
    },
    {
      "id": "marg_hasCredits",
      "op": "logic.gt",
      "args": [
        "$n.marg_rawTotalCreditsU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "marg_safeCreditDen",
      "op": "logic.if",
      "args": [
        "$n.marg_hasCredits",
        "$n.marg_rawTotalCreditsU",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "marg_appliedAhkRatioU",
      "op": "math.mulDivRound",
      "args": [
        "$n.marg_rawAhkU",
        "$n.marg_appliedCreditsU",
        "$n.marg_safeCreditDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "marg_appliedAhkU",
      "op": "logic.if",
      "args": [
        "$n.marg_hasCredits",
        "$n.marg_appliedAhkRatioU",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "marg_appliedAkU",
      "op": "math.sub",
      "args": [
        "$n.marg_appliedCreditsU",
        "$n.marg_appliedAhkU"
      ]
    },
    {
      "id": "marg_netTaxU",
      "op": "math.sub",
      "args": [
        "$n.marg_grossTaxU",
        "$n.marg_appliedCreditsU"
      ]
    },
    {
      "id": "marg_netTaxCents",
      "op": "math.divRound",
      "args": [
        "$n.marg_netTaxU",
        {
          "int": "100000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "marg_netAnnualCents",
      "op": "math.sub",
      "args": [
        "$n.marginalIncomeCents",
        "$n.marg_netTaxCents"
      ]
    },
    {
      "id": "monthlyGrossCents",
      "op": "math.divRound",
      "args": [
        "$n.baseAnnualGrossCents",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "monthlyNetCents",
      "op": "math.divRound",
      "args": [
        "$n.base_netAnnualCents",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "vakNetRawCents",
      "op": "math.sub",
      "args": [
        "$n.tot_netAnnualCents",
        "$n.base_netAnnualCents"
      ]
    },
    {
      "id": "vakNetCents",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.vakNetRawCents"
      ]
    },
    {
      "id": "vakTaxRawCents",
      "op": "math.sub",
      "args": [
        "$n.vakGrossCents",
        "$n.vakNetCents"
      ]
    },
    {
      "id": "vakTaxCents",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.vakTaxRawCents"
      ]
    },
    {
      "id": "hasVakGross",
      "op": "logic.gt",
      "args": [
        "$n.vakGrossCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "safeVakDen",
      "op": "logic.if",
      "args": [
        "$n.hasVakGross",
        "$n.vakGrossCents",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "vakMarginalBpsRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.vakTaxCents",
        {
          "int": "10000"
        },
        "$n.safeVakDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "vakMarginalBps",
      "op": "logic.if",
      "args": [
        "$n.hasVakGross",
        "$n.vakMarginalBpsRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "hasTotalGross",
      "op": "logic.gt",
      "args": [
        "$n.totalAnnualGrossCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "safeGrossDen10",
      "op": "math.mul",
      "args": [
        "$n.totalAnnualGrossCents",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "safeGrossDen",
      "op": "logic.if",
      "args": [
        "$n.hasTotalGross",
        "$n.safeGrossDen10",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "effBpsRaw",
      "op": "math.divRound",
      "args": [
        "$n.tot_netTaxU",
        "$n.safeGrossDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveTaxBps",
      "op": "logic.if",
      "args": [
        "$n.hasTotalGross",
        "$n.effBpsRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "margDiffU",
      "op": "math.sub",
      "args": [
        "$n.marg_netTaxU",
        "$n.tot_netTaxU"
      ]
    },
    {
      "id": "margDiffNonNegU",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.margDiffU"
      ]
    },
    {
      "id": "margBpsRaw",
      "op": "math.divRound",
      "args": [
        "$n.margDiffNonNegU",
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "marginalRateBps",
      "op": "math.min",
      "args": [
        {
          "int": "10000"
        },
        "$n.margBpsRaw"
      ]
    },
    {
      "id": "grossBox1TaxCents",
      "op": "math.divRound",
      "args": [
        "$n.tot_grossTaxU",
        {
          "int": "100000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rawAhkCents",
      "op": "math.divRound",
      "args": [
        "$n.tot_rawAhkU",
        {
          "int": "100000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rawAkCents",
      "op": "math.divRound",
      "args": [
        "$n.tot_rawAkU",
        {
          "int": "100000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ahkCents",
      "op": "math.divRound",
      "args": [
        "$n.tot_appliedAhkU",
        {
          "int": "100000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "totalCreditsCents",
      "op": "math.divRound",
      "args": [
        "$n.tot_appliedCreditsU",
        {
          "int": "100000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "akCents",
      "op": "math.sub",
      "args": [
        "$n.totalCreditsCents",
        "$n.ahkCents"
      ]
    }
  ],
  "outputs": [
    {
      "id": "baseAnnualGrossEur",
      "ref": "$n.baseAnnualGrossCents",
      "type": "money"
    },
    {
      "id": "vakGrossEur",
      "ref": "$n.vakGrossCents",
      "type": "money"
    },
    {
      "id": "totalAnnualGrossEur",
      "ref": "$n.totalAnnualGrossCents",
      "type": "money"
    },
    {
      "id": "monthlyGrossEur",
      "ref": "$n.monthlyGrossCents",
      "type": "money"
    },
    {
      "id": "monthlyNetEur",
      "ref": "$n.monthlyNetCents",
      "type": "money"
    },
    {
      "id": "vakNetEur",
      "ref": "$n.vakNetCents",
      "type": "money"
    },
    {
      "id": "vakTaxEur",
      "ref": "$n.vakTaxCents",
      "type": "money"
    },
    {
      "id": "vakMarginalBps",
      "ref": "$n.vakMarginalBps",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "effectiveTaxBps",
      "ref": "$n.effectiveTaxBps",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "marginalRateBps",
      "ref": "$n.marginalRateBps",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "grossBox1TaxEur",
      "ref": "$n.grossBox1TaxCents",
      "type": "money"
    },
    {
      "id": "rawAhkEur",
      "ref": "$n.rawAhkCents",
      "type": "money"
    },
    {
      "id": "rawAkEur",
      "ref": "$n.rawAkCents",
      "type": "money"
    },
    {
      "id": "ahkEur",
      "ref": "$n.ahkCents",
      "type": "money"
    },
    {
      "id": "akEur",
      "ref": "$n.akCents",
      "type": "money"
    },
    {
      "id": "totalCreditsEur",
      "ref": "$n.totalCreditsCents",
      "type": "money"
    },
    {
      "id": "netTaxEur",
      "ref": "$n.tot_netTaxCents",
      "type": "money"
    },
    {
      "id": "netAnnualEur",
      "ref": "$n.tot_netAnnualCents",
      "type": "money"
    },
    {
      "id": "baseNetAnnualEur",
      "ref": "$n.base_netAnnualCents",
      "type": "money"
    },
    {
      "id": "baseNetTaxEur",
      "ref": "$n.base_netTaxCents",
      "type": "money"
    },
    {
      "id": "bracketSlices",
      "ref": "$n.tot_grossTaxU.breakdown",
      "type": "breakdown"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "kpi",
        "refs": [
          "monthlyNetEur",
          "vakNetEur",
          "netAnnualEur",
          "marginalRateBps"
        ]
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "chart"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "NL-2026-SPOT-1-BRACKET1-TOP",
      "NL-2026-SPOT-2-BRACKET2-TOP",
      "NL-2026-SPOT-3-100K",
      "NL-2026-SPOT-4-140K",
      "NL-2026-SPOT-5-AK-PEAK-45592",
      "NL-2026-ZERO-INCOME",
      "NL-2026-LOW-INCOME-CREDIT-CAP",
      "NL-2026-AK-SEG1-T1-11965",
      "NL-2026-AK-SEG2-T2-25845",
      "NL-2026-AK-PHASEOUT-END-132920",
      "NL-2026-MONTHLY-4000-PLUS8",
      "NL-2026-ANNUAL-54000-INCL8",
      "NL-2026-NO-TAX-CREDIT-50K",
      "NL-2026-EXACT-ANNUAL-ROUNDTRIP-50K",
      "NL-2025-ANNUAL-60K-NONE",
      "NL-2025-BRACKET1-TOP-38441",
      "NL-2025-AK-PEAK-43071",
      "NL-2025-HIGH-150K"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": false,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));

'use strict';

// (A)-class Netherlands-specific app: UI supports Dutch (nl) + English (en).
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "NL Bruto-Netto",
    "regionBadge": "NL Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Rules",
    "close": "Close",
    "share": "Share",
    "shareCopied": "Link copied.",
    "shareFailed": "Unable to share or copy the link.",
    "heroLabel": "Net monthly salary",
    "perMonthSuffix": "/ mo",
    "effBadge": "{year} · Eff. {eff}%",
    "vakNetLabel": "Net Vakantiegeld (May)",
    "vakTaxNote": "8% · ~{pct}% tax",
    "vakNoneNote": "0% excluded",
    "annualNetLabel": "Annual net total",
    "marginalLabel": "Marginal rate",
    "marginalNote": "incl. credit taper",
    "periodLabel": "Input basis",
    "periodMonthly": "Monthly gross",
    "periodAnnual": "Annual gross",
    "grossLabelMonthly": "Gross monthly salary (EUR)",
    "grossLabelAnnual": "Gross annual salary (EUR)",
    "vakLabel": "8% Vakantiegeld (holiday allowance)",
    "vakPlus8": "+ 8% on top",
    "vakIncl8": "Incl. 8%",
    "vakNone": "0% None",
    "yearLabel": "Tax year",
    "chartTitle": "Box 1 Annual Split",
    "legendNet": "Net take-home",
    "legendTax": "Box 1 tax (net)",
    "legendSaved": "Credits saved",
    "bracketSummary": "B1 {b1} · B2 {b2} · B3 {b3}",
    "bdBaseGross": "Base annual gross (12x)",
    "bdVakGross": "8% Vakantiegeld gross",
    "bdVakNet": "Est. Vakantiegeld net",
    "bdTotalGross": "Total annual gross",
    "bdBox1Tax": "Box 1 tax (before credits)",
    "bdAhk": "Algemene heffingskorting",
    "bdAk": "Arbeidskorting",
    "bdTotalTax": "Total income tax & NI",
    "bdTotalNet": "Annual net take-home",
    "copySummary": "Copy summary",
    "reset": "Reset",
    "copied": "Summary copied to clipboard.",
    "copyFallback": "Copy failed. Please select and copy from screen.",
    "resetDone": "Inputs reset.",
    "undo": "Undo",
    "disclaimerShort": "Local estimate only (Netherlands Box 1, 2025–2026). Not official tax, legal, or financial advice; excludes employer pension, Zvw, and 30% ruling.",
    "reviewDueWarning": "Scheduled statutory review due ({date}). Calculations remain open using 2025–2026 Belastingdienst constants; verify current rates before filing.",
    "creditHeading": "Loonheffingskorting (Tax Credits)",
    "creditOn": "Applied (Main job — standard)",
    "creditOff": "Not applied (2nd job / no credits)",
    "creditNote": "Applies Algemene Heffingskorting and Arbeidskorting. Turn off when estimating a second job where your primary employer already claims your tax credits.",
    "regionHeading": "Applicable Region & Official Constants",
    "regionNotice": "Built strictly for the Netherlands (NL) under Box 1 rules (under AOW state pension age). Uses official 2025 & 2026 Belastingdienst Box 1 brackets (2026: 35.75% up to €38,883 / 37.56% up to €78,426 / 49.50%; 2025: 35.82% / 37.48% / 49.50%), Algemene Heffingskorting, Arbeidskorting, and statutory 8% Vakantiegeld. For local estimation reference only — not official legal, tax, or financial advice.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "NL Bruto-Netto ({year})\nGross: {grossTotal} ({vakMode})\nMonthly net: {monthlyNet} · Vakantiegeld net: {vakNet}\nAnnual net: {annualNet} (Eff. {eff}% · Marg. {marg}%)"
  },
  "nl": {
    "name": "Nederlands",
    "appTitle": "NL Bruto-Netto",
    "regionBadge": "Alleen NL",
    "language": "Taal",
    "auto": "Automatisch",
    "help": "Uitleg & Tarieven",
    "close": "Sluiten",
    "share": "Delen",
    "shareCopied": "Link gekopieerd.",
    "shareFailed": "Delen of kopiëren van de link is mislukt.",
    "heroLabel": "Netto maandsalaris",
    "perMonthSuffix": "/ mnd",
    "effBadge": "{year} · Eff. {eff}%",
    "vakNetLabel": "Netto vakantiegeld (mei)",
    "vakTaxNote": "8% · ~{pct}% belasting",
    "vakNoneNote": "0% uitgesloten",
    "annualNetLabel": "Netto jaarsalaris",
    "marginalLabel": "Marginaal tarief",
    "marginalNote": "incl. afbouw kortingen",
    "periodLabel": "Invoerbasis",
    "periodMonthly": "Bruto per maand",
    "periodAnnual": "Bruto per jaar",
    "grossLabelMonthly": "Bruto maandsalaris (EUR)",
    "grossLabelAnnual": "Bruto jaarsalaris (EUR)",
    "vakLabel": "8% Vakantiegeld",
    "vakPlus8": "+ 8% erbovenop",
    "vakIncl8": "Incl. 8%",
    "vakNone": "0% Geen",
    "yearLabel": "Belastingjaar",
    "chartTitle": "Box 1 Jaarverdeling",
    "legendNet": "Netto salaris",
    "legendTax": "Box 1 belasting (netto)",
    "legendSaved": "Bespaard door kortingen",
    "bracketSummary": "S1 {b1} · S2 {b2} · S3 {b3}",
    "bdBaseGross": "Basis bruto per jaar (12x)",
    "bdVakGross": "8% Vakantiegeld bruto",
    "bdVakNet": "Geschat vakantiegeld netto",
    "bdTotalGross": "Totaal bruto jaarsalaris",
    "bdBox1Tax": "Box 1 belasting (vóór kortingen)",
    "bdAhk": "Algemene heffingskorting",
    "bdAk": "Arbeidskorting",
    "bdTotalTax": "Totale inkomstenbelasting",
    "bdTotalNet": "Netto jaarsalaris",
    "copySummary": "Overzicht kopiëren",
    "reset": "Herstellen",
    "copied": "Overzicht gekopieerd.",
    "copyFallback": "Kopiëren mislukt. Selecteer en kopieer de bedragen handmatig.",
    "resetDone": "Invoer hersteld.",
    "undo": "Ongedaan maken",
    "disclaimerShort": "Alleen voor lokale indicatie (Nederland Box 1, 2025–2026). Geen officieel fiscaal, juridisch of financieel advies; exclusief pensioenpremie, Zvw en 30%-regeling.",
    "reviewDueWarning": "Geplande tariefcontrole verlopen op {date}. De berekening blijft open op basis van Belastingdienst 2025–2026; controleer actuele tarieven.",
    "creditHeading": "Loonheffingskorting",
    "creditOn": "Toegepast (Hoofdbaan — standaard)",
    "creditOff": "Niet toegepast (2e baan / zonder korting)",
    "creditNote": "Past algemene heffingskorting en arbeidskorting toe. Zet uit bij een tweede baan als je hoofdwerkgever de loonheffingskorting al toepast.",
    "regionHeading": "Toepassingsgebied & Officiële Bronnen",
    "regionNotice": "Uitsluitend ontworpen voor Nederland (NL) op basis van Box 1 (jonger dan de AOW-leeftijd). Gebruikt officiële Belastingdienst-tarieven 2025 & 2026 (2026: 35,75% t/m €38.883 / 37,56% t/m €78.426 / 49,50%; 2025: 35,82% / 37,48% / 49,50%), algemene heffingskorting, arbeidskorting en 8% vakantiegeld. Alleen ter lokale indicatie — geen officieel fiscaal of juridisch advies.",
    "pastTitle": "Versiegeschiedenis",
    "pastCurrent": "Huidige versie",
    "pastHint": "Open een vaste versie in een nieuw tabblad met aparte instellingen, of download het HTML-bestand. Je huidige app blijft ongewijzigd.",
    "openPast": "Openen",
    "savePast": "Downloaden",
    "pastAll": "Alle versies tonen",
    "pastLoading": "Laden…",
    "pastEmpty": "Geen oudere versies beschikbaar.",
    "pastUnavailable": "Maak verbinding met internet en open versiegeschiedenis opnieuw.",
    "installApple": "Tik in Safari op Deel → Zet op beginscherm → Voeg toe.",
    "installAndroid": "Open in Chrome het menu ⋮ en kies App installeren of Toevoegen aan startscherm.",
    "download": "Offline HTML downloaden",
    "browserUpdates": "Je browser controleert bij het openen van deze pagina op updates.",
    "updates": "Tik op “Controleren op updates en installeren” om deze geïnstalleerde app bij te werken. De nieuwe versie wordt actief bij de volgende keer openen.",
    "downloadHelp": "Sla de huidige versie op als offline HTML-bestand. Dit werkt de geïnstalleerde app niet bij. Download opnieuw voor een nieuwere versie.",
    "fixedVersion": "Dit HTML-bestand werkt zichzelf nooit bij, ook niet online. Download opnieuw voor een nieuwere versie.",
    "author": "TaiOne klinkt als Taiwan. Als deze kleine tools je dag iets makkelijker maken, hoop ik dat ze Taiwan iets dichter bij je hart brengen.",
    "moreApps": "Meer apps van TaiOne ↗",
    "moreAppsAria": "Meer apps van TaiOne (opent in nieuw tabblad)",
    "feedback": "Probleem melden / suggestie / wens",
    "checkUpdate": "Controleren op updates en installeren",
    "checking": "Controleren…",
    "latest": "Je hebt al de nieuwste versie.",
    "updated": "Update opgeslagen. Wordt toegepast bij opnieuw openen.",
    "updateFailed": "Update mislukt. Probeer opnieuw wanneer je online bent.",
    "summaryTemplate": "NL Bruto-Netto ({year})\nBruto: {grossTotal} ({vakMode})\nNetto per maand: {monthlyNet} · Vakantiegeld netto: {vakNet}\nNetto per jaar: {annualNet} (Eff. {eff}% · Marg. {marg}%)"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _t = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _t.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _t.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };

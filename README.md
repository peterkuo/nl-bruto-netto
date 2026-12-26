# NL Bruto-Netto Salary (`nl-bruto-netto`)

**Live App**: https://peterkuo.github.io/nl-bruto-netto/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable gross-to-net salary calculator for the Netherlands (`NL` region only). Computes Box 1 income tax & national insurance, **Algemene Heffingskorting**, **Arbeidskorting**, and the **8% Vakantiegeld** (May holiday allowance) net payout using 2025–2026 Belastingdienst constants.

> **Disclaimer**: For local estimation reference only — not official tax, legal, or financial advice. Models Netherlands Box 1 (under AOW state pension age) brackets and tax credits for 2025 and 2026; excludes employer pension premiums, Zvw, and the 30% ruling.

## Features

- **Monthly & Annual Net Breakdown**: Enter monthly or annual gross salary (EUR) with quick presets and see regular monthly net salary, May 8% Vakantiegeld net payout (including marginal tax taper effect), annual net total, effective tax rate, and marginal rate.
- **8% Vakantiegeld Modes**: Switch between `+ 8% on top` (standard contract quote excl. holiday allowance), `Incl. 8%` (annual total including holiday allowance), or `0% None`.
- **2025 & 2026 Official Box 1 Constants**: Toggle between 2026 (35.75% / 37.56% / 49.50%) and 2025 (35.82% / 37.48% / 49.50%) Belastingdienst brackets and credit phase-outs, plus optional Loonheffingskorting toggle in Help (`?`).
- **100% Local & Offline**: All inputs and preferences stay in browser `localStorage` on your device. Zero tracking of inputs, zero runtime CDN dependencies.
- **Languages**: Supports Dutch (`nl`) and English (`en`) UI per `(A)`-class region-specific rules (`NL`), with unsupported primary browser languages falling back to English.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/nl-bruto-netto/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)

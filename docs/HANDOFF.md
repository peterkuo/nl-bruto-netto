# nl-bruto-netto 接手紀錄

## 專案定位與地區標記
- **產品名稱**：荷蘭 Bruto→Netto 薪資實領（NL Bruto-Netto Salary）
- **Slug / Repo**：`nl-bruto-netto` / `peterkuo/nl-bruto-netto`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`NL`**（公開清單 `webApps` 標記 `data-region="NL"`）。
- **語系政策**：Beta 期產品內文 UI 支援 `nl` + `en`（其餘首選語系回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並附荷蘭地區標示。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，僅保留 `#moreApps` 與 `#feedback` 外部白名單連結，含完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nl-bruto-netto --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nl-bruto-netto
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **本機狀態**：已完成 `git init -b main` 與首版乾淨本機提交（`v001 · Beta`）。
- **待辦交接**：**待 GH 發布員統一建倉（`peterkuo/nl-bruto-netto`）、推送 `origin/main`、啟用 GitHub Pages 與投遞 `directory-queue`（標記 `data-region="NL"`、`Beta`）**。
- **Local 測試清單**：已透過 `catalog.mjs --add nl-bruto-netto "NL Bruto-Netto Salary"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `180/192/512` PNG 圖示）
- `node tools/prepare-preview.mjs`：PASS（`v001`，同步產出 `offline.html`）
- `node --test tools/verify.mjs`：PASS（全數通過，含 2025–2026 Box 1 級距、Algemene Heffingskorting、Arbeidskorting、8% Vakantiegeld 與稅額抵減數學測試、`nl`+`en` 語系回退、18 語系 `directory-names.json`、雙導流白名單與 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nl-bruto-netto --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nl-bruto-netto`：PASS（desktop + mobile 0 錯誤、0 溢位、全可見按鈕與 `file://offline.html` 互動正常）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 模型依據 Belastingdienst 官方 2025 & 2026（未達 AOW 年齡）常數：
  - **2026**：Box 1 級距 `35.75%`（≤ €38,883）／`37.56%`（€38,883–€78,426）／`49.50%`（> €78,426）；Algemene Heffingskorting 上限 €3,115（€29,736 起以 `6.398%` 遞減至 €78,426 歸零）；Arbeidskorting 上限 €5,685（€45,592 起以 `6.510%` 遞減至 €132,920 歸零）。
  - **2025**：Box 1 級距 `35.82%`（≤ €38,441）／`37.48%`（€38,441–€76,817）／`49.50%`（> €76,817）；Algemene Heffingskorting 上限 €3,068（€28,406 起以 `6.337%` 遞減）；Arbeidskorting 上限 €5,599（€43,071 起以 `6.510%` 遞減）。
  - **8% Vakantiegeld**：以全年計稅一致性模型拆算日常 12 個月實領與五月 8% 假期津貼實領淨額，忠實呈現扣除額遞減疊加造成的約 50% 邊際稅率現象。

## 已知限制與下一步
- 未計入各雇主退休金自提（pensioenpremie）、Zvw 健保雇主端或 30% ruling 外籍減免。
- 待轉正（移除 `Beta`）前須依 `languages.md` 與 `PERSONA-QA.md` 評估補齊全 18 語系 UI 與通過 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T21:07:06.876Z
- **GitHub 儲存庫**：https://github.com/peterkuo/nl-bruto-netto（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/nl-bruto-netto/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs nl-bruto-netto --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v003 本機候選

phase6 NL-BRUTO-NETTO-P1-002 grossInput 與 grossRange 以合法欄位值對齊，維持原步距 50／500（年薪），原例 100 往右一步及反向、上下界與恢復。 未改公式。未提交、發布或獨立驗收。

## v003 本機候選

phase6 wave3 NL-BRUTO-NETTO-P1-001 月薪切年薪後不可逆少了 16667 local_candidate。Chrome 與離線版原例、邊界及恢復紀錄見 _codex-review/lifecycle-20261229/phase6/wave3/T4/nl-bruto-netto.json。未提交、發布或獨立驗收。

## 本機交接

phase9 T4 v003 本機靜態增量。0 錯誤、9 警告 → 0 錯誤、2 警告。LAW_META、複核期限缺完整適用起訖、原始複核日及官方依據，兩項保留待查。 Chrome 桌機與手機尺寸、網頁與離線證據見 _codex-review/lifecycle-20261229/phase9/T4/nl-bruto-netto.json。未提交、發布或獨立驗收。

## v003 A 軌 `calculator-kit` 同位取代完成（2027-01-01）

- **架構換代**：已以 `calculator-kit` v1.1.0（167 DAG 節點、BigInt `10^-7` EUR 中間精度）同位取代舊手寫 `calc.js`，產出 16 份單庫自足檔案（`calc-kit.js`、`calc-descriptor.js`、`tools/calculator-kit/*`、`tools/oracles/index.json`、`tools/batch-profile.json`、`tools/batch-probes.mjs`），並保留原基準於 `tools/oracles/legacy-calc-baseline.cjs` 與功能對照表 `docs/PARITY-MATRIX.md`。
- **完整承接 `v003` 本機候選修正（無功能閹割）**：
  - `NL-BRUTO-NETTO-P1-001`：`exactAnnual` 無損月／年往返（實測 €50,000 → €4,166.67 → €50,000、€1,000,000 → €83,333.33 → €1,000,000）。
  - `NL-BRUTO-NETTO-P1-002`：`grossRange` 錨定步距視窗（實測月薪 €100 → €150 → €100）與上限 €100,000/月、€1,200,000/年。
  - `data-region="NL"`、`#language` 收進「？」頂端（手機頂列由 `97px` 壓至 **`44px`**）。
  - 保留 2025 & 2026 Box 1、`AHK`、`AK` 完整 4 段爬升與遞減、8% Vakantiegeld 三模式與 Loonheffingskorting。
- **品質與法規強化**：
  - 匯出標準 `LAW_META`（`reviewDue: '2027-01-15'`）與 `checkReviewDue` 低調黃條 `#reviewNotice`（維持開放試算，清零 `stability-lint` 全部警告）。
  - 修正 2025 `AHK` 在 €76,817 處的法定歸零斷點（`income < ahkEnd`）與 `ahk + ak === totalCredits` 歐分守恆。
  - 桌機 `1280×800` 升級為雙欄一屏排版（`scrollH=800` 零捲動）；修正 SVG 稅額抵減副條使其真實對應 `Credits saved` 圖例；Undo 按鈕 `white-space: nowrap`；說明彈窗語系選單對齊滿寬。
- **全套驗收結果**：
  - `check-law-spec.mjs nl-bruto-netto --require-r0-verified`：PASS（`R0-VERIFIED`，2 筆有效稽核列、5 筆 Spot Check）
  - `tools/differential-test.mjs`（舊引擎 × 新引擎 × 獨立 Belastingdienst BigInt Oracle）：**1,500 / 1,500 精確吻合 Oracle**、**0 regression / 0 unresolved**（1,164 完全一致＋336 IEEE-754 浮點轉精確 HALF_UP 改善）
  - `node --test tools/verify.mjs`：**20 / 20 PASS**
  - `verify-calc-app.mjs nl-bruto-netto --require-law-spec --smoke`：**PASS**（32 Oracles、5 R230 probes、`stability-lint --strict` **0 error / 0 warn**、`stability-smoke` **8/8 gates**）
  - `migration-test.mjs` 雙向 `v1 → v2 → 編輯 → 回退 v1 → v1 編輯 → 再升 v2` 演練：**PASS**
  - Chrome 雙端實拍自評（評審團 2.1）：**95 / 100（0 P0 / 0 P1）**，桌機 `1280×800`（`scrollH=800, hdrH=44`）、手機 `390×844`（`scrollW=390, hdrH=44`）。
- **發布紀錄**：本機 `v003` 已完成 `offline.html` 重建與驗收，依 `R162` 提交推送 `origin/main` 並透過 `publish-app.mjs nl-bruto-netto --sync --queue` 投遞 `directory-queue`。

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

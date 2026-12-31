# nl-bruto-netto 同位取代功能對照表（Parity Matrix）

> **換代範圍**：A 軌 `calculator-kit` v1.1.0 同位取代既有手寫引擎（保留 `v003` 本機候選修正 `exactAnnual` 與 `syncAmountRange`，無功能閹割、不改共用庫 `webapp-kit`）。
> **法規基準**：`docs/LAW-SPEC.md`（R0-VERIFIED，Belastingdienst Wet IB 2001 2026 Box 1／AHK／AK；並保留 2025 年度常數）。
> **原版基準**：`origin/main` `6b8fa75`（`v002`）、本機 `HEAD` `f83cfe9`（`docs/LAW-SPEC.md`）、本機工作樹 `v003` 未提交增量（`phase6 P1-001/P1-002`、`phase9 data-region & #language`）。

| 功能／賣點／修復項 | 原狀態 | 換代處置 | 驗證證據 |
| --- | --- | --- | --- |
| 身分與 PWA（repo / Pages URL / `scope: "./"` / `start_url: "./"` / 無強制 manifest `id`） | `v002` 已部署 | `preserved` | `manifest.webmanifest`、`sw.js`、`tools/verify.mjs` |
| 2026 Box 1 稅率級距（35.75% ≤ €38,883 / 37.56% ≤ €78,426 / 49.50%） | 手寫浮點 `calc.js` | `improved`（BigInt DAG `10^-7` EUR 無浮點誤差） | 5 筆 LAW-SPEC Spot Check＋≥1,000 組三方對拍 |
| 2025 Box 1 稅率級距（35.82% ≤ €38,441 / 37.48% ≤ €76,817 / 49.50%） | 手寫浮點 `calc.js` | `preserved`（`ruleSets`: `[2025-01-01, 2026-01-01)`） | 獨立 Oracle 2025 測例＋三方對拍 |
| Algemene Heffingskorting（AHK）完整區間與遞減 | 2025/2026 支援 | `preserved` | 獨立 Oracle＋三方對拍 |
| Arbeidskorting（AK）完整 4 段爬升與遞減（0 → t1 → t2 → t3 → t4 → 0） | 2025/2026 支援 | `preserved` | 獨立 Oracle 涵蓋全 5 區段＋三方對拍 |
| 非退稅型抵減上限（`appliedCredits = min(grossBox1Tax, rawTotal)` 按比例分攤） | 手寫比例分配 | `improved`（BigInt 守恆：`appliedAhk + appliedAk === appliedCredits`） | 性質測試＋低收入邊界對拍 |
| 8% Vakantiegeld 三模式（`+8% on top` / `Incl. 8%` / `0% None`）與 ~50% 邊際稅率拆算 | 浮點差額法 | `improved`（BigInt 精確歐分，`incl8` 以 `divRound(×100, 108)`） | 性質測試＋三方對拍（100% 誤差 ≤ 0.01 EUR） |
| Loonheffingskorting 切換（收進「？」設定區） | 預設開啟 | `preserved` | `verify.mjs`＋煙霧測試 |
| 月薪／年薪切換與 `exactAnnual` 無損往返（`NL-BRUTO-NETTO-P1-001`） | 本機 `v003` 候選 | `preserved`（DAG 內驗證 `divRound(exactAnnual, 12) === grossInput`） | 獨立 Oracle＋往返測例 |
| `grossRange` 錨定視窗與步距（`NL-BRUTO-NETTO-P1-002`）及上限 100k/1.2M | 本機 `v003` 候選 | `preserved` | `app.js` `syncAmountRange`＋瀏覽器實測 |
| 快捷預設按鈕（€2.5k–€6k／€35k–€90k） | 主頁 4 鈕 | `preserved` | `index.html`＋煙霧測試 |
| 英雄指標卡、Box 1 SVG 堆疊條、9 列明細帳本、複製摘要、重設＋Undo Popover Toast | 已定案 | `preserved` | 桌機／手機截圖自評 |
| `LAW_META` 與 `reviewDue`（`2027-01-15`）低調黃條提醒（R130/R196） | 缺（2 warn） | `improved`（匯出標準 `LAW_META`＋`checkLawReviewDue` 橫幅，維持開放試算） | `stability-lint --strict` 0 error / 0 warn |
| 邊界 `evaluationDate` 跨年不靜默回退舊表（R254/M04） | 僅字串切換 `'2025'/'2026'` | `improved`（`selectRuleSetByDate` 嚴格半開區間） | `mutation-test` M04 |
| `localStorage` 鍵（`nl-bruto-netto.state.v1` / `nl-bruto-netto.language`）無損讀寫與回退 | `v1` JSON | `improved`（無損讀入 `v1`＋`migration-test` 雙向回退演練） | `tools/verify.mjs` 遷移與回退測試 |
| `(A)` 類 NL 語系（`nl` + `en` 回退 `en`）、`data-region="NL"`、18 語目錄名 | 已完成 | `preserved` | `verify.mjs`＋`directory-names.json` |
| R053/R110 導流二分（`#share` 在「？」頂端、`#moreApps`／`#feedback` 在「？」底部） | 已完成 | `preserved` | `verify.mjs` |
| `#language` 收進「？」頂端、手機頂列單行化（`≤ 56px`） | 本機 `v003` 候選 | `preserved` | 手機 `390×844` 截圖量測 |
| `offline.html` 單檔零 CDN、SW 雙快取、歷史歸檔 `history/v001.html` | 已完成 | `preserved`（SW 與 `preview.mjs` 納入 `calc-kit.js` / `calc-descriptor.js`） | `verify.mjs`＋`file://offline.html` 煙霧測試 |

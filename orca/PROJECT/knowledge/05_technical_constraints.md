# 05_technical_constraints.md — 技術選型與限制

> 索引：架構詳見 `01_system_architecture.md`；模組目錄詳見 `02_module_catalog.md`；依賴詳見 `03_dependency_map.md`。

## 1. 技術選型 (依實際程式碼)

| 項目 | 選型 | 來源證據 |
|------|------|----------|
| 語言 | HTML5 / CSS3 / JavaScript (ES5 風格，`var` / `function`) | `index.html` |
| 模組化 | 無 (全部在單一 IIFE 內) | `(function(){...})()` |
| 建置工具 | 無 | 無 `package.json`、無建置指令 |
| 套件管理 | 無 | 零 `npm` / `yarn` 依賴 |
| 樣式 | 原生 CSS + `:root` 變數，媒體查詢響應式 (≤820px 單欄) | `<style>`, `@media (max-width: 820px)` |
| 儲存 | `localStorage` (鍵: `pomodoro-day-YYYY-MM-DD`) | `loadState`/`saveState` |
| 音效 | Web Audio API (OscillatorNode)，即時合成，無外部檔案 | `playFinishSound` |
| 計時 | `setInterval(tick, 100)` + `Date.now()` 時間戳校正 | `tick` / `startPause` |
| 部署 | 靜態檔，直接開啟 `index.html` 即可運行 | 無伺服器程式碼 |

## 2. 硬性限制

1. **單檔架構**：所有程式碼與樣式集中在 `index.html` (839 行)。新功能須在同一檔案內擴充，隨規模增大可讀性與維護難度會上升。
2. **無建置流程**：無法使用 ES module、TypeScript、SCSS 或需編譯的前端工具鏈，除非先引入建置工具 (本專案目前未有)。
3. **僅客端儲存**：資料僅存在瀏覽器 `localStorage`，清除瀏覽資料或換裝置即遺失；無雲端同步、無多裝置共用。
4. **每日鍵隔離**：儲存鍵包含日期，跨日不會自動遷移舊日資料，舊日任務與番茄數可保留但不再顯示於當日。
5. **音效依賴使用者互動**：`AudioContext` 初始狀態可能為 `suspended`，需在使用者點擊後 `resume()`；若未互動則無聲音 (程式已靜默處理，不中斷)。
6. **無後端與 API**：無法執行需要伺服器的功能 (使用者帳號、雲端資料、即時通知等)。
7. **ES5 程式風格**：使用 `var`、函式宣告、無箭頭函式、無 `const`/`let`，新程式碼若為一致性建議保持同風格。
8. **無自動化測試**：無測試檔案與 CI/CD，變更需人工驗證。

## 3. 安全相關 (已採行與尚未涉及)

- 已採行：使用者輸入文字透過 `textContent` 寫入 DOM，避免 `innerHTML` 導致 XSS。
- 未涉及：無 Cross-Origin 資源、無表單送伺服器、無 Cookie 與無敏感資料儲存。

## 4. 未能確認的資訊

- 無正式瀏覽器相容性需求 (程式使用較新 API：`dataset`, `accent-color`, `AudioContext`，建議現代瀏覽器)。
- 無效能指標 (LCP/FCP 等) 與監控設定。
- 無無障礙 (a11y) 規格與國際化 (i18n) 需求 (目前介面為繁體中文，硬編碼)。

## 5. 給 Planner 的查閱方式

- 判斷某需求是否可在本專案實作：對照「硬性限制」第 2 點，若需求涉及後端、跨裝置同步、或建置工具，則屬於「超出現有架構」，需先重新分析與架構變更。
- 評估修改成本：單檔、無建置、零依賴，小改動成本極低；大功能建議先考慮模組化拆分 (非本專案現狀)。
- 驗證方式：修改後直接在瀏覽器開啟 `index.html` 人工測試即可，無建置步驟。

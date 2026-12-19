# 系統地圖 - 如何瀏覽並保持其真實

## 系統是什麼

Orca 是單一靜態 HTML 頁面，`index.html`（838 行，檢查於 2026-12-19），
包含行內 CSS 與一個行內腳本 IIFE。可直接從
`file://` 或任何靜態主機執行。儲存庫中不存在建置步驟、套件管理器、網路請求、
後端、測試或外部資源。

## 驗證

- 驗證於儲存庫提交 `29049e7` 的 2026-12-19；`git status -- index.html` 為
  乾淨。每張卡片引用該修訂版的 `index.html:NN` 行號。
- `status: verified` 需要日期、提交與行號引用。若無法
  驗證某項主張，標記為 `NEEDS_ANALYSIS` 或不要寫入。
- 元件是**單一 IIFE 內的邏輯職責**，不是分離的檔案
  或模組。一個函式可觸及多個元件；請使用引用的行號。

## 宇宙

| 宇宙 | 此處意義 |
|---|---|
| `live` | 今日於 `index.html` 執行的程式碼及其 localStorage 契約 |
| `leftover` | 驗證時原始碼中未發現 |
| `ghost` | 未發現；勿將藍圖構想視為既有能力 |

## 名稱衝突（各說明一次）

| 名稱 | 意義 |
|---|---|
| Orca | 專案/工作區名稱；產品程式碼一律為 `index.html` |
| component | `COMPONENTS/` 中的邏輯職責，不是強制執行的 JS 模組 |
| Task | `../work-items/` 中的 `TASK-###` 工作項目紀錄；**不是**已儲存待辦清單 `state.tasks[]` 的項目（程式碼中稱為 "todo" 或 "task item"） |
| focus session | 一次 25 分鐘專注倒數（`FOCUS_MS`），不是工作項目階段 |
| break | 專注工作階段之後的一次 5 分鐘休息倒數（`BREAK_MS`） |
| tomato | 計數器 `focusCount`（每日全域）與 `task.tomatoes`（每任務項目） |

## 瀏覽順序

1. `SYSTEM.md`（我可以去哪）→ `CHANGE-IMPACT.md`（我的變更會影響什麼）。
2. 僅開啟列出的元件卡片；每張卡片連結其相連卡片與
   原始碼。
3. 流程請開啟 `processes/<name>.md`；契約請開啟 `INTERFACES.md`。
4. 倚賴不確定的主張前，先對照 `../index.html` 行號驗證。

## 產品變更後的更新協定

產品變更完成前，地圖必須再次為真：

1. 編輯前使用 `CHANGE-IMPACT.md` 列出受影響卡片與地圖檔案。
2. 編輯程式碼後，重新檢查受影響卡片中每個引用的 `index.html:NN` 行號；
   更新引用、行為、影響/不影響，以及任何介面/相依關係。
3. 更新卡片 frontmatter：過期時為 `status: needs-recheck`，然後以
   新日期與提交設為 `verified`。絕不讓過期引用標記為 `verified`。
4. 重建 `COMPONENTS/_index.md` 與 `processes/_index.md`：
   `node _tools/index.mjs system-map/COMPONENTS system-map/processes`
5. 若存在新元件/介面/邊，更新 `CHANGE-IMPACT.md`；若系統
   確實獲得新領域，從 `../_templates/component.md` 新增卡片。
6. 將未解事實記錄為 `NEEDS_ANALYSIS`；絕不憑空架構。
7. 從 `icm/` 根目錄執行 `node _tools/links.mjs`。

## 此地圖不涵蓋的內容

儲存庫既有的開發工作流程檔案（根目錄 `AGENTS.md`、
`.opencode/`、`docs/tasks/`）不是產品執行期元件。它們不在此
地圖範圍內，除非 `DEPENDENCIES.md`（外部消費者）另有註明。

# Implementation Plan

- Task ID: TASK-0002
- Architecture version: v1（`docs/tasks/TASK-0002/03-architecture.md`，DRAFT，待核准）
- Plan version: v1
- State: DRAFT
- Approval Decision: Pending

## 1. Preconditions

- 需求 v2 已核准：`docs/tasks/TASK-0002/01-requirement-v2.md`（依 `approval-log.md` entry 003／CR-001；不覆寫 `01-requirement.md` v1）。範圍僅為 `index.html` `<style>` 中 `--btn-accent` 值改為 `#d95030`，且已明示接受白字對比未達 WCAG AA。
- 分析 v1 已核准：`docs/tasks/TASK-0002/02-analysis.md` v1（`approval-log.md` entry 003）。
- 設計 `docs/tasks/TASK-0002/03-architecture.md` v1 與本計畫 v1 **取得使用者明確核准並記錄於 `approval-log.md`**（架構師不代為記錄或核准）。
- OQ 決定已於 entry 003 確認，無待決項：OQ-1(a) 維持 `#d95030`；OQ-2～OQ-7 保留基線（不改 `#toastAction`、接受休息模式雙色調、`--btn-accent` 名稱維持、既有 hover 規則維持、`icm/system-map` 文件不更新並於結案揭露）。若核准回覆變更任一決定，停止並先取得對應範圍的明確核准／新 CR。
- 實作前基線確認：`git diff -- index.html` 為空（無未提交的產品程式碼變更），且 `index.html:11` 為 `--btn-accent: #1a1a1a;`、`body[data-mode="break"]`（`index.html:21-24`）無 `--btn-accent` 覆寫。
- 工作目錄僅含預期的任務文件；工程師不得修改已核准文件、不得建立 `05-verification.md`、不得代表人類核准。

## 2. Ordered Work Items

| ID | Work item | Files / modules | Depends on | Completion evidence |
|---|---|---|---|---|
| WI-1 | 將 `:root` 的 `--btn-accent` 值由 `#1a1a1a` 改為 `#d95030`；不改其他任何字元、宣告或選擇器 | `index.html`（`index.html:11`；`ui-shell` token） | 設計與本計畫已核准並記錄 | `git diff -- index.html` 僅顯示 `index.html:11` 一行（`--btn-accent: #1a1a1a;` → `--btn-accent: #d95030;`）；`grep -n 'btn-accent' index.html` 仍為 1 處宣告、5 處引用（`89、143、190、227、228`）；`body[data-mode="break"]`（`21-24`）未新增覆寫 |
| WI-2 | 執行靜態儲存庫檢查、手動檢查集合與對比計算，提交實作證據（不建立 `05-verification.md`） | `index.html`（唯讀驗證）；任務證據（由工程師於工作回報記錄） | WI-1 | `git status --porcelain` 與 `git diff -- index.html`；AC-1～AC-6 結果表（PASS／FAIL／NOT TESTED）；手動檢查 ID 與瀏覽器／OS／`file://` 開啟方式／步驟／觀察值；對比算式與結果；console／Network 觀察；無法執行者標 `NOT TESTED` 並註明原因 |

順序備註：WI-1 為唯一且可獨立驗證的產品變更（單行）；WI-2 依賴 WI-1。兩者完成後提交 QA 獨立驗證。若實作中發現與設計不符的新事實，停止並回報，不自行擴大範圍。

## 3. Test Plan

**手動檢查集合（依 `icm/system-map/CHANGE-IMPACT.md §6`、`manual-test-checklist.md`、分析 §13）**：
- `SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01`。
- 不執行無關檢查（如 `FINISH-01`、`PERSIST-*`、`AUDIO-01`、`TODO-02`、`TITLE-01`），除非 QA 另行要求；未執行者標 `NOT TESTED`，不得暗示已測。
- `#toastAction` 依 OQ-2 基線不改，無需為本變更觸發 `FINISH-01`；可於程式碼層確認 `index.html:312` 仍為 `background: var(--accent);`。

**驗收條件對應（需求 v2 AC-1～AC-6；分析 v1 §11）**：
- **AC-1**：開啟 `index.html`（`file://`），DevTools Computed 檢查 `.btn-primary`（`#toggleBtn`）、`.btn-add`、`.mode-switch button.active`、`.task.current .play-btn`（先新增任務並點其 `.play-btn` 設為目前任務）於專注模式：`background-color` = `rgb(217, 80, 48)`、`color` = `rgb(255, 255, 255)`；`.task.current .play-btn` 的 `border-color` = `rgb(217, 80, 48)`。切換至休息模式（點「休息」或「跳過」）重複確認仍同值、非 `rgb(46, 139, 116)`。
- **AC-2**：依 `SMOKE-02`、`SMOKE-03`、`TODO-01` 操作開始／暫停／繼續／重置、模式切換／跳過、新增／勾選／刪除／清除已完成／設定與取消目前任務，文字、狀態更新與功能與修改前一致，console 無錯誤。`SMOKE-01` 確認初始載入基線。
- **AC-3**：兩模式下檢查非按鈕 accent：`#ringProgress` stroke 專注 `rgb(217, 80, 48)`／休息 `rgb(46, 139, 116)`；checkbox `accent-color` 同模式 accent；`.task.current` 底色 `rgb(253, 238, 233)`／`rgb(233, 244, 240)`；`#taskInput:focus` 邊框為模式 accent；非 current `.play-btn:hover` 邊框與文字為模式 accent。次要按鈕（`.btn-ghost`、`.btn-clear`、`.del-btn`、非 current `.play-btn`、`#toastClose`）樣式不變；`#toastAction` 仍為 `var(--accent)`。
- **AC-4**：以 WCAG 2.x 相對亮度公式（`L = 0.2126R + 0.7152G + 0.0722B`，比值 `(L1+0.05)/(L2+0.05)`）實算並記錄：
  - `#ffffff` vs `#d95030` ≈ **4.09:1**（未達 AA 4.5:1）
  - hover：`#d95030` 套 `brightness(1.07)` ≈ `#e85633`，白字 ≈ **3.61:1**
  - 對照：`#ffffff` vs `#1a1a1a` = 17.40:1；`#ffffff` vs `#2e8b74` = 4.15:1
  - 證據須明確記載「未達 AA 4.5:1，為使用者 entry 003（OQ-1(a)）明示接受之項目，不視為驗收失敗」；不得宣稱通過 AA。
- **AC-5**：`git status --porcelain` 僅含預期變更（`index.html` 與任務文件）；`git diff -- index.html` 僅 `index.html:11` 一行值變更，HTML（`337-408`）與 `<script>`（`411-837`）零變更；`grep -n 'btn-accent' index.html` 仍為 1 宣告＋5 引用；非按鈕規則（`index.html:9-10、21-24、100-105、188、210、225、239-245、312`）未動。
- **AC-6**：`THEME-01`（>820px 雙欄、≤820px 單欄、控制項無裁切）；`REG-01`（Network 零外部請求、console 無錯誤）。

**無瀏覽器環境之處理原則**：
- 可於無瀏覽器環境執行：`git status --porcelain`、`git diff -- index.html`、`grep -n` 計數、以 WCAG 公式重算對比（記錄所用工具或算式）。
- 需真實瀏覽器的項目（computed style、互動操作、`THEME-01`、`REG-01`、console／Network 觀察）在無可用瀏覽器時，一律標記 `NOT TESTED`（或 `BLOCKED`）並註明原因（例如「環境無可用瀏覽器」）；**不得以推論、靜態閱讀或模擬結果標為 PASS**。
- 此情形下 AC-1、AC-2、AC-3、AC-6 無法完成實證，工程師應停止並回報阻礙／未完成項，由協調者與 QA 決定後續（例如改於具瀏覽器環境重跑），不得宣稱任務完成。
- 不得為了執行檢查而新增依賴、安裝瀏覽器、建立自動化測試框架或修改產品程式碼。

**證據規則**：記錄瀏覽器／OS、`file://` 開啟方式、確切步驟、觀察值（computed style 字串、對比算式與數值、console／Network 觀察）、每項 PASS／FAIL／NOT TESTED；不得捏造命令輸出或測試結果。QA 將獨立重跑，本階段不建立 `05-verification.md`。

## 4. Migration / Configuration Steps

- 無資料遷移、無設定變更、無建置或部署步驟。
- 唯一變更為 `index.html:11` 的 CSS 值；儲存後於瀏覽器重新載入（必要時強制重新載入）即生效。
- `localStorage` 既有資料不受影響，無需清除。
- 依 OQ-6 基線不更新 `icm/system-map` 文件、不重建索引、不執行文件工具；於結案證據揭露。

## 5. Risks and Mitigations

| 風險 | 可能性／影響 | 緩解 |
|---|---|---|
| 誤改 `--accent`／`--accent-soft` 或新增 `break` 覆寫導致非按鈕 accent 或休息模式按鈕偏離 | 低／高 | 僅改 `index.html:11`；`git diff` 確認單行；AC-1／AC-3 兩模式逐項核對 |
| 誤改 HTML／JS／DOM 造成功能回歸 | 低／高 | 僅改 CSS；`git diff` 確認 HTML／`<script>` 零變更；執行 `SMOKE-*`、`TODO-01` |
| WCAG AA 未達標（4.09:1、hover 3.61:1） | 已發生／已接受 | OQ-1(a) 明示接受；AC-4 實測揭露，不宣稱合規；結案證據記錄 |
| 休息模式雙色調（紅按鈕＋綠 accent）被誤判為主題壞掉 | 中／低 | OQ-3 基線已接受；驗證者兩模式目視並核對 AC-3 |
| `#toastAction` 休息模式仍綠色，與按鈕不一致 | 低／低 | OQ-2 基線不改；僅確認 `index.html:312` 未變並揭露 |
| CSS 值／名稱拼字錯誤造成樣式靜默失效 | 低／中 | 保留宣告名稱僅改值；DevTools computed style 檢查；`REG-01` console 零錯誤 |
| 無瀏覽器環境導致無法驗證 | 中／中 | 依測試策略僅執行靜態檢查，動態項標 `NOT TESTED`／回報阻礙，不捏造、不自行新增工具 |
| `icm/system-map` 文件未同步（與 `CHANGE-IMPACT §6` 不一致） | 中／低 | OQ-6 基線不更新；結案證據明確揭露 |
| 未來為範圍內按鈕新增停用邏輯時合成對比約 1.85:1 | 低／低 | 目前無停用邏輯（OQ-7）；列未來觀察，本次不變更 |
| 紅綠 accent 等亮度（1.02:1）色覺辨識弱 | 既有／低 | 非本次變更；模式有文字標籤；僅記錄 |

## 6. Explicitly Prohibited Actions

- 不得修改 `--accent`（`index.html:9`）、`--accent-soft`（`index.html:10`）、`body[data-mode="break"]`（`index.html:21-24`）或其他任何 CSS 宣告、選擇器與行。
- 不得在 `body[data-mode="break"]` 新增 `--btn-accent` 覆寫，或新增任何模式專屬按鈕規則。
- 不得修改 `--btn-accent` 名稱、值為 `#d95030` 以外之色值（OQ-1 已裁決維持 `#d95030`；改色需新 CR）。
- 不得修改 `#toastAction`（`index.html:311-320`）、次要按鈕、hover／transition／`:disabled` 規則，或新增 `:focus-visible`／深色模式／`forced-colors` 樣式。
- 不得修改 HTML 結構、DOM id／class、文字、事件、`<script>`、`localStorage` 鍵或 schema。
- 不得新增檔案、外部 CSS／JS／字型／圖片、依賴、建置流程、自動化測試框架或網路請求（任務文件交付物除外）。
- 不得修改已核准文件（`01-requirement.md` v1、`01-requirement-v2.md`、`02-analysis.md` v1、`approval-log.md`）；不得建立 `05-verification.md`。
- 不得更新 `icm/system-map` 文件或重建索引（OQ-6 基線）。
- 不得代表人類核准、不得捏造測試結果／命令輸出、不得將未執行或無瀏覽器驗證的項目標為 PASS。
- 不得執行部署、破壞性、不可逆或影響生產環境的操作。

## 7. Completion Checklist

- [ ] 設計 `03-architecture.md` v1 與本計畫 v1 已於 `approval-log.md` 記錄使用者明確核准（架構師／工程師不代填）。
- [ ] 確認基線與 OQ 決定（OQ-1(a) `#d95030`；OQ-2～OQ-7 基線）與核准內容一致。
- [ ] WI-1 完成：`index.html:11` 為 `--btn-accent: #d95030;`，且無其他產品程式碼變更。
- [ ] `git diff -- index.html` 僅一行值變更；HTML／`<script>`／其他 CSS 宣告零變更；`grep -n 'btn-accent' index.html` 仍為 1 宣告＋5 引用。
- [ ] `git status --porcelain` 僅含預期檔案；未修改已核准文件、未建立 `05-verification.md`。
- [ ] AC-1～AC-6 全部檢查並有證據，逐項標示 PASS／FAIL／NOT TESTED（含原因）。
- [ ] 手動檢查 `SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01` 已執行並記錄瀏覽器／OS／`file://` 步驟／觀察值（無瀏覽器時依規則標 `NOT TESTED` 並回報阻礙）。
- [ ] AC-4 對比算式與數值（4.09:1、hover 3.61:1）已記錄，並明確揭露未達 AA、屬核准接受項目。
- [ ] console 零錯誤、Network 零外部請求（或標 `NOT TESTED` 並註明原因）。
- [ ] 若任何檢查 FAIL 或有未解阻礙，未宣稱完成，回報缺陷／阻礙並等待指示。
- [ ] 實作證據已提交 QA 獨立驗證；`icm/system-map` 未同步之事實已列入結案揭露事項。

## 8. Approval
- Version: v1
- Decision: Pending
- User approval reference / exact wording: （待使用者於設計關卡明確核准；架構師不代填）

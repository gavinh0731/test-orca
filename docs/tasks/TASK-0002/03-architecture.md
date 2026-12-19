# Software Architecture

- Task ID: TASK-0002
- Requirement version: v2（已核准；`docs/tasks/TASK-0002/01-requirement-v2.md`，依 `approval-log.md` entry 003／CR-001；不覆寫 `01-requirement.md` v1）
- Analysis version: v1（已核准；`docs/tasks/TASK-0002/02-analysis.md` v1，`approval-log.md` entry 003）
- Architecture version: v1
- State: DRAFT
- Approval Decision: Pending

## 1. Design Summary

本設計僅變更 `index.html` `<style>` 內 `:root` 的一個 CSS 自訂屬性值（`index.html:11`）：

- 現況：`--btn-accent: #1a1a1a;`
- 設計：`--btn-accent: #d95030;`

不新增、移除或修改任何選擇器、宣告名稱、HTML 標記、`<script>` 或 `localStorage`。由於 `--btn-accent` 僅宣告一次（`index.html:11`）且僅被 5 處按鈕樣式引用（`index.html:89、143、190、227、228`），此單行變更即同步使四類目標按鈕在專注與休息模式皆呈現 `#d95030` 背景與白字：

| 目標按鈕 | 引用位置 | 結果 |
|---|---|---|
| `.mode-switch button.active` | `index.html:89` | `background: #d95030`、`color: #fff`、原 `box-shadow` 保留 |
| `.btn-primary`（`#toggleBtn`） | `index.html:143` | `background: #d95030`、`color: #fff`、原 transition／hover 保留 |
| `.btn-add` | `index.html:190` | `background: #d95030`、`color: #fff`、原 transition／hover 保留 |
| `.task.current .play-btn` | `index.html:227-228` | `background` 與 `border-color: #d95030`、`color: #fff` |

`body[data-mode="break"]`（`index.html:21-24`）僅覆寫 `--accent` 與 `--accent-soft`，**不覆寫 `--btn-accent`**，依核准的 A3 兩模式按鈕同為紅色 `#d95030`（休息模式綠色 accent `#2e8b74` 保留於非按鈕元素，依 A4）。

**已核准的關鍵決定（`approval-log.md` entry 003；原文：「批准 TASK-0002 的分析 v1；OQ-1 維持 #d95030（接受 AA 未達標），其餘 OQ 保留基線」）**：

- **OQ-1 = (a)**：維持 `#d95030`；白字對比 **4.09:1**，未達 WCAG AA 4.5:1（hover 約 **3.61:1**），使用者明示接受此可讀性退化。需求 v2 AC-4 已改為「實測並揭露未達 AA」。
- **OQ-2 基線**：`#toastAction` 不改，維持 `background: var(--accent)`（`index.html:312`）。
- **OQ-3 基線**：接受休息模式雙色調（紅色按鈕＋綠色 accent）。
- **OQ-4 基線**：`--btn-accent` 名稱維持，不改名。
- **OQ-5 基線**：既有 hover（`filter: brightness(1.07)`）與 transition 規則維持。
- **OQ-6 基線**：`icm/system-map` 文件不更新，於結案證據揭露。
- **OQ-7（觀察）**：範圍內按鈕目前無停用邏輯；未來若新增，需重新評估 `opacity: 0.45` 下的合成對比（約 1.85:1）。

## 2. Design Goals and Non-goals

**Goals**
- G-1：四類目標按鈕在專注與休息模式皆為 `#d95030` 背景、`#ffffff` 文字；`.task.current .play-btn` 邊框同色（需求 v2 §3、AC-1；分析 FR-1～FR-3）。
- G-2：非按鈕 accent 元素維持兩模式原色：`#ringProgress`（`#d95030`／`#2e8b74`）、`#taskInput:focus` 邊框、`.task.current` 底色（`#fdeee9`／`#e9f4f0`）、checkbox `accent-color`、非 current `.play-btn:hover`（分析 FR-4；需求 v2 AC-3）。
- G-3：次要按鈕（`.btn-ghost`、`.btn-clear`、`.del-btn`、非 current `.play-btn`、`#toastClose`）與 `#toastAction` 樣式維持不變（分析 FR-5、FR-6；需求 v2 AC-3）。
- G-4：維持 `body[data-mode]` 驅動模式 accent 的既有契約（`SMOKE-03`）。
- G-5：最小變更——僅 `index.html` `<style>` 一行值變更，零功能／結構變更、零新依賴（需求 v2 §4、§5、AC-5）。
- G-6：對比度誠實實測並揭露：白字對 `#d95030` 為 4.09:1、hover 約 3.61:1，未達 AA 4.5:1，屬已核准接受項目（需求 v2 AC-4）。

**Non-goals**
- 不改 `--accent`、`--accent-soft` 或 `body[data-mode="break"]` 覆寫（需求 v2 §5）。
- 不新增 `--btn-accent` 的 `body[data-mode="break"]` 覆寫或其他模式專屬規則。
- 不改 hover、transition、`:disabled`、`:focus-visible`、深色模式或 `forced-colors` 樣式。
- 不改 `#toastAction`、次要按鈕或任何非按鈕元素（OQ-2 基線）。
- 不改 HTML 結構、DOM id／class、文字、`<script>`、事件或 `localStorage` 契約（需求 v2 §5）。
- 不更新 `icm/system-map` 文件（OQ-6 基線），僅於結案證據揭露。
- 不新增建置流程、自動化測試框架、外部資源或依賴。
- 不將色值改為達 AA 的較深紅（OQ-1 已裁決維持 `#d95030`）。

## 3. Alternatives Considered

| Option | Advantages | Disadvantages | Decision |
|---|---|---|---|
| A. 僅改 `:root` 的 `--btn-accent` 值為 `#d95030`（`index.html:11`） | 單行 diff；既有 token 與 5 處引用全為按鈕，零選擇器改動；兩模式自動同步；完全符合 A1～A4、FR-1～FR-3 | 白字對比降至 4.09:1（hover 3.61:1），未達 AA——已由 OQ-1(a) 明示接受 | **採用（基線）** |
| B. 在各按鈕選擇器改引用新 token 或直接硬編碼 `#d95030` | 顯式標示；可獨立控制 | 多處 diff（5 處以上）；破壞 `--btn-accent` 單一來源；需確認無漏改；與既有慣例及 OQ-4（名稱維持）不符 | 不採用 |
| C. 直接修改 `--accent` 為其他色、或把按鈕色併入 `--accent` | 改動看似更少 | 違反 A1／A4：連帶改變圓環、checkbox、列底色、focus 邊框、非 current `.play-btn:hover` 與 `#toastAction`；破壞 `SMOKE-03` 模式 accent 語意 | 拒絕 |
| D. 在 `body[data-mode="break"]` 增加 `--btn-accent` 覆寫（例如維持黑色或改綠） | 可讓兩模式按鈕不同色 | 違反 A3（兩模式按鈕皆紅色）；多餘複雜度與死碼 | 拒絕 |
| E. 改採達 AA 的較深紅（如 `#c2402a` 5.17:1、`#c0392b` 5.44:1、`#b83a22` 5.73:1） | 白字對比 ≥ 4.5:1 | 已被 OQ-1 裁決拒絕：使用者明示維持 `#d95030` 並接受未達 AA；屬需求／色值變更，需新 CR | 拒絕（OQ-1 已決） |
| F. 連帶把 `#toastAction` 改為 `var(--btn-accent)` | 休息模式 Toast 動作按鈕與其他按鈕同色 | 擴大核准範圍；需額外觸發 `FINISH-01` 驗證；OQ-2 已裁決保留基線 | 拒絕（OQ-2 基線） |
| G. 新增 HTML class／內嵌 style／JS 設定顏色 | 直覺但多餘 | 改動 HTML／JS，超出「僅 CSS 變數值」範圍與 AC-5 | 拒絕 |

## 4. Proposed Architecture

單一靜態檔 `index.html`，單一 `<style>` 內的 CSS 自訂屬性（token）層。變更後相關結構：

```css
:root {
  --accent: #d95030;        /* 既有；不變 */
  --accent-soft: #fdeee9;   /* 既有；不變 */
  --btn-accent: #d95030;    /* 本任務唯一變更：原為 #1a1a1a（index.html:11） */
  /* 其餘版面變數不變 */
}
body[data-mode="break"] {
  --accent: #2e8b74;        /* 不變 */
  --accent-soft: #e9f4f0;   /* 不變 */
  /* 不新增 --btn-accent 覆寫 */
}
```

資料流（無新增或修改 JS）：
- `setMode()` 寫入 `document.body.dataset.mode`（`index.html:642`；初始化 `index.html:832`），仍驅動 `--accent` 與 `--accent-soft`，影響圓環 stroke（`index.html:101`）、輸入框 focus 邊框（`index.html:188`）、目前任務列底色（`index.html:210`）、checkbox `accent-color`（`index.html:239-245`）、非 current `.play-btn:hover`（`index.html:225`）與 `#toastAction` 背景（`index.html:312`）。
- 四類目標按鈕僅解析 `--btn-accent`（`var(--btn-accent)` 於 `index.html:89、143、190、227、228`），因 `body[data-mode="break"]` 不覆寫該變數，兩模式皆得到 `#d95030`。
- 其餘既有規則不變：`button:disabled { opacity: 0.45 }`（`index.html:34`）、`.mode-switch button` 的 `transition: all 0.2s`（`index.html:86`）、`.btn-primary`／`.btn-add` 的 `transition: filter 0.15s, background 0.3s` 與 hover `brightness(1.07)`（`index.html:151、153、197、199`）、`.play-btn:hover`（`index.html:225`）與 `.task.current .play-btn` 特異性優先（`0,3,0` > `0,2,0`）。

沒有新增模組、元件、介面、流程或外部整合。`icm/system-map` 的 `ui-shell` 元件（`icm/system-map/COMPONENTS/ui-shell.md`）仍為唯一受影響元件，但依 OQ-6 基線不更新文件，於結案證據揭露驗證日期／提交仍為舊值。

## 5. Module / Component Changes

唯一變更的產品檔案：`index.html`（`<style>` `:root` 區塊）。

| Component | 變更 | 位置 | 說明 |
|---|---|---|---|
| `ui-shell`（CSS token） | 修改 1 個宣告值 | `index.html:11` | `--btn-accent: #1a1a1a;` → `--btn-accent: #d95030;` |

**明確不變清單**（供程式碼審查與 `git diff` 核對）：
- `--accent`（`index.html:9`）、`--accent-soft`（`index.html:10`）、其餘 `:root` 版面變數（`index.html:12-19`）。
- `body[data-mode="break"]`（`index.html:21-24`）。
- 5 處按鈕引用（`index.html:89、143、190、227、228`）及其餘按鈕屬性（`color: #fff`、transition、hover、box-shadow）。
- `#ringProgress`（`index.html:100-105`）、`#taskInput:focus`（`index.html:188`）、`.task.current`（`index.html:210`）、checkbox（`index.html:239-245`）、`.play-btn`／`.play-btn:hover`（`index.html:211-225`）、`.task.current .play-btn` 的 `color: #fff`（`index.html:229`）。
- `#toastAction`（`index.html:311-320`）、`#toastClose`（`index.html:321-327`）、`button:disabled`（`index.html:34`）、`.btn-ghost`（`index.html:154-163`）、`.btn-clear`（`index.html:280-287`）、`.del-btn`（`index.html:259-272`）、響應式規則（`index.html:330-335`）。
- 全部 HTML（`index.html:337-408`）、`<script>`（`index.html:411-837`）、DOM id／class、事件、`localStorage` 邏輯。
- `icm/system-map` 文件（OQ-6 基線不更新）。

## 6. API / Interface Contracts

- 無網路 API、後端、CLI、模組匯出或事件介面（`icm/system-map/INTERFACES.md`）。
- **CSS 內部契約（不變）**：`--btn-accent` 唯一定義於 `:root`（`index.html:11`），不得由 `body[data-mode]` 覆寫；僅供應按鈕主題色（5 處引用）。`--accent`／`--accent-soft` 契約不變，仍由 `body[data-mode]` 驅動。
- **DOM 契約（不變）**：`body[data-mode]`（`focus`／`break`）、DOM id（`index.html:429-450`）、class（`.active`、`.current`、`.done`、`.play-btn`）、按鈕文字（`▶ 開始`／`⏸ 暫停`／`▶ 繼續`）、`showToast(msg, action)` 回呼不變。
- **儲存契約（不變）**：`localStorage` 鍵 `pomodoro-day-YYYY-MM-DD` 與 schema 不變。
- 無新增或修改的介面；無需版本化或相容層。

## 7. Data Model and Database Changes

無。無資料庫、無資料遷移、無 backfill、無 schema 變更。`localStorage` 鍵、任務欄位（`id`、`text`、`done`、`tomatoes`）、`currentId`、`focusCount` 與舊資料容忍行為完全不變（`index.html:455-473`）。無快取或設定資料變更。

## 8. Security and Permissions

無影響。
- 不新增外部資源、inline script／style、網路請求、第三方依賴或字型。
- 不改輸入處理、DOM 寫入或 `textContent` 防注入機制（`index.html:761-762`）。
- 無認證、授權、權限、憑證或個資流程；CSS 值變更不擴大攻擊面。
- 無部署、金鑰輪替或生產環境操作。

## 9. Error Handling / Observability

- 無新增執行期錯誤路徑；JS 與既有 `try/catch`（`index.html:456-473`、`531-539`）不變。
- 唯一靜默失效風險：若 token 名稱拼錯或值語法錯誤，CSS 會忽略該宣告使按鈕背景退回透明／未預期值，且 console 不一定報錯。緩解：實作限改值、保留 `--btn-accent` 名稱；驗證階段以 DevTools computed style 檢查四類按鈕（預期 `rgb(217, 80, 48)`）與非按鈕元素，並執行 `REG-01` 確認 console 零錯誤。
- 不新增日誌、監控或遙測。觀測面為瀏覽器 DevTools（Elements／Computed、Console、Network）與 `git diff -- index.html`、`git status --porcelain`。
- 無回退或降級路徑需求；錯誤處理維持現況。

## 10. Performance / Reliability

- 效能：僅變更 1 個 CSS 值，無新增選擇器、宣告、JS、網路請求和執行期計算；解析與套用成本與現況相同。
- 可靠性：靜態樣式，無狀態、計時器或非同步影響。`body[data-mode]` 切換仍正確更新非按鈕 accent；圓環 `stroke 0.3s`（`index.html:102`）與列底色 `background 0.15s`（`index.html:207`）過渡維持。按鈕的 `background 0.3s` 宣告保留，但因背景不再隨模式變動而無可見模式過渡，屬預期結果且符合最小 diff。
- 無可靠性 SLA、重試、備援或容量需求。

## 11. Compatibility

- 純靜態單檔、可 `file://` 直接開啟、無建置與依賴；沿用既有 CSS 自訂屬性機制，不引入新語法或瀏覽器 API（NFR-1）。
- 版面、響應式斷點 `820px`（`index.html:330-335`）、控制項尺寸與文字不變（`THEME-01`）。
- 視覺相容性（已核准）：按鈕由 TASK-0001 的近黑 `#1a1a1a` 改為磚紅 `#d95030`；兩模式按鈕同為紅色；休息模式形成「紅按鈕＋綠 accent」雙色調（A3／A4、OQ-3 基線）；`#toastAction` 在休息模式仍為綠色 `#2e8b74`（OQ-2 基線）。
- 可讀性相容性（已核准）：白字對 `#d95030` 為 **4.09:1**（未達 WCAG AA 4.5:1），hover 合成色 `#e85633` 約 **3.61:1**；相較 TASK-0001 的 17.40:1 為可讀性退化，依 OQ-1(a) 明示接受，並須於驗收證據揭露。非文字邊界（如按鈕輪廓）對白卡 `#ffffff` 4.09:1、對 `#fdeee9` 3.62:1、對頁面底色 `#faf7f4` 3.83:1，皆 ≥3:1。
- 無障礙：模式區分仍由圓環、列底色、checkbox、focus 邊框、文字標籤（「專注中…」／「休息中…」、「專注」／「休息」）承擔，非僅靠按鈕顏色；紅綠 accent 等亮度（1.02:1）為既有現象，不在本次範圍；既有 hover／transition／`:disabled` 保留，不新增 `:focus-visible` 等規則。
- 舊資料：`localStorage` 舊格式完全相容，無變化。
- 文件相容性：依 OQ-6 基線不更新 `icm/system-map`（與 `icm/system-map/CHANGE-IMPACT.md §6` 要求不同步），於結案證據明確揭露。

## 12. Migration, Rollback and Recovery

- **遷移**：無。無資料、介面或設定變更；既有 `localStorage` 資料直接可用。
- **部署**：無部署流程或組建；使用者重新載入 `index.html` 即生效。無需清除快取資料（必要時瀏覽器強制重新載入）。
- **回滾**：將 `index.html:11` 還原為 `--btn-accent: #1a1a1a;`（或 `git revert` 對應實作提交）。單行操作，不影響任何已儲存資料或 DOM 契約。
- **復原**：無需資料修復；回滾後兩模式按鈕恢復近黑 `#1a1a1a` 白字。

## 13. Testing Strategy

依 `icm/knowledge/testing-standards.md` 與 `icm/pipeline/04_validation/references/manual-test-checklist.md`，本儲存庫無自動化測試框架；由工程師執行檢查並提交證據，QA 獨立重跑，架構師不代為宣稱已測試。

**必要手動檢查集合**：
- `SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01`（依 `icm/system-map/CHANGE-IMPACT.md §6` 與分析 §13）。
- 不需為本 CSS 值變更執行不相關檢查（如 `FINISH-01`、`PERSIST-*`、`AUDIO-01`、`TODO-02`、`TITLE-01`），除非 QA 另行要求；未執行項須標 `NOT TESTED`，不得暗示已測。

**驗收條件對應（需求 v2 AC-1～AC-6；分析 v1 §11 細項）**：

| AC | 驗證方法 |
|---|---|
| AC-1 | DevTools Computed 檢查四類按鈕於兩模式：`background-color` = `rgb(217, 80, 48)`、`color` = `rgb(255, 255, 255)`；`.task.current .play-btn` 的 `border-color` = `rgb(217, 80, 48)`（需新增任務並設為目前任務） |
| AC-2 | 操作開始／暫停／繼續／重置、新增／勾選／刪除／清除已完成／設定與取消目前任務、模式切換／跳過，行為與文字與修改前一致、console 無錯誤（`SMOKE-01`～`SMOKE-03`、`TODO-01`） |
| AC-3 | 兩模式下檢查非按鈕 accent（`#ringProgress` stroke `rgb(217, 80, 48)`／`rgb(46, 139, 116)`、checkbox `accent-color`、`.task.current` 底色 `rgb(253, 238, 233)`／`rgb(233, 244, 240)`、`#taskInput:focus` 邊框、非 current `.play-btn:hover` 邊框／文字）、次要按鈕樣式、`#toastAction` 仍為 `var(--accent)`（`index.html:312`） |
| AC-4 | 以 WCAG 2.x 公式實算並記錄：白字／`#d95030` ≈ **4.09:1**、hover `#e85633` ≈ **3.61:1**；明確記載「未達 AA 4.5:1，經使用者 entry 003 核准接受」，不宣稱通過 AA |
| AC-5 | `git status --porcelain` 僅含任務文件與 `index.html`；`git diff -- index.html` 僅 `index.html:11` 一行值變更，HTML 與 `<script>` 零變更；`grep -n 'btn-accent' index.html` 仍為 1 處宣告、5 處引用 |
| AC-6 | `THEME-01`（>820px 雙欄、≤820px 單欄、無裁切）、`REG-01`（Network 零外部請求、console 無錯誤） |

**證據規則**：記錄瀏覽器／OS、`file://` 開啟方式、確切步驟、觀察值（computed style 值、對比算式與結果、console／Network 觀察）與 PASS／FAIL／NOT TESTED；不得捏造結果。

**無瀏覽器環境之處理原則**：
- 可在無瀏覽器環境執行的靜態檢查：`git status --porcelain`、`git diff -- index.html`、`grep -n`（宣告與引用計數）、以 WCAG 公式重算對比（記錄工具／算式）。
- 所有需真實瀏覽器的檢查（computed style、互動、`THEME-01`、`REG-01`、console 觀察）**不得以推論或 mock 結果標為 PASS**，必須標記為 `NOT TESTED` 並註明原因（例如「環境無可用瀏覽器」）；若此情形使驗收無法完成，工程師應停止並回報阻礙（BLOCKED），由協調者／QA 決定後續，不得自行安裝相依、建立測試框架或宣稱完成。
- 待有瀏覽器環境時由 QA 獨立重跑；本設計不要求新增自動化測試基礎設施。

## 14. Risks and Unresolved Decisions

**已決事項（`approval-log.md` entry 003；本設計不重開）**：OQ-1(a) 維持 `#d95030` 並接受 AA 未達標；OQ-2～OQ-7 保留基線（`#toastAction` 不改、接受休息模式雙色調、`--btn-accent` 名稱維持、既有 hover 規則維持、`icm/system-map` 文件不更新並於結案揭露、停用狀態合成對比列未來觀察）。目前**無未決問題**；若實作中出現新事實或需變更上述決定（例如改採達 AA 紅色或將 `#toastAction` 納入），須停止並提出變更請求／重新核准。

| ID | 風險 | 可能性／影響 | 緩解 |
|---|---|---|---|
| R-1 | 誤改 `--accent`／`--accent-soft` 或新增 `break` 覆寫，導致非按鈕 accent 或休息模式按鈕行為偏離 | 低／高 | 僅改 `index.html:11` 值；`git diff` 審查單行；AC-1／AC-3 兩模式檢查 |
| R-2 | WCAG AA 未達標（4.09:1，hover 3.61:1） | 已發生／已接受 | 屬 OQ-1(a) 明示接受；AC-4 實測並揭露，不宣稱合規；於結案證據記錄 |
| R-3 | 休息模式紅按鈕＋綠 accent 雙色調造成誤解（以為主題未切換） | 中／低 | 屬 OQ-3 基線已接受；驗證者於兩模式目視確認並對照 AC-3 |
| R-4 | `#toastAction` 在休息模式仍綠色，與紅色按鈕不一致 | 低／低 | OQ-2 基線不改；於結案證據揭露；若未來納入需另案核准 |
| R-5 | 未來若為範圍內按鈕新增停用邏輯，`opacity: 0.45` 紅底合成對比約 1.85:1（既有近黑底約 2.88:1） | 低／低 | 目前無停用邏輯；列為未來觀察（OQ-7），本次不變更 |
| R-6 | CSS 值／名稱拼字錯誤造成樣式靜默失效 | 低／中 | 保留 token 名稱僅改值；DevTools computed style 逐項檢查；`REG-01` console 零錯誤 |
| R-7 | `icm/system-map` 文件與程式碼不同步（與 `CHANGE-IMPACT §6` 要求不一致） | 中／低 | OQ-6 基線不更新；於結案證據明確揭露 |
| R-8 | 紅綠 accent 等亮度（1.02:1），色覺辨識僅靠色相 | 既有／低 | 非本次變更；模式有文字標籤輔助；僅記錄 |
| R-9 | 誤改 HTML／JS 造成功能回歸 | 低／高 | 僅改 CSS 一行；`git diff` 確認 HTML／`<script>` 零變更；執行 `SMOKE-*`、`TODO-01` |

## 15. Approval
- Version: v1
- Decision: Pending
- User approval reference / exact wording: （待使用者於設計關卡明確核准；架構師不代填）

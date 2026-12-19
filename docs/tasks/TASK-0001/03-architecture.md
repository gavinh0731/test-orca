# Software Architecture

- Task ID: TASK-0001
- Analysis version: v1（已核准；來源：`docs/tasks/TASK-0001/02-analysis.md` v1、`approval-log.md` entry 003）
- Architecture version: v1
- State: DRAFT

## 1. Design Summary

僅修改 `index.html` 的 `<style>` 區塊，將已核准範圍內的四類主題色按鈕改為固定近黑 `#1a1a1a` 白字，且**不透過修改 `--accent`** 實作。

具體做法：在 `:root`（`index.html:8-19`）新增一個只供按鈕使用的主題 token `--btn-accent: #1a1a1a;`，並把下列四個選擇器的 `background`／`border-color` 由 `var(--accent)` 改為 `var(--btn-accent)`：

| 目標按鈕選擇器 | 目前宣告 | 新宣告 | 證據 |
|---|---|---|---|
| `.mode-switch button.active` | `background: var(--accent);` | `background: var(--btn-accent);` | `index.html:87-91` |
| `.btn-primary` | `background: var(--accent);` | `background: var(--btn-accent);` | `index.html:141-151` |
| `.btn-add` | `background: var(--accent);` | `background: var(--btn-accent);` | `index.html:188-197` |
| `.task.current .play-btn` | `background: var(--accent); border-color: var(--accent);` | `background: var(--btn-accent); border-color: var(--btn-accent);` | `index.html:225-229` |

`--accent` 與 `--accent-soft` 的定義與所有非按鈕用途維持不變（`index.html:9-10`、`20-23`、`99-104`、`187`、`209`、`224`、`238-244`）。`--btn-accent` 不在 `body[data-mode="break"]` 覆寫，因此專注與休息模式皆為 `#1a1a1a`（符合 A2）。HTML、class/id、JavaScript、`localStorage` 完全不變（FR-7、BR-2、BR-5）。

未決問題（OQ-1 `#toastAction`、OQ-2 `icm/system-map` 文件、OQ-3 hover 樣式）皆不納入基線；其建議選項與影響列於 §14 供設計關卡明確決定。

## 2. Design Goals and Non-goals

**Goals**
- G-1：四類核准按鈕在專注與休息模式皆為 `#1a1a1a` 背景、白字；`.task.current .play-btn` 邊框同色（FR-1～FR-4、AC-1、AC-2）。
- G-2：非按鈕 accent 元素（圓環、checkbox、`.task.current` 列底色、`#taskInput:focus`、非 current `.play-btn:hover`）與次要按鈕維持原樣（FR-5、FR-6、AC-3、AC-4）。
- G-3：維持 `body[data-mode]` 仍驅動主題 accent 的契約（BR-3、`SMOKE-03`）。
- G-4：最小 diff、零功能／結構變更、單一檔案、無新依賴（BR-2、BR-5、NFR-1、NFR-4、NFR-5）。

**Non-goals**
- 不改 JS 邏輯、事件、DOM 結構、id、class、文字、`localStorage`（FR-7）。
- 不修改 `--accent` 或任何非按鈕規則（A1）。
- 不新增 hover／focus／disabled／深色模式樣式（基線；OQ-3 為選配）。
- 不新增建置流程、外部資源、測試框架（NFR-1、`icm/knowledge/testing-standards.md:1-4`）。
- 不更新 `icm/system-map`（基線依核准範圍；OQ-2 待決）。

## 3. Alternatives Considered
| Option | Advantages | Disadvantages | Decision |
|---|---|---|---|
| A. 在 `:root` 新增按鈕專用 token `--btn-accent`，四個選擇器改引用 | 單一真實來源；沿用現有 CSS 變數慣例（`index.html:8-19`）；不影響 `--accent` 的非按鈕使用者；未來色值或模式策略調整僅改一處 | 多一行變數宣告與 5 處 `var()` 取代 | **採用（基線）** |
| B. 四個選擇器直接硬編碼 `#1a1a1a` | 行數最少；無新 token | 色值重複 5 次；與現有 `--accent` token 風格不一致；若 Q4／OQ-1 需調整需多處修改 | 不採用 |
| C. 直接把 `--accent` 改為 `#1a1a1a` | 改動最少 | 違反 A1：圓環、checkbox、列底色、focus 邊框、非 current `.play-btn:hover` 同步變黑；破壞 BR-3／`SMOKE-03` | 拒絕 |
| D. 在 `body[data-mode="break"]` 各別覆寫按鈕專用變數 | 保留未來兩模式不同按鈕色的彈性 | A2 已決議兩模式皆黑；多餘複雜度與死碼 | 不採用 |
| E. 新增 HTML class 或內嵌 style 覆寫 | — | 變更 HTML 結構，超出「僅 CSS」與 FR-7；增加不必要 diff | 拒絕 |

## 4. Proposed Architecture

單一檔案、單一 `<style>` 內的 CSS token 層：

```
:root {
  --accent: #d95030;        /* 既有：模式 accent，非按鈕元素使用；不變 */
  --accent-soft: #fdeee9;   /* 既有；不變 */
  --btn-accent: #1a1a1a;    /* 新增：按鈕主題色，兩模式固定；不覆寫 */
  ...
}
body[data-mode="break"] {
  --accent: #2e8b74;        /* 不變 */
  --accent-soft: #e9f4f0;   /* 不變 */
}
```

資料流（僅 CSS 解析與套用，無新增 JS）：
- `body[data-mode]`（由 `setMode()` `index.html:636-644` 與初始化 `index.html:831` 寫入）仍切換 `--accent`／`--accent-soft`，影響圓環、checkbox、列底色、輸入框 focus、非 current `.play-btn:hover`。
- 四個目標按鈕只讀取 `--btn-accent`，與 `data-mode` 無關。
- 其餘 hover／transition／`:disabled` 規則（`index.html:33`、`152`、`198`、`85`、`150`、`196`、`222`、`224`）維持不變。

驗證 `--btn-accent` 的實際解析：`#1a1a1a` 對 `#fff` 對比約 17.4:1（NFR-2）。

## 5. Module / Component Changes

唯一受影響產品檔案：`index.html`（`<style>` 區塊 `index.html:7-335`）。元件地圖：`ui-shell`（`icm/system-map/COMPONENTS/ui-shell.md:15-18`、`46-53`）。

| 變更 | 位置（現況） | 內容 |
|---|---|---|
| CSS token | `index.html:8-19` `:root` | 新增 `--btn-accent: #1a1a1a;` |
| 模式切換選中項 | `index.html:87-91` | `.mode-switch button.active` `background: var(--btn-accent);`（保留 `color: #fff; box-shadow`） |
| 主行動按鈕 | `index.html:141-151` | `.btn-primary` `background: var(--btn-accent);`（保留其餘屬性與 `transition`） |
| 新增按鈕 | `index.html:188-197` | `.btn-add` `background: var(--btn-accent);`（保留其餘屬性與 `transition`） |
| 目前任務播放鈕 | `index.html:225-229` | `.task.current .play-btn` `background` 與 `border-color` 改 `var(--btn-accent)`（保留 `color: #fff;`） |

未變更（明確清單）：`.mode-switch button`（`index.html:77-86`）、`.play-btn`（`210-223`）、`.play-btn:hover`（`224`）、`.btn-ghost`（`153-162`）、`.del-btn`（`258-271`）、`.btn-clear`（`279-286`）、`#toastAction`（`310-319`，基線）、`#toastClose`（`320-326`）、`#ringProgress`（`99-104`）、`#taskInput:focus`（`187`）、`.task.current`（`209`）、checkbox（`238-244`）、`button:disabled`（`33`）、響應式規則（`329-334`）及全部 HTML/JS（`336-838`）。

## 6. API / Interface Contracts

- 無網路 API、CLI、模組匯出（`icm/system-map/INTERFACES.md:1-5`、`57-70`）。
- **內部 CSS 契約（新增）**：`--btn-accent` 僅供按鈕主題色使用；文件內不得被 `body[data-mode]` 覆寫（基線）。
- **既有契約不變**：DOM id 與 `data-mode`（`INTERFACES.md:32-55`）、`localStorage` 快照（`INTERFACES.md:7-30`）、`showToast(msg, action)` 回呼（`INTERFACES.md:72-77`）。
- 選擇器契約保留：JS 依賴 `.active`（`index.html:604-605`）、`.current`／`done`（`index.html:744`）、`.play-btn`（`index.html:752`）等 class；本設計不更名、不新增 class。
- CSS 特異性檢查：`.task.current .play-btn`（0,3,0，`index.html:225-229`）優先於 `.play-btn:hover`（0,2,0，`index.html:224`），與修改前相同，目前任務按鈕 hover 時仍維持 current 樣式。
- 選配（需另行核准，未列入基線）：
  - OQ-1 選 (a)：`#toastAction`（`index.html:310-319`）`background` 改 `var(--btn-accent)`；等同將契約延伸至 toast 動作按鈕。
  - OQ-3 核准調整：新增 hover token（例如 `--btn-accent-hover`）並改 `.btn-primary:hover`／`.btn-add:hover`（`index.html:152`、`198`）的行為；需明示是否移除或保留 `filter: brightness(1.07)`。

## 7. Data Model and Database Changes

無。`localStorage` 鍵 `pomodoro-day-<YYYY-MM-DD>`、`state` 結構（`tasks`、`currentId`、`focusCount`）與任務欄位（`id`、`text`、`done`、`tomatoes`）完全不變（`index.html:455-475`、`816`；`icm/system-map/INTERFACES.md:7-30`）。無資料庫、無遷移、無 backfill。

## 8. Security and Permissions

無影響。不新增網路請求、外部資源、inline 事件、動態 HTML 插入或輸入處理；既有 `textContent` 防注入維持（`index.html:761-762`）。無權限或憑證流程。CSS 變更不擴大信任邊界。

## 9. Error Handling / Observability

- 無新增執行期錯誤路徑；JS 不改，既有 `try/catch`（`index.html:456-473`、`531-539`）不變。
- 風險：CSS 變數拼字錯誤會使 `background` 變為無效而默默退回（透明），且無執行期錯誤。緩解：驗證階段以 DevTools computed style 檢查四類按鈕與非按鈕元素（AC-1～AC-4），並確認無 console 錯誤（REG-01）。
- 不新增日誌或監控；驗證觀測面為瀏覽器 DevTools（Elements/Computed、Console、Network）與 `git diff -- index.html`（`icm/knowledge/testing-standards.md:25-29`）。

## 10. Performance / Reliability

- 效能：CSS 宣告數由 0 增加 1 個 custom property（NFR-4）；無新增選擇器、無 JS、無網路、無執行期計算。
- 可靠性：靜態樣式，無狀態或計時器影響；`body[data-mode]` 切換與圓環 `stroke` 過渡（`index.html:101`）保持不變。原按鈕的 `transition` 中 `background 0.3s` 因背景固定而不再產生可見變化，但保留宣告可最小化 diff 且不影響其他屬性。

## 11. Compatibility

- 純靜態單檔、`file://` 可開啟、無建置／依賴（NFR-1；`icm/knowledge/coding-standards.md:8-13`）。
- 使用既有 CSS 自訂屬性機制（`index.html:8-23`），不引入新瀏覽器 API 或語法。
- 既有版面、響應式斷點 820px、控制項尺寸（`.btn-primary min-width:132px` `index.html:149`；`.play-btn` 30×30px `index.html:212-213`）不變（NFR-3、`THEME-01`）。
- 視覺相容性取捨：兩模式的按鈕色不再區分（已核准 A2）；模式區分仍透過非按鈕 accent 呈現（BR-3）。
- 文件相容性：`icm/system-map/CHANGE-IMPACT.md:9-13`、`67-75` 要求主題變更後更新卡片與重建索引；基線因需求範圍限定 `index.html` 而不執行，此不一致列為 OQ-2 風險揭露（見 §14）。

## 12. Migration, Rollback and Recovery

- 遷移：無（無資料或介面變更）。
- 部署：無部署流程；使用者直接開啟 `index.html`。
- 回滾：還原 `index.html` 的 CSS 變更即可（反轉 5 處取代與 1 行新增，或 `git revert` 單一實作提交）；不影響任何已儲存資料，不需資料修復。
- 回滾後 `localStorage` 與 DOM 契約完全相容。

## 13. Testing Strategy

依 `icm/knowledge/testing-standards.md` 與 `icm/pipeline/04_validation/references/manual-test-checklist.md`，無自動化框架；由工程師提交證據，QA 獨立重跑。

**必要手動檢查（依 `CHANGE-IMPACT.md §6` 與分析建議集合）**：
- `THEME-01`（版面／響應式）、`SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`REG-01`。
- 若 OQ-1 選 (a) 或需觀察 toast：另執行 `FINISH-01`（或以本機暫時時鐘覆寫，不提交）以觸發 `#toastAction`（`index.html:675-685`）。

**逐項驗證映射（AC-1～AC-9）**：
| AC | 檢查方法 |
|---|---|
| AC-1 | DevTools 檢視 `.btn-primary`、`.btn-add`、`.mode-switch button.active`、`.task.current .play-btn` 的 computed `background-color` 為 `rgb(26, 26, 26)`、`color` 為 `rgb(255, 255, 255)`；後者 `border-color` 同為 `rgb(26, 26, 26)`（需先新增並設為目前任務） |
| AC-2 | 切換至休息模式（點「休息」或「跳過」）後重複 AC-1 computed 檢查，確認非 `rgb(46, 139, 116)` |
| AC-3 | 兩模式下檢查 `#ringProgress` computed `stroke`（`rgb(217, 80, 48)`／`rgb(46, 139, 116)`）、checkbox `accent-color`、`.task.current` `background-color`（`rgb(253, 238, 233)`／`rgb(233, 244, 240)`）、`#taskInput:focus` `border-color`、非 current `.play-btn:hover` 的 `border-color`／`color` |
| AC-4 | 比較次要按鈕（`.btn-ghost`、`.btn-clear`、`.del-btn`、非 current `.play-btn`、`#toastClose`）before/after 樣式（可由前一提交對照） |
| AC-5 | 執行 `SMOKE-02`、`SMOKE-03`、`TODO-01` 操作，文字與狀態不變、console 零錯誤 |
| AC-6 | 執行 `THEME-01`（>820px 雙欄、≤820px 單欄）與 `REG-01`（Network 零外部請求、console 零錯誤） |
| AC-7 | 對比度公式核對 `#ffffff` vs `#1a1a1a`（約 17.4:1）≥ 4.5:1 |
| AC-8 | `git status --porcelain` 與 `git diff -- index.html`：僅 `<style>` 內 CSS 有變更；HTML/JS 及其他檔案零變更 |
| AC-9 | 檢視 hover 時 filter／transition 與 `button:disabled` opacity 規則仍在；`#toastAction` 依基線不變 |

**安全儲存庫檢查**：`git diff -- index.html`、`git status --porcelain`；若 OQ-2 核准，另執行 `node _tools/index.mjs system-map/COMPONENTS system-map/processes` 與 `node _tools/links.mjs`（`icm/knowledge/testing-standards.md:27-29`）。

**證據要求**：記錄瀏覽器／OS、`file://` 開啟方式、確切步驟、觀察值與 PASS/FAIL/NOT TESTED；不得捏造命令輸出。

## 14. Risks and Unresolved Decisions

**未決問題（需使用者於設計關卡明確決定；基線不代決）**：
- **OQ-1 `#toastAction`**（`index.html:310-319`、`406`）：目前以 `var(--accent)` 著色，未列入需求列舉的四類。
  - 基線：維持現行（隨模式 accent 變色，仍為白字）。
  - 建議選項 (a)：一併改為 `var(--btn-accent)`，符合 A1「所有帶主題色的按鈕」字面並統一視覺；代價：與 toast 底色 `#2b2420`（`index.html:294`）明度接近，按鈕輪廓較不明顯，驗證需額外觸發 `FINISH-01`。
  - 影響：僅多一處 CSS 變更與一項手動檢查；JS 不變。若選 (a)，須在實作前納入核准範圍。
- **OQ-2 `icm/system-map` 文件更新**（`CHANGE-IMPACT.md:9-13`、`67-75`）：需求範圍限定 `index.html`。
  - 基線：不更新系統地圖文件；於結案證據揭露 `ui-shell` 卡片驗證日期／提交仍為 `29049e7`、未反映新樣式。
  - 建議：若團隊要求地圖與程式碼一致，核准為期文件同步的額外工作（僅限 `icm/system-map/COMPONENTS/ui-shell.md` 形狀與驗證欄位等，並重建索引／連結）；不影響產品程式碼與驗收行為。
- **OQ-3 hover 樣式**（`index.html:152`、`198`）：`filter: brightness(1.07)` 套在 `#1a1a1a` 上僅約 `#1c1c1c`，視覺回饋極弱。
  - 基線（建議）：維持既有 hover 規則，符合最小變更；由 QA 實測確認可接受度。
  - 選配：若要求明顯回饋，可新增 hover 背景色（例如 `#333`）並移除或保留 filter；需明確核准並納入 `THEME-01`／AC-9 調整。此為行為外觀變更，不在基線。

**風險**：
- R-1（中）誤改 `--accent`：以 token 隔離並以 AC-3 逐項核對兩模式；程式碼審查確認 `index.html:9-10`、`20-23` 未變。
- R-2（中）`#toastAction` 範圍歧義：交付物已明確標示基線與選配，待設計核准回覆 OQ-1 後才變更。
- R-3（低）hover 回饋弱（見 OQ-3）：先以最小變更加 QA 實測揭露。
- R-4（低）CSS 拼字錯誤導致樣式靜默失效：以 computed style 檢查與 diff 審查緩解。
- R-5（低）既有 `01-requirement.md` 標頭狀態欄仍為 `PENDING_REQUIREMENT_APPROVAL`（分析 §8 已記錄）；不屬於本設計實作，由需求接收後續維護。
- R-6（低）文件不同步（OQ-2）：於結案證據揭露或經核准後同步。

## 15. Approval
- Version: v1
- Decision: Pending
- User approval reference / exact wording:

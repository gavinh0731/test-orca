# Implementation Plan

- Task ID: TASK-0001
- Architecture version: 03-architecture.md v1（DRAFT，待核准）
- Plan version: v1
- State: DRAFT

## 1. Preconditions

- 需求 `docs/tasks/TASK-0001/01-requirement.md` v1 已核准（`approval-log.md` entry 001；A1–A4 已接受）。
- 分析 `docs/tasks/TASK-0001/02-analysis.md` v1 已核准（entry 003）。
- 設計 `docs/tasks/TASK-0001/03-architecture.md` v1（本計畫搭配文件）取得使用者明確核准，並在 `approval-log.md` 記錄。
- 使用者的設計核准需一併回答或明確保留 OQ-1（`#toastAction`）、OQ-2（`icm/system-map` 文件）、OQ-3（hover 樣式）：「保留基線」或選定選項。基線為：OQ-1 不改、OQ-2 不改文件、OQ-3 維持既有 hover 規則。
- 工作目錄乾淨或僅含本任務文件；工程師不修改已核准文件、不建立 `05-verification.md`。

## 2. Ordered Work Items
| ID | Work item | Files / modules | Depends on | Completion evidence |
|---|---|---|---|---|
| WI-0 | 確認設計核准內容與 OQ-1／OQ-2／OQ-3 決定已記錄於 `approval-log.md`；若任一選項不同於基線，先取得明確設計核准再納入 | `docs/tasks/TASK-0001/approval-log.md`（由需求接收維護） | 設計核准 | approval-log 條目與可執行範圍紀錄 |
| WI-1 | 在 `:root` 新增 `--btn-accent: #1a1a1a;`（保持既有變數與 `body[data-mode="break"]` 不變） | `index.html`（`index.html:8-19`） | WI-0 | `git diff -- index.html` 顯示僅新增一宣告 |
| WI-2 | `.mode-switch button.active` 的 `background` 改為 `var(--btn-accent)` | `index.html`（`index.html:87-91`） | WI-1 | diff 僅該行；保留 `color: #fff; box-shadow` |
| WI-3 | `.btn-primary` 的 `background` 改為 `var(--btn-accent)` | `index.html`（`index.html:141-151`） | WI-1 | diff 僅該行；保留 transition 與其餘屬性 |
| WI-4 | `.btn-add` 的 `background` 改為 `var(--btn-accent)` | `index.html`（`index.html:188-197`） | WI-1 | diff 僅該行；保留 transition 與其餘屬性 |
| WI-5 | `.task.current .play-btn` 的 `background` 與 `border-color` 改為 `var(--btn-accent)` | `index.html`（`index.html:225-229`） | WI-1 | diff 僅該兩行；保留 `color: #fff`；`.play-btn` 與 `.play-btn:hover` 未變 |
| WI-6（條件式，僅 OQ-1 選 (a) 時） | `#toastAction` 的 `background` 改為 `var(--btn-accent)` | `index.html`（`index.html:310-319`） | WI-0、WI-1 | diff 僅該行；未核准則不可執行 |
| WI-7（條件式，僅 OQ-3 核准調整時） | 依核准內容新增 hover token 並調整 `.btn-primary:hover`／`.btn-add:hover` | `index.html`（`index.html:8-19`、`152`、`198`） | WI-0、WI-1 | 顯示核准的 hover 色值與仍保留的規則；未核准則不可執行 |
| WI-8（條件式，僅 OQ-2 核准時） | 更新 `ui-shell` 系統地圖卡片形狀／驗證日期／提交，並重建索引、連結檢查 | `icm/system-map/COMPONENTS/ui-shell.md`、`icm/_index/`（由工具產生）、相關文件 | WI-5 | 文件 diff、`node _tools/index.mjs system-map/COMPONENTS system-map/processes`、`node _tools/links.mjs` 輸出；未核准則不可執行 |
| WI-9 | 執行手動檢查與安全儲存庫檢查，提交實作證據（不建立 `05-verification.md`） | 任務證據（由工程師於工作回報記錄） | WI-2～WI-5（及已核准之條件項） | 手動檢查 ID 與 PASS/FAIL/NOT TESTED、瀏覽器／OS、computed style 觀察值、`git diff -- index.html`、`git status --porcelain` |

順序備註：WI-1 先行以建立 token；WI-2～WI-5 相互獨立，可同一提交完成；WI-6～WI-8 為條件式且不得在無明確核准下執行。

## 3. Test Plan

**手動檢查集合（依 `icm/system-map/CHANGE-IMPACT.md:67-75` 與分析 §13）**：
- `THEME-01`、`SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`REG-01`。
- 若 OQ-1 選 (a) 或需查驗 toast 動作按鈕：加做 `FINISH-01`（可等待完整時段，或使用不提交的本機時鐘覆寫；`icm/knowledge/testing-standards.md:19-24`）。
- 不執行與本 CSS 變更無關的檢查除非 QA 另行要求（如 `TODO-02`、`PERSIST-*`、`AUDIO-01`、`TITLE-01`），但不得因省略而宣稱已測。

**驗收條件對應（AC-1～AC-9）**：
- AC-1／AC-2：DevTools computed style 檢查四類目標按鈕於專注／休息模式的 `background-color`（`rgb(26, 26, 26)`）、`color`（`rgb(255, 255, 255)`）與 `.task.current .play-btn` `border-color`（`rgb(26, 26, 26)`）；需先新增至少一項任務並點 `.play-btn` 設為目前任務（`index.html:772-777`）。
- AC-3：兩模式下檢查 `#ringProgress` stroke、checkbox `accent-color`、`.task.current` 背景、`#taskInput:focus` 邊框、非 current `.play-btn:hover` 邊框／文字仍為模式 accent。
- AC-4：次要按鈕樣式與修改前一致（對照前版或 computed style 檢查）。
- AC-5：操作 `SMOKE-02`、`SMOKE-03`、`TODO-01`，文字、狀態與事件行為不變，console 零錯誤。
- AC-6：`THEME-01`（>820px 雙欄、≤820px 單欄、無裁切）與 `REG-01`（Network 零外部請求、console 零錯誤）。
- AC-7：對比度核對（`#ffffff` vs `#1a1a1a` 約 17.4:1）。
- AC-8：`git status --porcelain` 與 `git diff -- index.html` 確認僅 `<style>` CSS 變更；HTML、`<script>`、其他檔案零變更。
- AC-9：hover 時既有 transition／filter 與 `button:disabled` opacity 規則仍在（`index.html:33`、`150`、`152`、`196`、`198`）。

**安全儲存庫檢查**：`git diff -- index.html`、`git status --porcelain`；若 OQ-2 核准，加做 `node _tools/index.mjs system-map/COMPONENTS system-map/processes` 與 `node _tools/links.mjs`。

**證據規則**：由工程師提供可重現步驟、瀏覽器／OS、`file://` 開啟方式與觀察值；QA 獨立重跑並記錄於其後續 `05-verification.md`（本階段不建立）。未執行項目標 `NOT TESTED`。

## 4. Migration / Configuration Steps

無資料遷移、無設定變更、無建置或部署步驟。變更僅為 `index.html` 內 CSS；瀏覽器重新載入即生效。若 OQ-2 核准，僅文件索引重建與連結檢查（見 WI-8）。

## 5. Risks and Mitigations

| 風險 | 可能性／影響 | 緩解 |
|---|---|---|
| 誤改 `--accent` 導致非按鈕 accent 變黑（違反 A1） | 中／中 | 使用獨立 `--btn-accent`；程式碼審查確認 `index.html:9-10`、`20-23` 未動；AC-3 兩模式核對 |
| 設計核准未回答 OQ-1～OQ-3 導致範圍歧義 | 中／中 | 基線明確：皆不改；條件式 WI-6～WI-8 僅在書面核准後執行 |
| hover 回饋在近黑底上變弱（OQ-3） | 高／低 | 基線維持既有規則；QA 實測並在證據中揭露；如需改善另行核准變更請求 |
| CSS 拼字錯誤造成樣式靜默退回 | 低／低 | DevTools computed style 逐項檢查；diff 審查；console 零錯誤確認 |
| 誤改 HTML/JS 造成功能回歸 | 低／高 | 只改 CSS；`git diff -- index.html` 確認零 HTML/JS 變更；執行 `SMOKE-02`、`SMOKE-03`、`TODO-01` |
| `icm/system-map` 文件與程式碼不同步（OQ-2 未核准） | 低／低 | 於結案證據揭露；若核准則執行 WI-8 |
| 既有 `01-requirement.md` 標頭狀態欄陳舊（R-5） | 低／低 | 非產品程式碼變更；由需求接收維護 |

## 6. Explicitly Prohibited Actions

- 不得修改 `--accent`、`--accent-soft` 或其 `body[data-mode="break"]` 定義，不得將非按鈕 accent 元素改為黑色。
- 不得修改任何 HTML 結構、DOM id、class 名稱、文字內容、`<script>` 或 `localStorage` 邏輯。
- 不得修改已核准文件（`01-requirement.md` v1、`02-analysis.md` v1）；不得建立 `05-verification.md`。
- 不得在未取得明確設計核准／OQ 決定前執行條件式 WI-6（`#toastAction`）、WI-7（hover 調整）、WI-8（`icm/system-map` 文件更新）。
- 不得新增檔案、外部 CSS/JS/字型/圖片、依賴、建置步驟或網路請求。
- 不得新增或移除既有 hover／transition／`:disabled` 規則（除 WI-7 經核准外）。
- 不得自行擴大範圍至次要按鈕、深色模式、`:focus-visible` 或版面調整。
- 不得捏造測試結果或聲稱未執行的檢查已通過。

## 7. Completion Checklist

- [ ] 設計 v1 已於 `approval-log.md` 記錄使用者明確核准，且 OQ-1～OQ-3 決定已記錄或明確保留基線。
- [ ] `index.html` 僅變更 §5 所列 CSS 宣告（及經核准之條件項）。
- [ ] `git diff -- index.html` 顯示無 HTML/JS 變更；`git status --porcelain` 僅含預期檔案。
- [ ] AC-1～AC-9 全部檢查並有證據（PASS／FAIL／NOT TESTED 均明確標示）。
- [ ] 手動檢查集合（必要項＋經核准條件項）已執行並記錄瀏覽器／OS／步驟／觀察值。
- [ ] 無 console 錯誤、零外部網路請求。
- [ ] 若任何檢查失敗，未宣稱完成，回報缺陷並等待指示。
- [ ] 實作證據已提交 QA 獨立驗證；未自行建立 `05-verification.md`。

## 8. Approval
- Version: v1
- Decision: Pending
- User approval reference / exact wording:

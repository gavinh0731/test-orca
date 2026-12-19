# Implementation Report

- Task ID: TASK-0001
- Approved architecture version: `03-architecture.md` v1 + `04-implementation-plan.md` v1（核准紀錄：`approval-log.md` entry 004；OQ-1／OQ-2／OQ-3 皆保留基線）
- Implementation version: v1
- State: PENDING_VERIFICATION
- Date: 2026-12-19
- Engineer environment: Linux；Node.js v23.6.0；`index.html` 靜態單檔（`file://`）；本機未安裝可用瀏覽器（`chromium`／`chromium-browser`／`google-chrome`／`firefox` 皆找不到）

## 1. Summary

依已核准之 `03-architecture.md` v1 與 `04-implementation-plan.md` v1，僅修改 `/home/gavin/share/test-orca/index.html` 的 `<style>` 區塊，執行 WI-1～WI-5：

- WI-1：於 `:root` 新增 `--btn-accent: #1a1a1a;`（現行 `index.html:11`），`--accent`、`--accent-soft` 與 `body[data-mode="break"]` 覆寫完全不變。
- WI-2：`.mode-switch button.active` 的 `background` 改為 `var(--btn-accent)`（現行 `index.html:89`）。
- WI-3：`.btn-primary` 的 `background` 改為 `var(--btn-accent)`（現行 `index.html:143`）。
- WI-4：`.btn-add` 的 `background` 改為 `var(--btn-accent)`（現行 `index.html:190`）。
- WI-5：`.task.current .play-btn` 的 `background` 與 `border-color` 改為 `var(--btn-accent)`（現行 `index.html:227-228`）。

未執行條件式 WI-6（`#toastAction`）、WI-7（hover 調整）、WI-8（`icm/system-map` 文件更新），因 OQ-1／OQ-2／OQ-3 均核准保留基線且未另行核准。未修改 HTML 結構、DOM id/class、`<script>`/JS、`localStorage`、次要按鈕、非按鈕 accent 元素、hover／transition／`:disabled` 規則或任何其他產品檔案。未修改已核准文件，未建立 `05-verification.md`。

## 2. Files Changed

| File | Change | Reason |
|---|---|---|
| `index.html` | `:root` 新增 `--btn-accent: #1a1a1a;`（+1 行，`index.html:11`） | WI-1：建立按鈕專用固定黑色 token，隔離非按鈕 accent（BR-1、A1） |
| `index.html` | `.mode-switch button.active` 的 `background: var(--accent)` → `var(--btn-accent)`（`index.html:89`） | WI-2：模式切換選中項按鈕改黑 |
| `index.html` | `.btn-primary` 的 `background: var(--accent)` → `var(--btn-accent)`（`index.html:143`） | WI-3：主要行動按鈕改黑 |
| `index.html` | `.btn-add` 的 `background: var(--accent)` → `var(--btn-accent)`（`index.html:190`） | WI-4：新增按鈕改黑 |
| `index.html` | `.task.current .play-btn` 的 `background` 與 `border-color` 改 `var(--btn-accent)`（`index.html:227-228`） | WI-5：目前任務播放按鈕改黑，保留 `color: #fff;` |

`git diff --stat -- index.html` 實際結果：`1 file changed, 6 insertions(+), 5 deletions(-)`。所有 diff hunk 皆位於 `<style>`（現行 `index.html:7-335`，`</style>` 在 `index.html:336`；`<script>` 起於 `index.html:411`）內，HTML／JS 區段零變更。

未由本任務修改但存在於工作目錄的項目：
- `AGENTS.md`：`git status` 先前即顯示 ` M AGENTS.md`（既有未提交修改），本任務未觸碰、未納入本任務 diff。
- `docs/`：任務文件（含本報告）為未追蹤目錄（`?? docs/`）。

## 3. Commands Executed

| Command | Actual result | Notes |
|---|---|---|
| `git status --short`（修改前） | ` M AGENTS.md` / `?? docs/` | 確認 `index.html` 修改前為乾淨狀態；`AGENTS.md` 為既有修改 |
| `node -e` 計算 `#ffffff` vs `#1a1a1a` WCAG 對比 | 輸出 `17.40` | 使用 sRGB 相對亮度公式；符合 AC-7（≥ 4.5:1） |
| `node --version` | `v23.6.0` | 供 QA 重現對比計算 |
| `command -v chromium chromium-browser google-chrome firefox` | 無輸出（找不到任何瀏覽器），`none found` | 本機無法執行瀏覽器 computed style／互動／Network 檢查 |
| `git diff -- index.html` | 僅 5 個 hunk、6 行新增／5 行刪除，全部在 `<style>` 內（`:root`、`.mode-switch button.active`、`.btn-primary`、`.btn-add`、`.task.current .play-btn`） | 確認無 HTML／JS／其他 CSS 規則變更；`#toastAction`（`index.html:312`）與 hover 規則未動 |
| `git diff --stat -- index.html` | `1 file changed, 6 insertions(+), 5 deletions(-)` | 與 WI-1～WI-5 預期相符 |
| `git diff -U0 -- index.html \| grep -E '^(@@\|\\+)'` | 新增行僅：`index.html:11`、`89`、`143`、`190`、`227`、`228` | 逐行確認變更位置 |
| `grep -n 'btn-accent' index.html` | 6 筆：`11`（宣告）、`89`、`143`、`190`、`227`、`228` | 確認 token 僅供四個目標選擇器使用 |
| `grep -n -- '--accent' index.html` | 剩餘使用：`9`、`10`、`22`、`23`（宣告）、`101`（`#ringProgress`）、`188`（`#taskInput:focus`）、`210`（`.task.current` soft）、`225`（`.play-btn:hover`）、`243`（checkbox `accent-color`）、`312`（`#toastAction`） | 確認非按鈕 accent 與 `#toastAction` 維持 `var(--accent)`／`var(--accent-soft)` 不變 |
| `grep -n '</style>\|<script' index.html` | `336:</style>`、`411:<script>` | 確認所有變更皆在 `<style>` 內，`<script>` 區段未受影響 |
| `wc -l index.html` | `839 index.html`（修改前 838 行，+1 行） | 僅新增一個 token 宣告行 |
| `git status --porcelain`（修改後） | ` M AGENTS.md` / ` M index.html` / `?? docs/` | 僅 `index.html` 為本任務修改；`AGENTS.md` 為既有修改 |
| `git diff --stat -- AGENTS.md` | `AGENTS.md \| 4 ++++`（既有修改） | 僅確認其為先前存在之修改，本任務未變更 |

## 4. Tests

本倉庫無自動化測試框架（`02-analysis.md` F-4、`icm/knowledge/testing-standards.md`）。以下逐項對應 AC-1～AC-9；凡需瀏覽器 computed style、互動或 Network 觀察者，工程師因本機無瀏覽器而標記 `NOT TESTED`，不得視為通過，須由 QA 獨立於瀏覽器重跑。靜態可驗證項目以實際命令輸出為證據。

| Test | Result | Evidence |
|---|---|---|
| AC-1（專注模式四類按鈕 computed 背景 `rgb(26, 26, 26)`、白字、`border-color`） | NOT TESTED（瀏覽器）／靜態部分 PASS | 靜態：`index.html:11` 定義 `--btn-accent: #1a1a1a;`，`index.html:89`、`143`、`190`、`227-228` 均引用 `var(--btn-accent)`；`color: #fff` 保留於 `index.html:90`、`144`、`191`、`229`。瀏覽器 computed style 尚未執行。 |
| AC-2（休息模式四類按鈕仍為 `#1a1a1a`、非 `#2e8b74`） | NOT TESTED（瀏覽器）／靜態部分 PASS | 靜態：`body[data-mode="break"]`（`index.html:20-23`）僅覆寫 `--accent`／`--accent-soft`，未覆寫 `--btn-accent`；四個目標選擇器不引用 `--accent`。瀏覽器切換模式實測尚未執行。 |
| AC-3（兩模式非按鈕 accent 元素維持原色） | NOT TESTED（瀏覽器）／靜態部分 PASS | 靜態：`grep -n -- '--accent' index.html` 顯示 `#ringProgress`（`101`）、`#taskInput:focus`（`188`）、`.task.current` soft（`210`）、`.play-btn:hover`（`225`）、checkbox `accent-color`（`243`）與 `--accent` 宣告（`9`、`22`）均未變更；`--accent-soft` 宣告（`10`、`23`）未變更。瀏覽器 computed style／hover 實測尚未執行。 |
| AC-4（次要按鈕樣式不變） | NOT TESTED（瀏覽器前後對照）／靜態部分 PASS | 靜態：`git diff -- index.html` 未涉及 `.btn-ghost`（`153-162`）、`.del-btn`（`258-271`）、`.btn-clear`（`279-286`）、非 current `.play-btn`（`210-223`）、`#toastClose`（`320-326`）。瀏覽器前後樣式對照尚未執行。 |
| AC-5（`SMOKE-02`、`SMOKE-03`、`TODO-01` 操作行為與文字不變、console 零錯誤） | NOT TESTED | 無瀏覽器可執行互動與 console 觀察；靜態上 `<script>`（`index.html:411` 起）與 HTML 零變更（diff 僅 `<style>` 行）。 |
| AC-6（`THEME-01` 版面、`REG-01` 零外部請求與 console 零錯誤） | NOT TESTED | 無瀏覽器可執行；靜態上無新增外部資源／檔案（僅編輯既有 `index.html` CSS），但版面與 Network 未實測。 |
| AC-7（`#ffffff` vs `#1a1a1a` 對比度 ≥ 4.5:1，約 17.4:1） | PASS | `node -e` 實際輸出 `17.40`（見 §3）。 |
| AC-8（僅 `<style>` CSS 變更；HTML／JS／其他檔案零變更） | PASS（靜態） | `git diff -- index.html` 僅 5 hunk 全在 `<style>`（變更新行號 `11`、`89`、`143`、`190`、`227`、`228`；`</style>` 在 `336`、`<script>` 在 `411`）；`git status --porcelain` 顯示產品檔僅 `index.html` 修改（`AGENTS.md` 為既有修改、`docs/` 為任務文件）。 |
| AC-9（既有 hover／transition／`:disabled` 規則未移除；`#toastAction` 依基線不變） | PASS（靜態規則保留）／NOT TESTED（hover 瀏覽器行為） | 靜態：diff 未涉及 `button:disabled`（`index.html:33`）、`.btn-primary:hover`（`153`）、`.btn-add:hover`（`199`）、`.play-btn:hover`（`225`）、transition 宣告（`151`、`197`）與 `#toastAction`（`312`）；`grep` 確認 `#toastAction` 仍為 `background: var(--accent);`。實際 hover 視覺回饋（OQ-3 基線：`brightness(1.07)` 在近黑底上差異極小）須由 QA 於瀏覽器實測。 |

**手動檢查集合狀態**（依 `04-implementation-plan.md §3`；本機無瀏覽器，全部交由 QA）：

| Manual Check | Result | Notes |
|---|---|---|
| `THEME-01` | NOT TESTED | 需瀏覽器於 >820px 雙欄、≤820px 單欄檢視 |
| `SMOKE-01` | NOT TESTED | 需瀏覽器 |
| `SMOKE-02` | NOT TESTED | 需瀏覽器（開始／暫停／繼續／重置） |
| `SMOKE-03` | NOT TESTED | 需瀏覽器（模式切換／跳過；確認非按鈕 accent 仍隨 `body[data-mode]` 變化） |
| `TODO-01` | NOT TESTED | 需瀏覽器（新增／勾選／刪除／清除已完成／設定與取消目前任務） |
| `REG-01` | NOT TESTED | 需瀏覽器 DevTools Network／Console |
| `FINISH-01` | NOT REQUIRED（基線） | OQ-1 保留基線，不改 `#toastAction`；依計畫 §3 僅於 OQ-1 選 (a) 或需查驗時加做 |

**QA 重跑建議（供獨立驗證）**：
1. 以 `file://` 或本機靜態伺服器開啟 `index.html`。
2. 新增至少一項任務、點擊該列 `.play-btn` 設為目前任務，以 DevTools Elements › Computed 檢查四類目標按鈕之 `background-color`／`color`／`border-color`；於專注與休息模式各檢查一次（AC-1、AC-2）。
3. 檢查 `#ringProgress` `stroke`、checkbox `accent-color`、`.task.current` `background-color`、`#taskInput:focus` `border-color`、非 current `.play-btn:hover` 邊框／文字色，兩模式各一次（AC-3）；並與前一版本（`git show HEAD:index.html`）對照次要按鈕 computed style（AC-4）。
4. 執行 `SMOKE-02`、`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01`，記錄 console 與 Network（AC-5、AC-6）。
5. 觀察 hover：OQ-3 基線下 `brightness(1.07)` 套用於 `#1a1a1a` 僅約 `#1c1c1c`，回饋極弱；此為已核准之基線取捨，請於驗證報告揭露實際觀感（AC-9）。

## 5. Migration / Configuration Impact

無。無資料遷移、無 `localStorage` schema 變更、無設定檔變更、無建置或部署步驟；僅 `index.html` 內 CSS 5 處變更，瀏覽器重新載入即生效。回滾方式：還原 `index.html` 的 diff（反轉 1 行新增與 5 行取代），不影響任何已儲存資料。

## 6. Deviations from Approved Plan

無。WI-1～WI-5 依計畫實作；WI-6、WI-7、WI-8 依核准基線未執行；未修改任何已核准文件或建立 `05-verification.md`。

## 7. Known Limitations / Follow-ups

- **瀏覽器驗證尚未執行**：本機無 Chrome／Chromium／Firefox，AC-1～AC-6、AC-9 的瀏覽器行為及全部手動檢查（`THEME-01`、`SMOKE-01/02/03`、`TODO-01`、`REG-01`）均為 `NOT TESTED`，必須由 QA 獨立重跑並記錄於 `05-verification.md`。
- **OQ-2 基線（文件未同步）**：`icm/system-map/COMPONENTS/ui-shell.md` 等系統地圖文件未更新（核准基線），其驗證日期／提交仍為舊值；依計畫 §5 於結案證據揭露，若團隊要求同步須另行核准。
- **OQ-3 基線（hover 回饋弱）**：維持既有 `filter: brightness(1.07)`，套用於 `#1a1a1a` 後僅約 `#1c1c1c`；此為已核准之最小變更取捨，需 QA 實測觀感並揭露。
- **OQ-1 基線**：`#toastAction` 仍為 `background: var(--accent)`（隨模式變色），不在本次四類按鈕範圍。
- **既有文件狀態欄不一致（R-5）**：`01-requirement.md` 標頭仍顯示 `State: PENDING_REQUIREMENT_APPROVAL`；非本次實作範圍，由需求接收後續維護。
- **工作目錄既有修改**：`AGENTS.md` 為本任務開始前即存在之未提交修改，本任務未觸碰；`docs/` 為未追蹤之任務文件。提交時請僅納入 `index.html` 與任務文件。

## 8. Engineer Handoff Notes

- 交付對象：QA 與結案（獨立驗證）。本任務未自行結案、未部署、未建立 `05-verification.md`。
- 建議審查順序：先看 `git diff -- index.html` 確認 5 處 CSS 變更與零 HTML/JS diff，再於瀏覽器重跑 §4 之 QA 清單。
- 靜態證據已確認：token 宣告僅 1 處、引用僅 4 個核准選擇器（5 個 `var()` 使用）、`--accent`／`--accent-soft` 與 `body[data-mode="break"]` 未變、`#toastAction` 與 hover／transition／`:disabled` 規則未變、對比度 17.40:1。
- 待 QA 補齊：所有瀏覽器 computed style、互動、版面、console 與 Network 觀察值（AC-1～AC-6、AC-9 行為部分，及手動檢查集合），並記錄於 QA 的 `05-verification.md`。

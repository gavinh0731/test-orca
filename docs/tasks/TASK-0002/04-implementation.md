# Implementation Report

- Task ID: TASK-0002
- Approved architecture version: v1（`docs/tasks/TASK-0002/03-architecture.md`；`approval-log.md` entry 004）
- Implementation version: v1
- State: PENDING_VERIFICATION

## 1. Summary

依已核准的 `03-architecture.md` v1 與 `04-implementation-plan.md` v1（方案 A）完成 WI-1：僅將 `index.html:11` 的 `:root` token `--btn-accent` 值由 `#1a1a1a` 改為 `#d95030`（單行值變更），未新增／修改任何選擇器、宣告、HTML、`<script>`、其他檔案或依賴。

WI-2 已執行可在無瀏覽器環境完成的靜態檢查（`git status --porcelain`、`git diff -- index.html`、`grep`、WCAG 2.x 對比重算）。本機確認**無可用瀏覽器**（無 Chrome／Chromium／Firefox／Edge、無 Playwright/Puppeteer、無 snap、`DISPLAY` 未設定、無 `xvfb-run`），因此所有需要真實瀏覽器的項目（computed style、互動操作、`THEME-01`、`REG-01`、console／Network 觀察）一律標記 `NOT TESTED`／`BLOCKED`，未以推論或靜態閱讀標為 PASS。未建立 `05-verification.md`，未修改 `approval-log.md` 或任何已核准文件。

## 2. Files Changed

| File | Change | Reason |
|---|---|---|
| `index.html` | `index.html:11`：`--btn-accent: #1a1a1a;` → `--btn-accent: #d95030;`（唯一產品程式碼變更，`git diff --numstat` 為 `1 1`） | WI-1：依核准需求 v2 §4／A1、A2 與設計 v1 §5，按鈕主題 token 改為紅色 `#d95030` |
| `docs/tasks/TASK-0002/04-implementation.md` | 新增本實作報告 | WI-2 證據交付（任務文件，非產品程式碼） |

未變更：`--accent`（`index.html:9`）、`--accent-soft`（`:10`）、`body[data-mode="break"]`（`:21-24`）、5 處按鈕引用（`:89、143、190、227、228`）、`#ringProgress`（`:100-105`）、`#taskInput:focus`（`:188`）、`.task.current`（`:210`）、`.play-btn:hover`（`:225`）、checkbox（`:239-245`）、`#toastAction`（`:311-320`，`background: var(--accent)` 於 `:312`）、`button:disabled`（`:34`）、次要按鈕（`.btn-ghost:154`、`.del-btn:259`、`.btn-clear:280`）、全部 HTML（`index.html:337-408` 區段）與 `<script>`（`:411-837`）。工作區既有的非本任務修改 `.opencode/opencode.jsonc` 未觸碰。

## 3. Commands Executed

環境：Linux（`/home/gavin/share/test-orca`，branch `main`），Node.js v23.6.0 可用；`DISPLAY` 未設定。

| Command | Actual result | Notes |
|---|---|---|
| `git status`（實作前） | 僅 ` M .opencode/opencode.jsonc`（既存、非本任務）與 `?? docs/tasks/TASK-0002/`；`index.html` 無變更 | 確認基線符合計畫 §1：`git diff -- index.html` 為空、`index.html:11` 為 `#1a1a1a` |
| `git diff -- index.html`（實作前） | 空輸出 | 基線確認 |
| `grep -n 'btn-accent' index.html`（實作前） | `11`（宣告）＋`89、143、190、227、228`（引用），共 1 宣告＋5 引用 | 基線確認 |
| `command -v google-chrome google-chrome-stable chromium chromium-browser firefox microsoft-edge playwright` | 全部 `NOT FOUND` | 瀏覽器可用性確認 |
| `update-alternatives --list x-www-browser` / `--list gnome-www-browser` | 皆 `no alternatives` | 無系統瀏覽器替代 |
| `ls ~/.cache/ms-playwright` | `no playwright cache`；`npm ls -g --depth=0` 僅 `corepack`、`npm` | 無自動化瀏覽器工具 |
| `snap list` | `No snaps are installed yet.` | 無 snap 版瀏覽器 |
| `command -v wkhtmltoimage wkhtmltopdf cutycapt phantomjs webkit2png xvfb-run` | 全部 `NOT FOUND` | 無 headless 替代工具 |
| `echo "DISPLAY=${DISPLAY:-<unset>}"` | `DISPLAY=<unset>` | 無圖形顯示環境 |
| 編輯 `index.html:11` | `#1a1a1a` → `#d95030`（1 處取代） | WI-1 |
| `git status --porcelain`（實作後） | ` M .opencode/opencode.jsonc`、` M index.html`、`?? docs/tasks/TASK-0002/` | `.opencode/opencode.jsonc` 為既存、非本任務修改，未觸碰 |
| `git diff --stat` | `.opencode/opencode.jsonc \| 4 ++--`（既存）；`index.html \| 2 +-`（本任務）；`2 files changed, 3 insertions(+), 3 deletions(-)` | 產品 diff 僅 `index.html` 1 行 |
| `git diff --numstat` | `2 2 .opencode/opencode.jsonc`（既存）；`1 1 index.html`（本任務） | 單行值變更 |
| `git diff -- index.html` | 僅 `@@ -8,7 +8,7 @@` 區塊內 `-    --btn-accent: #1a1a1a;` / `+    --btn-accent: #d95030;` | 其他 CSS 宣告、HTML、`<script>` 零變更 |
| `git diff -U0 -- index.html` | `@@ -11 +11 @@`，僅該行 | 精確單行變更證據 |
| `grep -n 'btn-accent' index.html`（實作後） | `11: --btn-accent: #d95030;`＋`89、143、190、227、228` 引用 | 仍為 1 宣告＋5 引用 |
| `sed -n '8,24p' index.html` | `:root` 的 `--btn-accent: #d95030;`；`body[data-mode="break"]` 仍僅 `--accent`、`--accent-soft` | 無 `break` 覆寫 |
| `awk 'NR>=21&&NR<=24' index.html \| grep -c 'btn-accent'` | `0` | 休息模式區塊無 `--btn-accent` |
| `sed -n '312p' index.html` | `    background: var(--accent);` | `#toastAction` 基線不變（OQ-2） |
| `sed -n '34p' index.html` | `  button:disabled { cursor: default; opacity: 0.45; }` | `:disabled` 規則未變 |
| `sed -n '188p;210p;225p;239,245p;100,105p' index.html` | 仍為 `var(--accent)`／`var(--accent-soft)` 等原值 | 非按鈕 accent 規則未變 |
| `grep -n '^  \.btn-ghost\|^  \.btn-clear\|^  \.del-btn' index.html` | `154、163、259、272、280、287` | 次要按鈕規則位置未變 |
| `wc -l index.html`；`grep -n '<style>\|</style>\|<script>\|</script>\|<body'` | 839 行；`<style>` 7／`</style>` 336；`<body>` 338；`<script>` 411／`</script>` 837 | 檔案結構未變（diff 亦證零變更） |
| `sha256sum docs/tasks/TASK-0002/*.md` | `approval-log.md` `40ea1c4e…`、`01-requirement.md` `6a562c78…`、`01-requirement-v2.md` `dafab722…`、`02-analysis.md` `2c450de9…`、`03-architecture.md` `189ec02f…`、`04-implementation-plan.md` `117cc8c1…` | 記錄現值；本次未修改任何已核准文件 |
| `ls docs/tasks/TASK-0002/05-verification.md` | `No such file or directory` | 未建立 QA 文件（符合分工） |
| `node -e '…WCAG 2.x 相對亮度與對比計算…'` | 見 §4 AC-4 數值 | 以 Node.js 內建 JavaScript 實算，未安裝任何套件 |

## 4. Tests

本儲存庫無自動化測試框架；依 `04-implementation-plan.md` §3 執行手動檢查集合與靜態檢查。**環境無可用瀏覽器**（證據見 §3），所有需瀏覽器項目標 `NOT TESTED`／`BLOCKED`。

| Test | Result | Evidence |
|---|---|---|
| **AC-1** 四類按鈕兩模式 computed style 為 `rgb(217, 80, 48)`／白字、`.task.current .play-btn` 邊框同色 | **BLOCKED / NOT TESTED** | 需瀏覽器 DevTools Computed。靜態事實（非 PASS 依據）：`--btn-accent` 已為 `#d95030`（`:11`），引用處 `:89、143、190、227、228`，`body[data-mode="break"]`（`:21-24`）無覆寫。未觀察 computed style，不宣稱通過 |
| **AC-2** 開始／暫停／繼續／重置、新增／勾選／刪除／清除已完成／設定與取消目前任務、模式切換／跳過行為一致 | **BLOCKED / NOT TESTED** | 需瀏覽器互動與 console。本次僅變更 1 個 CSS 值、HTML／`<script>` diff 為零（`git diff -U0`），但未實際操作，不宣稱通過 |
| **AC-3** 非按鈕 accent、次要按鈕、`#toastAction` 樣式不變（兩模式 computed style） | **BLOCKED / NOT TESTED**（computed style 部分）；靜態規則未變（證據如下） | `git diff -U0 -- index.html` 僅 `:11` 一行；`:188、210、225、239-245、100-105` 仍為 `var(--accent)`／`var(--accent-soft)`；`:312` 仍 `background: var(--accent);`；`:34` 未變；次要按鈕 `:154、259、280` 未變。實際渲染值未觀察 |
| **AC-4** 以 WCAG 2.x 公式實算並記錄對比，揭露未達 AA | **PASS（計算）** | 見下方算式與數值；明確記載白字／`#d95030` = **4.09:1**、hover ≈ **3.61:1**，未達 AA 4.5:1，屬 entry 003（OQ-1(a)）明示接受項目，不宣稱通過 AA |
| **AC-5** diff 僅限核准範圍；HTML／`<script>` 零變更；其他檔案未改 | **PASS** | `git diff -U0 -- index.html` 僅 `@@ -11 +11 @@`；`git diff --numstat` `1 1 index.html`；`grep -n 'btn-accent'` 1 宣告＋5 引用；`git status --porcelain` 的產品變更僅 `index.html`（`.opencode/opencode.jsonc` 為既存非本任務修改，未觸碰；`docs/tasks/TASK-0002/` 為任務文件） |
| **AC-6** `THEME-01`（>820px 雙欄、≤820px 單欄、無裁切）＋`REG-01`（Network 零外部請求、console 零錯誤） | **BLOCKED / NOT TESTED** | 需瀏覽器與 DevTools Network／Console；環境無瀏覽器（`DISPLAY` unset、無 Chrome/Chromium/Firefox/Playwright/snap/xvfb） |
| 手動檢查 `SMOKE-01`（載入基線：標題／日期／`25:00`／`準備開始`／`🍅 × 0`／空清單／console 零錯誤） | **NOT TESTED** | 需瀏覽器載入與 console；無可用瀏覽器 |
| 手動檢查 `SMOKE-02`（開始／暫停／繼續／重置文字與狀態、分頁標題倒數） | **NOT TESTED** | 需瀏覽器互動 |
| 手動檢查 `SMOKE-03`（專注／休息／跳過：`05:00`、`body[data-mode]` 主題切換、切換停止計時） | **NOT TESTED** | 需瀏覽器互動；靜態確認 `:21-24` 僅覆寫 `--accent`／`--accent-soft`，但未觀察執行結果 |
| 手動檢查 `TODO-01`（新增／切換完成／刪除／清除已完成／設定與清除目前任務） | **NOT TESTED** | 需瀏覽器互動 |
| 手動檢查 `THEME-01`（>820px 雙欄、≤820px 單欄、控制項無裁切） | **NOT TESTED** | 需瀏覽器調整視窗寬度 |
| 手動檢查 `REG-01`（Network 零外部請求、console 無錯誤） | **NOT TESTED** | 需瀏覽器 DevTools Network／Console |

未執行（依計畫 §3，非本變更必要集合）：`FINISH-01`、`FINISH-02`、`PERSIST-01`～`PERSIST-03`、`AUDIO-01`、`TODO-02`、`TODO-03`、`TITLE-01`、`DAY-01`——均標 `NOT TESTED`，不暗示已測。

### AC-4 對比計算（WCAG 2.x）

公式（WCAG 2.x 相對亮度）：`c_srgb = c/255`；`c_lin = c_srgb ≤ 0.04045 ? c_srgb/12.92 : ((c_srgb+0.055)/1.055)^2.4`；`L = 0.2126·R_lin + 0.7152·G_lin + 0.0722·B_lin`；對比 `(L_light+0.05)/(L_dark+0.05)`。以 Node.js 內建 JavaScript 實算（未安裝套件）：

| 組合 | 亮度 L | 對比 | 判定 |
|---|---|---|---|
| `#ffffff` vs `#d95030` | 1.000000 / 0.207024 | **4.0852:1（≈4.09:1）** | 未達 AA 4.5:1（非文字 3:1 門檻則通過） |
| `#ffffff` vs hover 合成色 `#e85633`（`brightness(1.07)`：217×1.07=232.19、80×1.07=85.60、48×1.07=51.36 → 232,86,51 = `#e85633`） | 1.000000 / 0.240504 | **3.6144:1（≈3.61:1）** | 未達 AA 4.5:1 |
| `#ffffff` vs `#1a1a1a`（對照：變更前） | 1.000000 / 0.010330 | **17.4043:1（≈17.40:1）** | 通過 AA |
| `#ffffff` vs `#2e8b74`（對照：休息模式 accent） | 1.000000 / 0.203070 | **4.1490:1（≈4.15:1）** | 未達 AA 4.5:1（既有基線） |
| `#d95030` vs `#2e8b74`（紅綠 accent 亮度差） | 0.207024 / 0.203070 | 1.0156:1（≈1.02:1） | 既有現象，非本次範圍 |

**明確記載**：白字對 `#d95030` 為 **4.09:1**、hover 約 **3.61:1**，**未達 WCAG AA 4.5:1**；此為使用者於 `approval-log.md` entry 003（OQ-1(a)）明示接受之可讀性退化，依需求 v2 AC-4 不視為驗收失敗，亦**不宣稱符合 AA**。

## 5. Migration / Configuration Impact

- 無資料遷移、無設定變更、無建置／部署步驟、無新依賴、無外部資源。
- 唯一變更為 `index.html:11` 的 CSS 值；儲存後重新載入頁面（必要時強制重新載入）即生效。
- `localStorage` 鍵 `pomodoro-day-YYYY-MM-DD` 與 schema 不變，既有資料不受影響，無需清除。
- 依 OQ-6 基線**未**更新 `icm/system-map` 文件、未重建索引；此為已核准之揭露事項，留待結案證據記錄。

## 6. Deviations from Approved Plan

- **產品變更：無偏差**——僅 `index.html:11` 單行值變更，符合方案 A 與 §6 禁止事項（未改 `--accent`／`--accent-soft`／`break` 覆寫／`#toastAction`／次要按鈕／hover／transition／`:disabled`／HTML／JS；未新增檔案或依賴；未更新 `icm/system-map`）。
- **驗證執行：受環境限制**——計畫 §3「無瀏覽器環境之處理原則」已預期此情形：AC-1、AC-2、AC-3（computed 部分）、AC-6 與 `SMOKE-01`～`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01` 因無可用瀏覽器未執行，標記 `BLOCKED`／`NOT TESTED`，未以推論標 PASS，亦未安裝瀏覽器或新增測試框架。依計畫要求，於本報告回報阻礙，不宣稱任務完成。
- `git status --porcelain` 含既存 `.opencode/opencode.jsonc` 修改（非本任務、實作前即存在）；依指示未觸碰、未還原，僅於此揭露。

## 7. Known Limitations / Follow-ups

1. **動態驗證未完成（BLOCKED）**：AC-1、AC-2、AC-3（computed style）、AC-6 與全部手動檢查需在具瀏覽器環境（或 QA 環境）重跑；目前無法提供 computed style、console、Network 觀察值。
2. **WCAG AA 未達標（已接受）**：白字／`#d95030` 4.09:1、hover 3.61:1；依 OQ-1(a) 接受，須於結案證據持續揭露，不得宣稱合規。
3. **休息模式雙色調（已接受）**：按鈕紅色＋`--accent` 綠色，屬 OQ-3 基線；`#toastAction` 休息模式仍綠（OQ-2 基線）。
4. **`icm/system-map` 未同步（已核准不更新）**：`ui-shell` 文件之驗證日期／提交仍為舊值（OQ-6）；結案時需揭露。
5. **未來停用狀態**：目前範圍內按鈕無停用邏輯；若未來新增，`opacity: 0.45` 下紅底白字合成對比約 1.85:1，需重新評估（OQ-7 觀察項，本次不變更）。

## 8. Engineer Handoff Notes

- 交付 QA 獨立驗證；工程師**不**自建 `05-verification.md`、不自認完成、不部署。
- QA 請於具瀏覽器環境以 `file://` 開啟 `index.html`，依 `04-implementation-plan.md` §3 重跑：
  - AC-1：DevTools Computed 檢查 `.mode-switch button.active`、`.btn-primary`（`#toggleBtn`）、`.btn-add`、`.task.current .play-btn` 於專注與休息模式：`background-color` 應為 `rgb(217, 80, 48)`、`color` 為 `rgb(255, 255, 255)`；`.task.current .play-btn` 的 `border-color` 為 `rgb(217, 80, 48)`（需先新增任務並點其 `.play-btn` 設為目前任務）。
  - AC-2／AC-3／AC-6：執行 `SMOKE-01`～`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01`，記錄瀏覽器／OS／步驟／觀察值；休息模式圓環應為 `rgb(46, 139, 116)`，`.task.current` 底色 `rgb(253, 238, 233)`／`rgb(233, 244, 240)`。
  - AC-4：可沿用本報告數值並獨立重算；確認揭露「未達 AA 4.5:1、經核准接受」。
  - AC-5：以 `git diff -U0 -- index.html` 確認僅 `:11` 一行（本報告已記錄 PASS）。
- 已知環境事項：`git status` 的 `.opencode/opencode.jsonc` 為既存非本任務修改，請勿視為本任務變更或要求還原。
- 待 QA 驗證後，由協調者彙整 `PENDING_CLOSURE_APPROVAL`，並於結案證據揭露 `icm/system-map` 未同步與 AA 未達標（已接受）。

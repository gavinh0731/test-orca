---
task_id: TASK-001
work_item: ORCA-001
title: "將 index.html:11 的 --btn-accent 由 #1a1a1a 改為 #d95030 並提交靜態證據"
kind: IMPLEMENTATION
status: DONE
priority: NORMAL
role: engineer
assignee: engineer-impl01
depends_on: []
related_components: [ui-shell]
created: 2026-12-19
updated: 2026-12-19
blocker: null
claimed_by: null
claimed_at: null
last_heartbeat: null
claim_token: null
attempts: 1
reviewed_by: engineer-rev01
review_result: pass
---

# TASK-001 - 將 index.html:11 的 --btn-accent 由 #1a1a1a 改為 #d95030 並提交靜態證據

## Description

依 [plan.md](../plan.md) §2 與 [architecture.md](../architecture.md) v1 §4（方案 A），僅將 `index.html:11` 的 `:root` token `--btn-accent: #1a1a1a;` 改為 `--btn-accent: #d95030;`，並執行可在本環境完成的靜態檢查、手動檢查集合與 WCAG 2.x 對比計算，將證據記錄於 `## Result`。不得修改任何其他字元、宣告、選擇器、HTML、`<script>` 或其他檔案；不得新增依賴或測試框架；無瀏覽器時需瀏覽器之項目須標 `BLOCKED`／`NOT TESTED` 並註明原因，不得以推論標為 PASS。本任務為回溯收錄，實作已於 TASK-0002 完成，證據照實轉錄。

## Acceptance Criteria

- [ ] **AC-1** 四類按鈕（`.btn-primary`、`.btn-add`、`.mode-switch button.active`、`.task.current .play-btn`）於專注模式之 computed 背景為 `rgb(217, 80, 48)`、文字 `rgb(255, 255, 255)`，後者邊框同色；無瀏覽器時標 `BLOCKED`／`NOT TESTED` 並附靜態 token 證據。
- [ ] **AC-2** 休息模式下四類按鈕仍為 `#d95030`／白字／同色邊框，不呈現 `#2e8b74`；操作按鈕功能行為與修改前一致；無瀏覽器時標 `BLOCKED`／`NOT TESTED` 並附靜態證據。
- [ ] **AC-3** 非按鈕 accent 元素（`#ringProgress`、`#taskInput:focus`、`.task.current`、`.play-btn:hover`、checkbox）、次要按鈕與 `#toastAction`（仍為 `var(--accent)`）樣式不變。
- [ ] **AC-4** 以 WCAG 2.x 公式實算白字 vs `#d95030` 並記錄 4.09:1（hover 約 3.61:1），明確揭露未達 AA 4.5:1 為使用者已核准接受項目，不宣稱通過 AA。
- [ ] **AC-5** `git diff -- index.html` 僅 `index.html:11` 單行變更；HTML、DOM id／class、`<script>`、其他檔案無變更；`grep -n 'btn-accent' index.html` 為 1 宣告＋5 引用；`body[data-mode="break"]` 無 `--btn-accent` 覆寫。
- [ ] **AC-6** `SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01` 已執行或於無瀏覽器時標 `BLOCKED`／`NOT TESTED` 並註明原因。

## Progress

- 2026-12-19 | 回溯補建 | 由 planner-bk01 依 TASK-0002 已核准計畫建立此任務（`TODO→READY` 對應 G2 核准）；後續認領／釋放由 `claim_task.mjs` 實際執行以留存工具紀錄。
- 2026-12-19T14:34:03.044Z | CLAIM | agent=engineer-impl01 | attempts=1
- 2026-12-19T14:34:29.696Z | RELEASE REVIEW | agent=engineer-impl01 | note=回溯收錄：實作與靜態證據已填寫，提交獨立審查
- 2026-12-19 | REVIEW PASS | 審查者 engineer-rev01（≠ 實作者 engineer-impl01）；狀態 REVIEW -> DONE | 依 TASK-0002 05-verification 與現行 `git show 4f428f7 -- index.html` 核對證據

## Result

- 實作（回溯轉錄自 TASK-0002 `04-implementation.md`）：`index.html:11` `--btn-accent: #1a1a1a;` → `--btn-accent: #d95030;`；唯一產品變更，現提交於 `4f428f7`（`git diff e256eda 4f428f7 --numstat -- index.html` = `1 1`；`git show 4f428f7 -- index.html` 僅該行）。
- 2026-12-19 實際重新執行之檢查（回溯登錄）：
  - `git diff -U0 -- index.html`：空輸出（工作樹與 `HEAD` `4f428f7` 一致，變更已提交）。
  - `git diff --numstat -- index.html`：空輸出（同上）。
  - `git show 4f428f7 -- index.html`：僅 `- --btn-accent: #1a1a1a;` / `+ --btn-accent: #d95030;` 一行。
  - `grep -n 'btn-accent' index.html`：1 處宣告（`:11`）＋5 處引用（`:89、:143、:190、:227、:228`）。
  - `sed -n '21,24p' index.html`：`body[data-mode="break"]` 僅 `--accent: #2e8b74`、`--accent-soft: #e9f4f0`，無 `--btn-accent`。
  - `sed -n '312p' index.html`：`background: var(--accent);`（`#toastAction` 未變）。
  - `git status --porcelain`：產品檔無未提交變更；工作樹僅本回溯（新增 `icm/work-items/ORCA-001/` 與重建的 `icm/_index/`、`icm/work-items/_index.md`）。
  - Node.js 實算 WCAG 2.x 對比：`#ffffff` vs `#d95030` = **4.0852:1（≈4.09:1，未達 AA 4.5:1）**；hover 合成 `#e85633` = **3.6144:1（≈3.61:1）**；對照 `#1a1a1a` = 17.4043:1、`#2e8b74` = 4.1490:1。
- 任務 AC 結果：
  - AC-1：**BLOCKED／NOT TESTED**（本機無可用瀏覽器，無法讀 computed style；靜態佐證：token 值與 5 處引用正確）。
  - AC-2：**BLOCKED／NOT TESTED**（同上；靜態：`body[data-mode="break"]` 無覆寫；`git show 4f428f7 -- index.html` 僅第 11 行變更，HTML／`<script>` 未變）。
  - AC-3：**BLOCKED／NOT TESTED**（computed style 未測；靜態：非按鈕 accent、次要按鈕、`#toastAction` 規則未變）。
  - AC-4：**PASS**（上列實算；揭露：未達 AA 4.5:1 屬使用者於 TASK-0002 approval-log entry 003（OQ-1(a)）明示接受項目，不視為驗收失敗，不宣稱通過 AA）。
  - AC-5：**PASS**（單行值變更；1 宣告＋5 引用；`git show 4f428f7 -- index.html` 僅第 11 行）。
  - AC-6：**BLOCKED／NOT TESTED**（`THEME-01`、`REG-01` 需瀏覽器／Network／Console；靜態無外部資源、版面規則未變）。
- 手動檢查集合 `SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01`：全部 **NOT TESTED／BLOCKED**（先前工程師與 QA 均確認本機無 Chrome／Chromium／Firefox／Edge／Playwright／Puppeteer，`DISPLAY` 未設定）。未安裝工具或新增測試框架。
- 偏離核准計畫：無（產品變更僅 `index.html:11` 單行；驗證受無瀏覽器限制，依計畫標記未測）。
- 已知限制／後續事項：動態驗證需具瀏覽器環境重跑；未達 AA 對比已接受；休息模式雙色調已接受；`#toastAction` 休息模式仍綠色（OQ-2 基線）；`icm/system-map` 文件未更新（OQ-6 基線，結案揭露）；OQ-7 未來停用合成對比觀察。

## Review

- 審查者：engineer-rev01
- 日期：2026-12-19
- 決定：`pass`
- 發現：獨立核對 `git show 4f428f7 -- index.html` 僅 `index.html:11` 單行值變更（`--btn-accent: #1a1a1a;` → `#d95030;`），`grep -n 'btn-accent' index.html` 維持 1 宣告＋5 引用，`body[data-mode="break"]` 無覆寫，`#toastAction`（`:312`）仍為 `var(--accent)`；AC-4 對比實算 4.09:1／hover 3.61:1 已如實揭露未達 AA（已核准接受）；無範圍蔓延、無產品缺陷。動態瀏覽器項目未測，已依規則標 `BLOCKED`／`NOT TESTED`，未冒充 PASS；同意交 QA 驗證。

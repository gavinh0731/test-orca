# 執行計畫 - ORCA-001

- 版本：v1
- 依據：`requirement.md`、`architecture.md` v1（LITE）、TASK-0002 已核准 `04-implementation-plan.md` v1（回溯收錄）
- 編製者：planner-bk01
- 路由：`ROUTE-IMPROVEMENT-LITE`（`ARCHITECTURE(LITE) → PLANNING → DEVELOPMENT → VALIDATION`；關卡 G1、G2、G3）

## 1. 策略

依已核准方案 A，將產品變更縮減為單一可獨立驗證的任務（`TASK-001`）：僅修改 `index.html:11` 的 `--btn-accent` 值。所有靜態檢查、手動檢查集合與對比計算證據均納入同一任務的 `## Result`，由獨立審查者審查後進入驗證階段。因產品變更已於 TASK-0002 執行並提交於工作區，本工作項目為回溯補建，證據與未測項目維持原實況。

## 2. 任務地圖

| 任務 | 標題 | 種類 | 角色 | 優先度 | 相依於 | 元件 | 涵蓋的驗收條件 |
|---|---|---|---|---|---|---|---|
| TASK-001 | 將按鈕主題 token `--btn-accent` 由 `#1a1a1a` 改為 `#d95030` 並提交證據 | IMPLEMENTATION | engineer | NORMAL | - | `ui-shell` | AC-1、AC-2、AC-3、AC-4、AC-5、AC-6 |

任務檔案位於 `tasks/`；此表是總覽地圖，細節以 [TASK-001.md](tasks/TASK-001.md) 為準。

## 3. 相依順序

單一任務、無前置相依：G2 核准後 `TASK-001` 為 `READY` → Engineer 以 `claim_task.mjs` 認領 → 完成後提交 `REVIEW` → 不同 ID 的 Reviewer 審查通過轉 `DONE` → QA 驗證。無可並行任務。

## 4. 驗收條件涵蓋

| 工作項驗收條件 | 由任務驗收條件／驗證檢查證明 |
|---|---|
| AC-1 | `TASK-001` AC-1：瀏覽器 computed style（四類按鈕專注模式）；無瀏覽器時標 `BLOCKED`／`NOT TESTED` 並附靜態 token 解析證據 |
| AC-2 | `TASK-001` AC-2：休息模式 computed style 與互動操作（`SMOKE-02`、`SMOKE-03`、`TODO-01`）；無瀏覽器時標 `BLOCKED`／`NOT TESTED` 並附靜態證據 |
| AC-3 | `TASK-001` AC-3：兩模式非按鈕 accent、次要按鈕、`#toastAction` 的 computed style／diff 審查；靜態規則不變 |
| AC-4 | `TASK-001` AC-4：WCAG 2.x 相對亮度公式實算 4.09:1／hover 3.61:1，揭露未達 AA（已核准接受） |
| AC-5 | `TASK-001` AC-5：`git status --porcelain`、`git diff -- index.html`、`grep` 計數與 HTML／`<script>` 比對 |
| AC-6 | `TASK-001` AC-6：`THEME-01`（版面）、`REG-01`（無外部請求、console 零錯誤）；無瀏覽器時標 `BLOCKED`／`NOT TESTED` 並附靜態證據 |

## 5. 測試策略

- 靜態檢查（任何環境可執行）：`git diff -U0 -- index.html` 僅 `@@ -11 +11 @@`；`git diff --numstat -- index.html` 為 `1 1`；`grep -n 'btn-accent' index.html` 維持 1 宣告＋5 引用（`:89、:143、:190、:227、:228`）；`body[data-mode="break"]`（`index.html:21-24`）無 `--btn-accent` 覆寫；`#toastAction`（`:312`）仍為 `background: var(--accent);`；HTML 與 `<script>` 零變更；WCAG 2.x 公式重算對比（`#ffffff` vs `#d95030`、hover 合成 `#e85633`、對照 `#1a1a1a`、`#2e8b74`）。
- 手動檢查集合（依 `icm/pipeline/04_validation/references/manual-test-checklist.md` 與 `CHANGE-IMPACT §6`）：`SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01`。
- 無瀏覽器環境原則：需真實瀏覽器的項目一律標 `BLOCKED`／`NOT TESTED` 並註明原因，不得以推論、靜態閱讀或模擬標記為 `PASS`；不得為此安裝依賴、瀏覽器或新增測試框架。
- 對比揭露：`AC-4` 必須明確記載「未達 WCAG AA 4.5:1，屬使用者 entry 003（OQ-1(a)）明示接受項目，不視為驗收失敗，亦不宣稱通過 AA」。

## 6. 工程師的風險與限制

- 核准範圍界線：僅 `index.html:11` 的 `--btn-accent` 值由 `#1a1a1a` 改為 `#d95030`；不得修改其他任何字元、宣告、選擇器或檔案。
- 預期變更的檔案／元件：`index.html`（`ui-shell` token）。
- 明確禁止：修改 `--accent`／`--accent-soft`、`body[data-mode="break"]`、`#toastAction`、次要按鈕、hover／transition／`:disabled` 規則、HTML／DOM id／class／`<script>`／`localStorage`、新增檔案／依賴／外部資源、修改已核准文件或 `icm/system-map` 文件、代表人類核准、捏造測試輸出、將未執行項目記為 PASS。
- 偏離程序：停止並提出變更提案／`SCOPE-CHANGE`；不得暗中夾帶範圍。

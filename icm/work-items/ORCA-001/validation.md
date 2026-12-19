# 驗證與結案 - ORCA-001

- 版本：v1
- 需求：[requirement.md](requirement.md)（對應 TASK-0002 需求 v1＋v2）
- 計畫：[plan.md](plan.md) v1
- 執行者：qa-bk01（回溯補建，改寫自原 `docs/tasks/TASK-0002/05-verification.md` v1；原目錄已依使用者指示於 2026-12-19 刪除，原文見 git 提交 `4f428f7`）
- 日期：2026-12-19

## 1. 驗證摘要

獨立確認產品變更僅為 `index.html:11` 一行值變更（`--btn-accent: #1a1a1a;` → `#d95030;`），現提交於 `4f428f7`；`git show 4f428f7 -- index.html` 僅該行、`git diff e256eda 4f428f7 --numstat -- index.html` 為 `1 1`；`grep -n 'btn-accent' index.html` 維持 1 處宣告＋5 引用（`:89、:143、:190、:227、:228`）；`body[data-mode="break"]`（`:21-24`）無 `--btn-accent` 覆寫；`#toastAction`（`:312`）仍為 `background: var(--accent);`；HTML 與 `<script>` 零變更。`icm/` 既有檔案未因產品變更而修改（本次僅新增回溯紀錄）。

**回溯說明**：本驗證轉錄自 TASK-0002 QA 獨立驗證 v1 並核對現行 repo。先前已獨立確認本機**無可用瀏覽器／headless 工具**（無 Chrome／Chromium／Firefox／Edge／Playwright／Puppeteer、`DISPLAY` 未設定、無 snap、無 `xvfb-run`），故所有需瀏覽器的動態項目維持 `BLOCKED`／`NOT TESTED`，不以推論或靜態閱讀冒充實測，亦未安裝任何工具或測試框架。

## 2. 驗收條件結果

| 條件 | 方法／檢查 ID | 結果 | 證據 |
|---|---|---|---|
| AC-1 | 瀏覽器 computed style（四類按鈕專注模式）；搭配靜態 token 解析 | **BLOCKED／NOT TESTED**（無瀏覽器）；靜態佐證正確 | `index.html:11` 為 `--btn-accent: #d95030;`；`grep` 5 處引用；無後續規則覆寫 |
| AC-2 | 休息模式 computed style 與互動（`SMOKE-02`、`SMOKE-03`、`TODO-01`） | **BLOCKED／NOT TESTED**（無瀏覽器）；靜態佐證正確 | `body[data-mode="break"]` 僅覆寫 `--accent`／`--accent-soft`（`:21-24`）；`git show 4f428f7 -- index.html` 僅第 11 行變更；HTML／`<script>` 未變 |
| AC-3 | 兩模式 computed style／diff 審查 | **BLOCKED／NOT TESTED**（computed）；靜態規則不變 | 非按鈕 accent 與次要按鈕規則均未在 diff 中（`:100-105、:154-163、:188、:210、:211-224、:225、:239-245、:259-272、:280-287、:311-320、:321-327`）；`#toastAction` `:312` 仍為 `var(--accent)` |
| AC-4 | Node.js WCAG 2.x 相對亮度公式實算 | **PASS** | 白字 vs `#d95030` = **4.0852:1（≈4.09:1）**、hover `#e85633` = **3.6144:1（≈3.61:1）**；對照 `#1a1a1a` 17.4043:1、`#2e8b74` 4.1490:1。**明確揭露未達 AA 4.5:1，屬 TASK-0002 approval-log entry 003（OQ-1(a)）已核准接受項目，不視為驗收失敗，不宣稱通過 AA。** |
| AC-5 | `git show 4f428f7 -- index.html`、`git diff e256eda 4f428f7 --numstat -- index.html`、`grep` | **PASS** | 僅 `index.html:11` 一行變更（`1 1`）；1 宣告＋5 引用；`body[data-mode="break"]` 無覆寫；HTML／`<script>` 零變更；工作樹無未提交產品變更 |
| AC-6 | `THEME-01`、`REG-01`（瀏覽器／DevTools Network、Console） | **BLOCKED／NOT TESTED**（無瀏覽器）；靜態佐證：版面規則未變、無外部資源 | 響應式規則 `@media (max-width: 820px)`（`index.html:330`）未變；`git show 4f428f7 -- index.html` 僅第 11 行；無新增檔案／外部請求 |

**手動檢查集合**：`SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01` 全部 **NOT TESTED／BLOCKED**（本機無瀏覽器，原因同上）。未以靜態推論改記為 PASS。

## 3. 已執行的檢查

| 檢查 | 指令／手動步驟 | 實際輸出／觀察 | 結果 |
|---|---|---|---|
| 變更提交內容 | `git show 4f428f7 -- index.html` | 僅 `--btn-accent: #1a1a1a;` → `--btn-accent: #d95030;` 一行 | PASS |
| 差異統計 | `git diff e256eda 4f428f7 --numstat -- index.html` | `1 1 index.html` | PASS |
| token 引用計數 | `grep -n 'btn-accent' index.html` | `:11` 宣告；`:89、:143、:190、:227、:228` 引用 | PASS |
| 休息模式覆寫檢查 | `sed -n '21,24p' index.html` | `--accent: #2e8b74`、`--accent-soft: #e9f4f0`；無 `--btn-accent` | PASS |
| `#toastAction` 檢查 | `sed -n '312p' index.html` | `background: var(--accent);` | PASS |
| 工作樹狀態 | `git status --porcelain`、`git diff -- index.html` | 產品檔無未提交變更；僅回溯新增 `icm/work-items/ORCA-001/` 與重建的 `icm/_index/work-items.md`、`icm/work-items/_index.md`、`icm/_index/ready-tasks.md` | PASS |
| WCAG 對比 | Node.js 公式重算 | 4.0852:1／3.6144:1／17.4043:1／4.1490:1 | PASS（揭露未達 AA，已接受） |
| 瀏覽器可用性 | 檢查常見執行檔／Playwright／Puppeteer／`DISPLAY`／snap／`xvfb-run` | 全部無可用項目 | 動態檢查 BLOCKED |
| 連結檢查 | 於 `icm/` 執行 `node _tools/links.mjs` | `63 files, 215 links and inputs checked, 0 broken` | PASS |
| 紀錄與索引驗證 | 於 `icm/` 執行 `node _tools/work_index.mjs`、`node _tools/index.mjs work-items`、`node _tools/work_index.mjs --check` | `1 work item(s), 1 task(s), 0 ready task(s), 0 error(s), 0 warning(s)`（重建索引後 `--check` 同結果） | PASS |

本倉庫無自動化測試框架；以上為實際執行之唯讀靜態檢查與計算。動態檢查未執行。

## 4. 缺陷

未發現（無 `DEF-###`）。AC-4 之 AA 未達標為已核准接受之項目，非缺陷；動態項未測係環境阻礙，非產品缺陷。

## 5. 殘餘風險與未測試範圍

1. 白字對 `#d95030` 未達 WCAG AA 4.5:1（4.09:1、hover 3.61:1）— 使用者已於 TASK-0002 entry 003 明示接受。
2. 休息模式雙色調（紅按鈕＋綠 accent）— 已核准接受（OQ-3）。
3. `#toastAction` 休息模式仍為綠色（OQ-2 基線）。
4. `icm/system-map` 文件未同步（OQ-6 基線；與 `CHANGE-IMPACT §6` 不一致，結案揭露）。
5. 本機無瀏覽器，AC-1、AC-2、AC-3、AC-6 與手動檢查 `SMOKE-01`～`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01` 未實測；需於具瀏覽器環境重跑。
6. 未來若為範圍內按鈕新增停用邏輯，`opacity: 0.45` 合成對比約 1.85:1（OQ-7 觀察，目前無停用邏輯）。
7. 紅綠 accent 幾乎等亮度（1.02:1）— 既有色覺辨識現象，非本次惡化。

## 6. 範圍完整性

- 變更的檔案符合核准的計畫／架構：是（僅 `index.html:11` 單行 token；現提交於 `4f428f7`）。
- 發現未經核准的範圍或契約變更：無。回溯補建僅新增 `icm/work-items/ORCA-001/` 任務文件，未修改產品碼或既有 `icm/` 檔案。

## 7. QA Recommendation

**CONDITIONAL PASS**

理由：所有可於本環境靜態驗證的核准項目均通過（AC-4 對比實算並如實揭露未達 AA 且屬已核准接受項；AC-5 diff 範圍精確為單行；無產品缺陷、無範圍蔓延、無安全／資料完整性／相容性回歸），變更與核准設計方案 A 完全一致。條件：AC-1／AC-2／AC-3／AC-6 與手動檢查集合因本機無瀏覽器而 `BLOCKED`／`NOT TESTED`；建議於具桌面瀏覽器環境依 `plan.md` §5 重跑動態驗證，或由使用者明示接受靜態證據與殘留風險後結案。不建議 `FAIL`。

## 8. 結案核准

使用者已於 2026-12-19 明確核准（原文「批准 TASK-0002 結案（接受靜態驗證證據與殘留風險）」），並於本次補建紀錄 [approval-log.md](approval-log.md) 以 `G3-CLOSURE ... APPROVED` 轉錄；本報告據以記錄 `COMPLETED`。原 `BLOCKED`／`NOT TESTED` 項目維持原記錄。

# 慣例

小而固定的規則。`_meta/` 中的其他一切取決於這些規則。

## 命名與 ID

- 工作項目 ID：`ORCA-###`，補零至三位數，所有類型共用一個計數器
  （`ORCA-001`、`ORCA-002`、...）。ID 絕不重複使用。
- 任務 ID：`TASK-###`，在**其**工作項目內唯一。全域參照為
  `ORCA-001/TASK-003`。
- 缺陷 ID：`DEF-###`，在工作項目內唯一，記錄於該項目的
  `validation.md`。
- 工作項目類型：`FEATURE`、`BUG`、`IMPROVEMENT`。
- 優先順序：`LOW`、`NORMAL`、`HIGH`、`URGENT`。
- 階段：`ARCHITECTURE`、`PLANNING`、`DEVELOPMENT`、`VALIDATION`。
- 工作項目 `current_stage`：其中一個階段，或在路由前為 `NONE`，或在結案後為
  `DONE`。
- 資料夾與檔案：小寫 kebab-case（`work-items/ORCA-001/`）。階段資料夾使用
  `NN_name`（`pipeline/01_architecture/`）。紀錄 ID 維持大寫。

## 日期與時間戳

- 日期欄位使用系統時鐘的 `YYYY-MM-DD`。絕不憑空發明時間或
  時間戳；若需要真實時間，使用系統的 ISO-8601 本機時間。
- 工作項目 `CONTEXT.md` 中的 `created` 與 `updated` 是日期。任務中的 `claimed_at`、
  `last_heartbeat`、`expires_at` 是由 `_tools/claim_task.mjs` 寫入的 ISO-8601 時間戳。

## Frontmatter

- 純量欄位為一行 `key: value`。清單使用行內 YAML 形式 `[a, b]` 或
  `[]`。布林值／數字為純值。含有 `#`、`:` 或開頭括號的字串必須加上
  引號。多行文字放在內文，不放在 frontmatter。
- 工具只解析這個扁平子集；不得在工作項目或任務
  frontmatter 中加入巢狀 YAML。
- 在 Markdown 內文中，產品原始碼的引用使用 `` `index.html:NN` `` 或範圍
  `` `index.html:NN-MM` ``。它們是主張，原始碼變更時必須重新檢查。

## 每個事實只有一個歸屬位置

| 事實 | 歸屬位置 |
|---|---|
| 工作項目欄位與狀態 | `work-items/ORCA-###/CONTEXT.md` frontmatter |
| 需求與驗收條件 | `work-items/ORCA-###/requirement.md` |
| 架構分析與設計 | `work-items/ORCA-###/architecture.md` |
| 計畫與任務分解 | `work-items/ORCA-###/plan.md` + `tasks/TASK-###.md` |
| 個別任務進度與證據 | 任務檔案的 `## Progress` 與 `## Result` 區段 |
| 整合證據與審查摘要 | `work-items/ORCA-###/development.md` |
| 驗證結果與缺陷 | `work-items/ORCA-###/validation.md` |
| 人類關卡決定 | `work-items/ORCA-###/approval-log.md` |
| 狀態變更與略過 | `work-items/ORCA-###/stage-log.md` |
| 狀態／轉換規則 | `_meta/state-machine.md` |
| 系統事實 | `system-map/`（引用 `index.html`；絕不在工作項目中重複） |
| 可重複使用的標準 | `knowledge/` |
| 跨項目檢視 | `_index/`（產生） |

若兩個位置不一致，以擁有該事實的檔案為準並修正另一個；絕不建立
第三份副本。

## 產生的檔案

`_index/work-items.md`、`_index/ready-tasks.md`、`work-items/_index.md`、
`system-map/COMPONENTS/_index.md`、`system-map/processes/_index.md` 與任何 `_index.md`
都是產生的。任何狀態變更後都應重建它們；絕不手動編輯。

## 所有權

| 行為者 | 可寫入 | 不得寫入 |
|---|---|---|
| Intake | 從範本建立新的 `work-items/ORCA-###/`；`requirement.md`；分流欄位；路由 + 略過紀錄；`stage-log.md` | 分析、計畫、任務證據、驗證結論 |
| Architect | `architecture.md`；其階段狀態／stage-log 項目 | 產品程式碼、計畫、驗證、核准 |
| Planner | `plan.md`；`tasks/TASK-###.md`（結構與初始 TODO）；其階段項目 | 產品程式碼、架構、需求、驗證 |
| Engineer | 已核准的產品程式碼；已認領任務的 `## Progress`／`## Result` 與狀態 IN_PROGRESS→REVIEW；`development.md` 項目 | 需求、架構、計畫範圍、驗證結論、核准 |
| Reviewer（實作者以外的代理） | 任務 `reviewed_by`、`review_result`；任務 REVIEW→DONE | 重寫實作證據 |
| QA | `validation.md`；缺陷紀錄；退回／失敗轉換；僅依 `state-machine.md` 所述任務欄位 | 產品程式碼、核准、結案 |
| Coordinator | 嚴格依 `state-machine.md` 的狀態欄位與 `stage-log.md`；產生的索引 | 需求、設計、產品程式碼、核准決定 |
| 人類擁有者 | `approval-log.md` 決定列（透過代理記錄其確切措辭）；`CANCELLED` 決定 | 代理擁有的交付物 |

## 命令

在 `icm/` 工作區根目錄執行。此環境有 Node.js 而沒有 Python，因此
工作區工具是 `_tools/` 中無相依性的 Node ESM 腳本（已記載與 ICM 技能 Python 預設值的偏差）：

```
node _tools/work_index.mjs [--check]
node _tools/index.mjs <folder> [...]
node _tools/links.mjs
node _tools/claim_task.mjs <command> ...
```

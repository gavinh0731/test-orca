# Orca 開發工作規範（Orca ICM）

## 回覆規則

請使用繁體中文。

## 唯一工作流程

本儲存庫的產品變更一律遵循 `icm/` 的 Orca ICM 工作流程：

- 入口：`icm/AGENTS.md`、`icm/CONTEXT.md`
- 角色契約：`icm/agents/`（Intake、Architect、Planner、Engineer、QA、Coordinator）
- 階段契約：`icm/pipeline/`（`01_architecture` → `02_planning` → `03_development` → `04_validation`）
- 規則、schema 與狀態機：`icm/_meta/`
- 系統地圖與知識：`icm/system-map/`、`icm/knowledge/`

不再使用舊的 `docs/tasks/TASK-XXXX/` 五階段流程（該目錄已移除；舊 `.opencode/templates/` 亦不再使用，新工作一律使用 `icm/_templates/`）。

## 工作如何流動

- 每個功能請求、改善或錯誤修正建立一個工作項目 `ORCA-###`（下一個未使用 ID），紀錄位於 `icm/work-items/ORCA-###/`；由 `icm/_templates/` 複製起始檔，不得從白紙開始或重複使用 ID。
- 路由依 `icm/pipeline/CONTEXT.md` 規則決定（`FEATURE`／未符合條件的變更走完整路由；`BUG` 與 `IMPROVEMENT` 僅在完全符合規則條件時可跳過架構或使用 `LITE` 架構，且有條件式路由之外的例外須先取得 `ROUTE-EXCEPTION` 核准）。
- 任務 `TASK-###` 是工程師可認領的執行單位，必須以 `node _tools/claim_task.mjs` 認領／釋放心跳；各角色只寫入 `icm/_meta/conventions.md` 所有權表允許的檔案。
- 狀態以磁碟為準：工作項目狀態在 `icm/work-items/ORCA-###/CONTEXT.md` frontmatter，任務狀態在 `tasks/TASK-###.md`。狀態變更後於 `icm/` 執行 `node _tools/work_index.mjs`（必要時 `node _tools/index.mjs <folder>`），並以 `node _tools/work_index.mjs --check` 與 `node _tools/links.mjs` 驗證。產生的 `_index*` 檔案不得手動編輯。

## 人類關卡與核准（不可協商）

- 人類擁有者是唯一核准者；只有當人類明確核准指名的 `ORCA-###` 工作項目與指名的交付物／版本時，階段才算核准。沉默、模糊措辭或未指明對象的「繼續」都不構成核准。
- 人類關卡：`G1-ARCHITECTURE`（`architecture.md`）、`G2-PLAN`（`plan.md` ＋ `tasks/TASK-###.md`）、`G3-CLOSURE`（`validation.md` 通過後）；另有 `SCOPE-CHANGE` 與 `ROUTE-EXCEPTION`。
- 每次核准、拒絕、要求修訂與範圍變更都照實記錄於該工作項目的 `icm/work-items/ORCA-###/approval-log.md`，格式：
  `- YYYY-MM-DD | <GATE-ID> | <document> v<N> | <DECISION> | <exact user wording> | recorded by <agent id>`
  絕不改寫或編造使用者的確切措辭。
- 在核准被記錄之前，不得進入下一個受關卡管制的階段；不得代表人類核准。若新事實使已核准範圍或設計失效，停止受影響的工作，依 `icm/_meta/approval-and-change.md` 提出變更並取得新的明確核准。不得覆寫已核准文件；建立新版本。
- 沒有證據時，不得宣稱已測試、已核准或已完成；未執行或受阻的檢查標記 `NOT TESTED`／`BLOCKED` 並註明原因，絕不標為 `PASS`。

## 工程安全

- 優先採用滿足已核准範圍的最小變更，遵循既有慣例與架構邊界。
- 不得捏造測試結果、命令輸出、檔案內容或外部事實。不得暴露機密，絕不將憑證寫入工作項目文件。
- 未經對該確切動作的明確核准，不得部署到生產環境、執行破壞性命令、刪除資料、輪替生產密鑰或執行不可逆操作。
- 使用儲存庫提供的工具與檢查；清楚說明何時無法執行某項檢查。

## 溝通格式

在每個關卡結束時，報告：
1. 工作項目 ID（`ORCA-###`）／任務 ID 與目前狀態。
2. 已完成的工作。
3. 交付物路徑與版本。
4. 決策與假設。
5. 開放問題與風險。
6. 建議的下一步。
7. 請求的確切核准（指名工作項目與交付物版本）。

等待核准時停止，不要繼續到下一個受關卡管制的階段。

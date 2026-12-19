# 工作項目 - 紀錄庫

單一職責：每個 `ORCA-###` 工作項目保存一份持久紀錄，讓任何代理都能從磁碟
復原完整狀態，而不依賴先前的對話。工作項目是功能、改善或錯誤修正的工作單位；
其任務是 Engineer 可認領的執行單位。

## 契約

- 從 `../_templates/work-item/` 複製受理紀錄檔案，建立新資料夾 `ORCA-###/`；
  階段代理在產出交付物時，從 `../_templates/records/` 複製交付物起始範本。
  絕不從白紙開始，也絕不重複使用 ID。ID 來自 `../_meta/conventions.md`。
- `ORCA-###/CONTEXT.md` 保存工作項目 frontmatter（`status`、`current_stage`、
  `route`、`priority`、`dependencies` 等的唯一真實來源）。欄位與允許值：
  `../_meta/work-item-schema.md`。
- 合法的狀態變更、關卡與略過紀錄：`../_meta/state-machine.md`。
- 人類決定只存在於 `approval-log.md`；狀態歷史與略過只存在於 `stage-log.md`。
  兩者皆僅可附加。
- 已核准的交付物絕不覆寫。新事實應經由 `../_meta/approval-and-change.md` 處理。
- `tasks/` 為每個任務保存一份 `TASK-###.md`，於階段 02 建立，並從
  `../_templates/task.md` 複製。任務欄位：`../_meta/task-schema.md`。
- `tasks/.claims/TASK-###.lock` 是僅由 `node _tools/claim_task.mjs` 持有的作用中
  租約；絕不手動編輯或刪除鎖定檔。

## 資料夾地圖

| 路徑 | 撰寫者 | 用途 |
|---|---|---|
| `ORCA-###/CONTEXT.md` | 受理；狀態欄位由 Coordinator／目前階段更新 | 紀錄卡、中繼資料、目前阻礙、閱讀地圖 |
| `ORCA-###/requirement.md` | 受理 | 問題、預期行為、範圍、限制、`AC-n` |
| `ORCA-###/architecture.md` | 架構師 | 影響分析、設計、技術審查（或 LITE 註記） |
| `ORCA-###/plan.md` | 規劃師 | 策略、任務地圖、驗收條件涵蓋、測試策略 |
| `ORCA-###/tasks/TASK-###.md` | 規劃師；依規則由工程師／審查者更新 | 任務契約、進度、結果、審查 |
| `ORCA-###/development.md` | 工程師／Coordinator 於階段關閉時 | 整合、檔案、檢查、審查結果 |
| `ORCA-###/validation.md` | QA | 驗收條件結果、檢查、缺陷 `DEF-###`、建議 |
| `ORCA-###/approval-log.md` | 接收代理記錄使用者的原話 | 關卡與變更決定 |
| `ORCA-###/stage-log.md` | 受理、階段代理、Coordinator、認領工具 | 狀態、略過、關卡與阻礙歷史 |
| `_index.md` | `node _tools/index.mjs work-items` | 產生的紀錄清單；絕不編輯 |
| `../_index/work-items.md` | `node _tools/work_index.mjs` | 產生的跨項目狀態表 |
| `../_index/ready-tasks.md` | `node _tools/work_index.mjs` | 產生的可認領任務清單與過期認領 |

## 生命週期概覽

`NEW` -> `TRIAGE` -> `READY` -> （階段工作）-> `REVIEW` -> 人類關卡 -> 下一階段
-> `VALIDATING` -> `REVIEW` -> `G3-CLOSURE` -> `COMPLETED`。符合所有
`ROUTE-BUG-SIMPLE` 條件的 `BUG` 會在附必要略過紀錄下略過 `ARCHITECTURE`；
`IMPROVEMENT` 可使用 `LITE` 架構。`BLOCKED` 會暫停任何非終止狀態；
`CANCELLED` 為終止狀態。細節：`../meta/state-machine.md` 與
`../pipeline/CONTEXT.md`。

## 指令（在 `icm/` 中執行）

```
node _tools/work_index.mjs            # validate and rebuild _index/work-items.md + ready-tasks.md
node _tools/work_index.mjs --check    # validate only, exit 1 on invariant errors
node _tools/index.mjs work-items      # rebuild work-items/_index.md
node _tools/links.mjs                 # check links and contract inputs
node _tools/claim_task.mjs --help     # atomic Task claim / heartbeat / release
```

## 如何開始或恢復

1. 閱讀 `../_index/work-items.md`，再閱讀該項目的 `CONTEXT.md`、`stage-log.md` 與
   `approval-log.md`。
2. 開啟 `../agents/CONTEXT.md` 中指名之角色的角色契約。
3. 遵循 `../pipeline/` 中該階段的契約；只載入其指名的輸入。
4. 冷啟動代理絕不依賴對話記憶：紀錄、日誌與任務檔案才是狀態。

## 新增工作項目

1. 受理指派下一個未使用的 `ORCA-###`，並將受理檔案從
   `../_templates/work-item/` 複製到 `work-items/ORCA-###/`。
2. 填寫 `CONTEXT.md`、`requirement.md`、分診欄位、`route`、`architecture_mode`，
   並在 `CREATE`、`ROUTE`、`TRIAGE -> READY` 事件發生時附加至日誌。
3. 以 `node _tools/work_index.mjs` 與 `node _tools/index.mjs work-items`
   重建索引；執行 `node _tools/work_index.mjs --check` 與 `node _tools/links.mjs`。
4. 向人類擁有者報告紀錄路徑、路由規則與待解問題。

# 工作項目 schema

工作項目是一個資料夾 `work-items/ORCA-###/`。Intake 從 `../_templates/work-item/`
複製其核心紀錄檔案；後續階段在產出交付物時，從 `../_templates/records/` 複製
其交付物起始檔。其 `CONTEXT.md` frontmatter 是下列欄位的
唯一真實來源。不要加入巢狀 YAML；工具只解析
這個扁平子集。

## 欄位

| 欄位 | 類型 | 必要 | 意義／歸屬位置 |
|---|---|---|---|
| `id` | `ORCA-###` | 是 | 必須與資料夾名稱相符 |
| `title` | string | 是 | 單行、成果導向 |
| `type` | `FEATURE \| BUG \| IMPROVEMENT` | 是 | 分流時設定 |
| `description` | string | 是 | 單行摘要；細節在 `requirement.md` |
| `priority` | `LOW \| NORMAL \| HIGH \| URGENT` | 是 | 由 Intake 依請求者輸入設定；絕不默默降低 |
| `status` | 見狀態表 | 是 | 生命週期狀態；規則見 `state-machine.md` |
| `current_stage` | `NONE \| ARCHITECTURE \| PLANNING \| DEVELOPMENT \| VALIDATION \| DONE` | 是 | 項目目前所在階段 |
| `route` | 階段的有序清單 | 是（分流後） | 此項目實際執行的階段；總是以 `PLANNING, DEVELOPMENT, VALIDATION` 結尾 |
| `architecture_mode` | `FULL \| LITE \| SKIPPED \| null` | 是 | 路由時必要；`SKIPPED` 僅限符合規則的簡單缺陷 |
| `assignee` | agent id 或 `null` | 是 | 目前單代理狀態的負責代理；在 DEVELOPMENT 中以任務 `assignee` 為準 |
| `dependencies` | `ORCA-###` 清單或 `[]` | 是 | 其他必須為 `COMPLETED` 才能讓此項目成為 `READY` 或 `IN_PROGRESS` 的工作項目；若無則空 |
| `requester` | string | 是 | 誰回報的；角色／名稱，不含機密 |
| `created` | `YYYY-MM-DD` | 是 | 系統時鐘的紀錄建立日期 |
| `updated` | `YYYY-MM-DD` | 是 | 最後狀態／中繼資料變更日期 |

**驗收條件** 是工作項目紀錄的必要部分，但其唯一歸屬位置是
`requirement.md` 中 `## Acceptance Criteria` 下的項目，編號為 `AC-1`、`AC-2`、...
工作項目 `CONTEXT.md` 連結到該區段。工作項目沒有至少一個可測試條件，
就不能離開 `TRIAGE`。

**描述**細節屬於 `requirement.md`（`問題／背景`、
`預期行為`）；frontmatter `description` 僅為單行摘要。

## 資料夾內容（視需要建立，絕不刪除）

| 路徑 | 寫入者 | 用途 |
|---|---|---|
| `CONTEXT.md` | Intake 建立；Coordinator／目前階段更新狀態欄位 | 紀錄卡、中繼資料、目前阻礙、閱讀地圖 |
| `requirement.md` | Intake（請求者措辭 + 條件） | 問題、預期行為、範圍、限制、AC |
| `architecture.md` | Architect | 需求分析、系統影響、設計、技術審查（或 LITE 影響註記） |
| `plan.md` | Planner | 執行計畫、任務地圖、相依順序、測試策略 |
| `tasks/TASK-###.md` | Planner 建立；Engineer／Reviewer 依規則更新 | 每個任務一個檔案 |
| `development.md` | 階段結尾的 Engineer／Coordinator | 整合摘要、變更檔案、審查結果、任務證據連結 |
| `validation.md` | QA | AC 逐項結果、執行的檢查、缺陷 `DEF-###`、風險、建議 |
| `approval-log.md` | Intake／Coordinator 僅記錄人類措辭 | 僅附加的關卡決定與變更核准 |
| `stage-log.md` | Intake、階段代理、Coordinator、認領工具 | 僅附加的狀態變更、略過、阻礙、修訂 |
| `tasks/.claims/TASK-###.lock` | 僅 `claim_task.mjs` | 作用中的認領鎖；不是文件 |

檔案不存在 = 階段交付物尚未產出。佔位文字不算完成。

## 工作項目狀態意義

| 狀態 | 意義 | 允許的 `current_stage` |
|---|---|---|
| `NEW` | 由 Intake 登錄；尚未分流 | `NONE` |
| `TRIAGE` | 正在確定類型、優先順序、範圍、路由與驗收條件 | `NONE` |
| `READY` | 已路由並等待目前階段的代理；在 DEVELOPMENT 中，沒有作用中的任務且至少有一個任務可挑選 | `ARCHITECTURE`, `PLANNING`, `DEVELOPMENT` |
| `IN_PROGRESS` | 階段工作者正在產出該階段的交付物，或至少有一個任務為 `IN_PROGRESS`／`REVIEW` | `ARCHITECTURE`, `PLANNING`, `DEVELOPMENT` |
| `BLOCKED` | 無法繼續；阻礙、擁有者與所需動作記錄於 `CONTEXT.md` + `stage-log.md` | 任何非 `DONE` 階段，或 `NONE` |
| `REVIEW` | 交付物完成並等待具名的人類關卡決定 | `ARCHITECTURE`, `PLANNING`, `VALIDATION` |
| `VALIDATING` | QA 正在階段 04 驗證項目 | `VALIDATION` |
| `COMPLETED` | 已記錄人類結案核准；項目結案 | `DONE` |
| `CANCELLED` | 人類取消；已記錄原因；未結任務凍結且絕不查詢 | 凍結的階段 |

狀態對應階段的速查表（驗證器強制執行此表）：

```
NONE:         NEW, TRIAGE, BLOCKED, CANCELLED
ARCHITECTURE: READY, IN_PROGRESS, REVIEW, BLOCKED, CANCELLED
PLANNING:     READY, IN_PROGRESS, REVIEW, BLOCKED, CANCELLED
DEVELOPMENT:  READY, IN_PROGRESS, BLOCKED, CANCELLED
VALIDATION:   VALIDATING, REVIEW, BLOCKED, CANCELLED
DONE:         COMPLETED
```

`VALIDATION` 中的 `REVIEW` 表示 QA 建議通過且結案核准待決。
QA 失敗會將項目退回 `DEVELOPMENT`（`READY`），而不重新開始流程。

## 路由欄位

- `route` 是 `[ARCHITECTURE?, PLANNING, DEVELOPMENT, VALIDATION]` 的有序子集。
  `PLANNING`、`DEVELOPMENT` 與 `VALIDATION` 絕不可略過。
- `architecture_mode`：
  - `FULL` - 完整 `architecture.md`（功能、具風險變更、非簡單缺陷）。
  - `LITE` - 簡化架構：系統地圖影響分析 + 簡短技術註記仍為必要；沒有冗長的
    替代方案區段。僅允許符合 `../pipeline/CONTEXT.md` 中每項低風險規則的
    `IMPROVEMENT`。
  - `SKIPPED` - 架構階段不在 `route` 中。僅允許符合 `../pipeline/CONTEXT.md`
    中每項簡單缺陷規則的 `BUG`；`stage-log.md` 中強制要有略過紀錄。
  - `null` - 分流前，或架構被略過時？使用 `SKIPPED`，不要用 `null`。
- 分流後的路由變更屬於變更提案（見 `approval-and-change.md`）。

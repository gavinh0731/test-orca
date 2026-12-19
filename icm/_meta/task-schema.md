# 任務 schema

任務是單一檔案 `work-items/ORCA-###/tasks/TASK-###.md`，複製自
`../_templates/task.md`。任務只存在於工作項目內。任務是 Engineer
認領的單位。

## 桌面欄位（frontmatter）

| 欄位 | 類型 | 必要 | 意義 |
|---|---|---|---|
| `task_id` | `TASK-###` | 是 | 必須與檔案名稱相符；在工作項目內唯一 |
| `work_item` | `ORCA-###` | 是 | 必須與父工作項目相符 |
| `title` | string | 是 | 單行，祈使句 |
| `kind` | `IMPLEMENTATION \| TEST \| REVIEW \| FIX` | 是 | 預設 `IMPLEMENTATION`；QA 退回的修正工作使用 `FIX` |
| `status` | `TODO \| READY \| IN_PROGRESS \| BLOCKED \| REVIEW \| DONE` | 是 | 生命週期；規則見 `state-machine.md` |
| `priority` | `LOW \| NORMAL \| HIGH \| URGENT` | 是 | 決定 `_index/ready-tasks.md` 中的挑選順序 |
| `role` | `engineer`（目前） | 是 | Planner 指派的執行角色；其他角色必須先更新 schema |
| `assignee` | agent id 或 `null` | 是 | 在 `IN_PROGRESS`／`REVIEW`／`DONE` 時為實作者；在 `TODO`／`READY`／`BLOCKED` 時為 `null` |
| `depends_on` | `TASK-###` 清單（同一項目）或 `[]` | 是 | 此任務成為 `READY` 前，所有列出的任務都必須是 `DONE` |
| `related_components` | 系統地圖元件 slug 清單或 `[]` | 是 | 例如 `[persistence, todo-list]`；每個 slug 都必須存在於 `system-map/COMPONENTS/<slug>.md` |
| `created` | `YYYY-MM-DD` | 是 | 由 Planner 設定 |
| `updated` | `YYYY-MM-DD` | 是 | 每次變更時更新 |
| `blocker` | string 或 `null` | 是 | `BLOCKED` 時必要 |
| `claimed_by` | agent id 或 `null` | 是 | 僅在 `IN_PROGRESS` 時非 null；由 `claim_task.mjs` 寫入 |
| `claim_token` | string 或 `null` | 是 | 柵欄 token；由工具寫入；對認領者保密 |
| `claimed_at` | ISO timestamp 或 `null` | 是 | 由工具寫入 |
| `last_heartbeat` | ISO timestamp 或 `null` | 是 | 由工具寫入；在租約到期前更新 |
| `attempts` | integer | 是 | 每次認領時遞增 |
| `reviewed_by` | agent id 或 `null` | 是 | 獨立審查者；必須與 `assignee` 不同 |
| `review_result` | `pass \| changes_requested \| null` | 是 | `REVIEW` 決定時必要；`DONE` 時必須為 `pass` |

## 內文區段（範本）

- `## Description` - 要變更什麼與為什麼，以已核准計畫為界。
- `## Acceptance Criteria` - 可測試檢查 `AC-1`、`AC-2`、... 這是任務本身的完成條件；
  工作項目條件保留在 `requirement.md`。
- `## Progress` - 僅附加的檢查點／恢復日誌。每次認領、阻礙、審查發現與交接都
  附加於此，讓冷啟動代理可以恢復。
- `## Result` - 實作證據：變更的檔案、執行的命令與實際結果、新增或執行的
  測試／檢查、已知限制、偏差。
- `## Review` - 審查者、日期、決定、發現。由審查者寫入。

## 任務狀態意義

| 狀態 | 意義 | 退出 |
|---|---|---|
| `TODO` | 已定義但尚未符合資格（計畫未核准、相依未滿足或項目暫停） | Planner/Coordinator -> `READY` |
| `READY` | 可挑選：計畫已核准、所有 `depends_on` 為 `DONE`、項目處於 DEVELOPMENT 且未受阻 | Engineer 認領 -> `IN_PROGRESS` |
| `IN_PROGRESS` | 一位 Engineer 持有有效租約／鎖 | 附證據轉 `REVIEW`，或轉 `BLOCKED` |
| `BLOCKED` | 無法繼續；已填寫 `blocker` 並釋放認領 | Coordinator/Planner -> `READY` 或 `TODO` |
| `REVIEW` | 實作完成；等待獨立程式碼審查 | Reviewer -> `DONE` 或退回 `READY` |
| `DONE` | 已審查並完成；證據保留 | 終止 |

## 就緒與認領

- **查詢是產生的，絕不靠記憶：** `_index/ready-tasks.md` 由
  `node _tools/work_index.mjs` 重建；它列出每個處於 `DEVELOPMENT` 項目中、所有相依皆為
  `DONE` 且沒有作用中鎖的 `READY` 任務。
- **絕不手動編輯任務來認領。** 使用：
  - `node _tools/claim_task.mjs claim ORCA-001 TASK-003 --agent <agent-id>`
  - `node _tools/claim_task.mjs heartbeat ORCA-001 TASK-003 --agent <id> --token <token>`
  - `node _tools/claim_task.mjs release ORCA-001 TASK-003 --agent <id> --token <token> --status REVIEW`
- **單一贏家：** 認領以專屬建立（`O_CREAT|O_EXCL`）建立 `tasks/.claims/TASK-###.lock`。
  第二個同時認領會失敗且不寫入任何內容。
- **租約：** 預設 30 分鐘（使用 `--ttl-minutes N` 覆寫）。以 `heartbeat` 更新。
  過期鎖僅可用 `claim --reclaim-expired` 接管；舊 token 失效，因此舊代理的
  heartbeat／release 會失敗（柵欄）。
- **中斷恢復：** 新代理閱讀任務的 `## Progress` 與
  `related_components` 卡片、檢查 `git diff`，然後恢復或重新認領。絕不需要先前的
  對話。
- **審查者規則：** 實作者不能設定 `DONE`。由不同代理（或人類）
  審查，寫入 `reviewed_by`、`review_result` 與 `## Review`。
- **取消邊界情況：** 任務狀態沒有 `CANCELLED`。工作項目被取消時，
  Coordinator 將任何作用中的認領釋放為 `BLOCKED`（註記：項目已取消）；所有
  非 DONE 任務凍結，且因項目已不在 DEVELOPMENT 而不列入 `_index/ready-tasks.md`。

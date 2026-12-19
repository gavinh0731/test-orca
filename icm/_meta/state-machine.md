# 狀態機

下方的每個轉換都是規範性的。`work_index.mjs --check` 會強制執行它能從磁碟讀取的
不變式；其餘由具名行為者與關卡上的人員檢查。
「人類」指專案擁有者；代理記錄擁有者的**確切措辭**。

## 關卡（人類核准為必要）

| 關卡 | 時機 | 具名交付物 | 核准紀錄 |
|---|---|---|---|
| `G1-ARCHITECTURE` | 階段 01 `REVIEW`（僅當 `ARCHITECTURE` 在 `route` 中；FULL 或 LITE） | `architecture.md` v1 | `approval-log.md` 列 `G1-ARCHITECTURE ... APPROVED` |
| `G2-PLAN` | 階段 02 `REVIEW` | `plan.md` v1 + 其任務 | `approval-log.md` 列 `G2-PLAN ... APPROVED` |
| `G3-CLOSURE` | QA 建議 PASS 後，階段 04 `REVIEW` | `validation.md` v1 | `approval-log.md` 列 `G3-CLOSURE ... APPROVED` |

`approval-log.md` 的決定列使用此管道格式，供驗證器讀取：

```
- YYYY-MM-DD | G1-ARCHITECTURE | architecture.md v1 | APPROVED | exact user wording | recorded by <agent>
```

允許的決定用語：`APPROVED`、`REJECTED`、`REVISION_REQUESTED`。被拒絕或
要求修訂的關卡絕不算核准。絕不發明措辭；若使用者尚未
明確核准具名任務／工作項目與具名交付物／版本，停止並
詢問。路由例外另外使用關卡 ID `ROUTE-EXCEPTION`，格式相同。

## 工作項目轉換

| 從 -> 到 | 之後階段 | 行為者 | 守衛條件／必要證據 | 副作用 |
|---|---|---|---|---|
| （建立） -> `NEW` | `NONE` | Intake | 範本複製到新的未使用 `ORCA-###`；設定 `created`／`updated` | `stage-log`：`CREATE` |
| `NEW` -> `TRIAGE` | `NONE` | Intake | 請求已釐清至足以分類 | `stage-log` |
| `TRIAGE` -> `READY` | `route` 中的第一個階段 | Intake | 類型、優先順序、描述已設定；`requirement.md` 至少有 1 個可測試的 `AC-n`；已設定 `route` + `architecture_mode`；若為 `SKIPPED`，完成略過紀錄（見下文）；不需要未滿足的工作項目相依性即可開始 | `stage-log`：`ROUTE`；若第一階段是 PLANNING，G2 之後仍適用 |
| `TRIAGE` -> `BLOCKED` | `NONE` | Intake/Coordinator | 缺少的資訊記錄於 `CONTEXT.md` 阻礙 + `stage-log` | 已記錄阻礙、擁有者、所需動作 |
| `READY` -> `IN_PROGRESS` | 不變 | 階段擁有者：Architect、Planner；DEVELOPMENT 由 Engineer 認領 | 階段輸入存在；DEVELOPMENT 僅由 `claim_task.mjs` 對任務執行 | 設定 `assignee`（DEVELOPMENT 除外）；`stage-log`：`START` |
| `READY` -> `BLOCKED` | 不變 | 階段擁有者／Coordinator | 已記錄阻礙 | `stage-log` |
| `IN_PROGRESS` -> `REVIEW` | `ARCHITECTURE` | Architect | `architecture.md` 完成（FULL 區段，或 LITE 影響 + 技術註記） | 關卡 `G1` 待決；`stage-log`：`DELIVERABLE` |
| `IN_PROGRESS` -> `REVIEW` | `PLANNING` | Planner | `plan.md` + 至少 1 個 `tasks/TASK-###.md`（全部為 `TODO`），條件存在 | 關卡 `G2` 待決；`stage-log`：`DELIVERABLE` |
| `IN_PROGRESS` -> `VALIDATING` | `VALIDATION` | Coordinator（或 Engineer 移交並由 Coordinator 檢查） | 所有任務皆為 `DONE`；`development.md` 存在且含審查結果；沒有任務為 `IN_PROGRESS`／`REVIEW`／`BLOCKED` | `stage-log`：`TO_VALIDATION` |
| 透過 QA 的 `IN_PROGRESS` -> `VALIDATING`？ | - | - | 僅能透過上方該列；QA 絕不驗證仍有未結任務的項目 | - |
| `IN_PROGRESS` -> `BLOCKED` | 不變 | 階段擁有者 | 已記錄阻礙 | `stage-log` |
| `REVIEW` -> `READY` | 下一階段 | Coordinator | `approval-log.md` 中有該階段關卡的有效 `APPROVED` 列，且包含確切措辭 | Architecture -> `PLANNING`；Planning -> `DEVELOPMENT` 且無相依性的任務變成 `READY`；`stage-log`：`GATE_PASS` |
| `REVIEW` -> `IN_PROGRESS` | 不變 | 階段擁有者 | 有效的 `REJECTED`／`REVISION_REQUESTED` 列，具名指出修訂要求 | 僅在未核准時原地修訂關卡文件；`stage-log`：`REVISION` |
| `REVIEW` -> `BLOCKED` | 不變 | Coordinator | 已記錄阻礙 | `stage-log` |
| `VALIDATING` -> `REVIEW` | `VALIDATION` | QA | `validation.md` 完成：每個 AC 都有 PASS/FAIL/BLOCKED/NOT TESTED，沒有未解決的 FAIL，建議為 `PASS` 或附揭露條件的 `CONDITIONAL PASS` | 關卡 `G3` 待決；`stage-log`：`QA_PASS` |
| `VALIDATING` -> `READY` | `DEVELOPMENT` | QA | `validation.md` 記錄至少 1 個 `DEF-###` 且建議為 `FAIL`；缺陷描述含重現方式 | 僅退回 DEVELOPMENT；架構／計畫維持；`stage-log`：`QA_FAIL` |
| `VALIDATING` -> `BLOCKED` | `VALIDATION` | QA | 阻礙記錄於 `validation.md` + `CONTEXT.md` | `stage-log` |
| `REVIEW` -> `COMPLETED` | `DONE` | Coordinator | `G3-CLOSURE ... APPROVED` 列，具名指出 `validation.md` v1 與確切使用者措辭 | `stage-log`：`CLOSED`；設定 `updated` |
| `BLOCKED` -> 先前狀態 | 不變 | Coordinator／階段擁有者 | 阻礙已解決；解決方式寫入 `stage-log`；先前狀態的守衛條件再次成立 | `stage-log`：`UNBLOCKED` |
| 任何非終止狀態 -> `CANCELLED` | 凍結 | Coordinator 依明確人類指示 | 已記錄確切人類措辭；所有 `IN_PROGRESS` 任務先釋放為 `BLOCKED`；已記錄原因 | `stage-log`：`CANCELLED`；任務凍結 |

`COMPLETED` 與 `CANCELLED` 為終止狀態。重新開啟已完成的項目需要新的
工作項目並在 `dependencies` 中連結，或經人類核准的變更提案。

## 任務轉換

| 從 -> 到 | 行為者 | 守衛條件／必要證據 | 副作用 |
|---|---|---|---|
| （建立） -> `TODO` | Planner | 工作項目在 `IN_PROGRESS`、階段 `PLANNING`、計畫草稿 | Planner 擁有任務內容；未設定認領欄位 |
| `TODO` -> `READY` | Planner（G2 後）／Coordinator | 計畫已核准（階段 `DEVELOPMENT`）；所有 `depends_on` 為 `DONE`；項目狀態為 `READY` 或 `IN_PROGRESS`；沒有阻礙 | 設定 `updated` |
| `TODO` -> `BLOCKED` | Planner/Coordinator | 原因記錄於 `blocker` + Progress | `stage-log` 或 Progress 註記 |
| `READY` -> `IN_PROGRESS` | 僅 Engineer 透過 `claim_task.mjs claim` | 任務為 `READY`；相依為 `DONE`；項目階段為 `DEVELOPMENT`，狀態為 `READY` 或 `IN_PROGRESS`；沒有作用中的鎖；若項目為 READY，則變成 `IN_PROGRESS` | 專屬鎖；認領欄位；`attempts += 1`；Progress 列；`stage-log` |
| `IN_PROGRESS` -> `REVIEW` | 認領的 Engineer 透過 `claim_task.mjs release --status REVIEW` | `## Result` 已填寫檔案、實際執行的檢查、限制／偏差；鎖已釋放；實作者保留在 `assignee` | Progress 列；下一位審查者可以行動 |
| `IN_PROGRESS` -> `BLOCKED` | 認領的 Engineer 透過 `release --status BLOCKED --note ...` | `--note` 說明阻礙、擁有者、下一步動作；設定 `blocker`；鎖已釋放，`assignee: null` | Progress 列 |
| `IN_PROGRESS` -> `READY` | 認領的 Engineer 透過 `release --status READY [--note ...]` | 自願交接；選用註記說明狀態／進度；鎖已釋放，認領欄位已清除 | Progress 列 |
| `REVIEW` -> `DONE` | Reviewer（代理 ID 不同於 `assignee`） | 程式碼審查通過；已填寫 `reviewed_by`、`review_result: pass`、`## Review`；證據與變更相符 | Coordinator 接著將新解除阻礙的任務提升為 `READY`，且若沒有任務為 `IN_PROGRESS`／`REVIEW`，將工作項目設為 `READY`（或當所有任務為 `DONE` 且 `development.md` 存在時移至 `VALIDATING`）；`stage-log`：`STATUS` |
| `REVIEW` -> `READY` | Reviewer | `review_result: changes_requested`，發現附加至 Progress；`assignee: null`，設定 `reviewed_by` | Engineer 重新認領；再一次嘗試 |
| `BLOCKED` -> `READY` 或 `TODO` | Coordinator/Planner | 已記錄解決方式；再次檢查相依守衛 | `blocker: null` |
| 任何非 DONE -> 取消時 `BLOCKED` | Coordinator 透過 `claim_task.mjs release --status BLOCKED` | 僅在工作項目被取消時 | 凍結，不再列為就緒 |

`DONE` 任務絕不編輯，除了在 `## Progress` 附加釐清事項；重新開啟需透過新的
`FIX` 任務引用缺陷或計畫附錄。若已驗證的修正變更已核准範圍，請遵循
`approval-and-change.md`。

### 由 `claim_task.mjs` 執行的狀態同步

- `claim` 只接受 `READY` 任務（或使用 `--reclaim-expired` 的過期 `IN_PROGRESS`
  租約），且所在工作項目的狀態為 `READY` 或 `IN_PROGRESS` 並處於 `DEVELOPMENT`。
  它會以專屬方式建立鎖（`wx`），將任務移至
  `IN_PROGRESS`，遞增 `attempts`，寫入認領欄位與 `CLAIM` Progress
  列。若工作項目原為 `READY`，它也會將項目移至 `IN_PROGRESS` 並
  附加 `START` 至 `stage-log.md`；否則只有 `updated` 改變。
- `heartbeat` 僅為目前代理 + token 延長租約。過期租約
  僅可由 Engineer 使用 `--reclaim-expired` 收回；舊 token 與
  認領欄位會被取代，因此舊持有者的 `heartbeat`／`release` 會失敗（柵欄）。
- `release` 需要目前的代理 + token，會移除鎖、清除認領欄位
  並附加 `RELEASE` Progress 列。對於 `READY`、`REVIEW` 或 `BLOCKED`，當
  工作項目處於 `DEVELOPMENT` 且目前為 `READY`／`IN_PROGRESS` 時，工具
  會由其任務重新推導工作項目狀態，並在狀態變更時附加 `STATUS` 列至
  `stage-log.md`：
  1. 任何任務為 `IN_PROGRESS` 或 `REVIEW` -> 工作項目 `IN_PROGRESS`；
  2. 否則任何任務為 `READY` -> 工作項目 `READY`；
  3. 否則任何任務為 `BLOCKED` -> 工作項目 `BLOCKED`；
  4. 否則不變（Coordinator 移至驗證或解決阻礙）。
- 工具絕不變更 `current_stage`、提升 `TODO` 任務、寫入
  `approval-log.md` 或結案項目。

## 略過紀錄（`stage-log.md` 中強制）

`architecture_mode: SKIPPED` 時為必要，且 `LITE` 時縮減範圍記於
`architecture.md` + `stage-log.md`：

```
- YYYY-MM-DD | SKIP ARCHITECTURE | rule=ROUTE-BUG-SIMPLE | reason=... | risk=LOW: ... | downstream=PLANNING gets <affected component, acceptance criteria, constraints> | decided_by=<Intake agent id> | human_approval=<n/a-rule | ROUTE-EXCEPTION row>
```

只有當 `pipeline/CONTEXT.md` 中的規則完全符合時，略過才有效。缺少
原因、風險、下游確認或可追溯性 = 不是有效略過；請設為
`TRIAGE`／`BLOCKED` 或使用完整路由。絕不略過 `PLANNING`、`DEVELOPMENT` 或
`VALIDATION`，也絕不略過適用的人類關卡。

## 驗證器強制的不變式（`work_index.mjs --check`）

1. ID 與列舉符合 schema；`id`／`task_id` 與資料夾／檔案名稱相符。
2. 工作項目 `status` 對其 `current_stage` 是允許的（schema 速查表）。
3. `route` 依序包含 `PLANNING, DEVELOPMENT, VALIDATION`，可選擇性地在前面
   加上 `ARCHITECTURE`；`architecture_mode` 與 `route` 一致。
4. 一旦使用架構路由的項目通過 `ARCHITECTURE`，G1 核准必須存在；一旦項目進入
   `DEVELOPMENT`，G2 核准必須存在；`COMPLETED` 時 G3 核准必須存在。
5. 略過架構時，`stage-log.md` 中有有效的 `SKIP ARCHITECTURE` 列。
6. 任務相依存在、非自我相依且不形成循環；`READY`／`IN_PROGRESS`／`REVIEW`／
   `DONE` 任務的所有相依皆為 `DONE`（`BLOCKED` 任務的相依除外）。
7. `IN_PROGRESS` 任務有 `claimed_by`、認領 token／時間戳與相符的鎖
   檔案；其他狀態沒有鎖。`REVIEW`／`DONE` 有證據與有效的
   `review_result`；`DONE` 的 `reviewed_by != assignee`。
8. 在 `DEVELOPMENT`：`READY` 項目沒有任務為 `IN_PROGRESS`／`REVIEW`；`IN_PROGRESS`
   項目至少有一個任務為 `IN_PROGRESS`／`REVIEW`；所有任務為 `DONE` 時要求階段為
   `VALIDATION` 或之後。
9. `related_components` 的 slug 存在於 `system-map/COMPONENTS/`。
10. 狀態為 `READY`／`IN_PROGRESS`／`REVIEW`／`VALIDATING`／`COMPLETED` 的工作項目
    其列出的每個工作項目相依皆為 `COMPLETED`；過期租約會回報為
    警告，且 `_index/ready-tasks.md` 中會顯示過時認領。
11. 產生的 `_index/` 檔案與全新建置相符。

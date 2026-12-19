# 走查測試結果 - 2026-12-19

範圍：在一次性沙盒中執行完整、冷啟動的情境，以驗證 `icm/` 工作區規則、驗證器、
產生的索引與認領工具。真實的 `index.html`、根目錄 `AGENTS.md`、`.opencode/` 與
`docs/tasks/` 均未修改。

## 環境與方法

- 儲存庫：`D:\project\test-project` 於 commit `29049e7`（追蹤檔案：`index.html`）。
- 執行環境：Node.js `v26.14.0`；沒有可用的 Python，因此所有工具皆為無相依性的
  Node ESM 腳本，位於 `icm/_tools/`。
- 沙盒：`R:\Temp\opencode\orca-icm-walktest-20261219\`（`icm/` 副本加上一份
  `index.html` 副本）。以下的工作項目與鎖定僅存在於該沙盒。
- 測試框架：沙盒根目錄的 `walktest.mjs` 複製核心範本、填入測試資料紀錄，並將
  真實 CLI 工具（`work_index.mjs`、`claim_task.mjs`、`links.mjs`、`index.mjs`）
  作為子程序啟動。`verify-map.mjs` 讀取真實 `index.html` 副本並檢查每一筆系統
  地圖引用。
- 結果（最終工作區重跑）：**136 個斷言通過，0 個失敗**；最終沙盒索引與全新建置
  相符（`0 errors, 0 warnings`），最終沙盒 `links.mjs`：
  `110 files, 250 links and inputs checked, 0 broken`。
- 測試資料註記：沙盒中所有實作／驗證證據文字均清楚標示為走查測試模擬；未編輯
  任何產品程式碼，也未執行部署或破壞性儲存庫動作。沙盒中的人類關卡核准列是
  用於測試狀態轉換的測試字串，不是真實核准。

## 情境 1 - 新 FEATURE（完整路由、全部三道關卡）：ORCA-001

請求："Add keyboard shortcut to start or pause the timer"（`FEATURE`、`NORMAL`）。

| 步驟 | 觀察結果 |
|---|---|
| Intake `NEW` -> `TRIAGE` -> `READY` at `ARCHITECTURE` (`ROUTE-FEATURE-FULL`, mode `FULL`) | `work_index.mjs --check` exit 0 at each state; `_index/work-items.md` lists ORCA-001 |
| Architect starts (`IN_PROGRESS`), writes `architecture.md`, submits `REVIEW` | Validator passes; no Task or plan exists yet; G1 pending |
| Fixture human row `G1-ARCHITECTURE ... APPROVED` recorded; Coordinator moves to `PLANNING` | Validator passes; planning is blocked before the row exists |
| Planner writes `plan.md` + `TASK-001` (depends none), `TASK-002` (depends `TASK-001`), submits `REVIEW` | Validator passes; `_index/ready-tasks.md` still `_No ready tasks._` before G2 |
| Fixture `G2-PLAN ... APPROVED`; item `DEVELOPMENT/READY`, `TASK-001` READY | Ready index lists only `TASK-001`; `TASK-002` stays TODO |
| `engineer-impl-a` runs `claim ORCA-001 TASK-001`, heartbeat, fills `## Result`, releases `--status REVIEW` | `CLAIMED ... attempts=1; token=...`; Work Item `READY -> IN_PROGRESS`; lock exists only while `IN_PROGRESS`; release removes lock |
| Reviewer `engineer-rev-b` (different id) sets `TASK-001` `DONE`, Coordinator promotes `TASK-002` READY and item `READY` | Validator passes; ready index moves to `TASK-002` |
| `engineer-impl-b` claims/completes `TASK-002`; reviewer `engineer-rev-a` passes it | After both Tasks are DONE but before stage move, validator exits 1 with `all Tasks are DONE; item must move to VALIDATION/VALIDATING` - expected guard |
| `development.md` written; item `VALIDATION/VALIDATING`; QA writes `validation.md` (`PASS`) and sets `REVIEW`; fixture `G3-CLOSURE ... APPROVED`; item `COMPLETED/DONE` | Validator passes at every valid state; final index row shows `COMPLETED | DONE` |

## 情境 2 - 簡單 BUG 略過 ARCHITECTURE：ORCA-002

請求："Pause button label stays on Pause after timer finishes"（`BUG`、`HIGH`）。

- 由 `ROUTE-BUG-SIMPLE` 路由：`route: [PLANNING, DEVELOPMENT, VALIDATION]`、
  `architecture_mode: SKIPPED`。
- `stage-log.md` 包含一行略過紀錄，具備所有必要欄位：
  `rule=ROUTE-BUG-SIMPLE | reason=... | risk=LOW: ... | downstream=... |
  decided_by=intake-01 | human_approval=n/a-rule`。
- 驗證器接受該路由；`architecture.md` 全程不存在；沒有 `G1-ARCHITECTURE` 列；
  G2/G3 關卡與所有必要階段仍會執行。
- 規劃師建立一個 `FIX` 任務，工程師認領／釋放，獨立審查者通過它，QA 建議 PASS，
  測試資料 G3 已核准，最終狀態 `COMPLETED/DONE`。
- 結果：只有在記錄規則資料時略過路徑才成立；`PLANNING`、`DEVELOPMENT`、
  `VALIDATION` 與 G2/G3 未被略過。

## 情境 3 - IMPROVEMENT LITE + 中斷代理恢復：ORCA-003

請求："Include completed count in the task stats line"（`IMPROVEMENT`、`LOW`、
`architecture_mode: LITE`）。

| 步驟 | 觀察結果 |
|---|---|
| Route `ROUTE-IMPROVEMENT-LITE` | Accepted with LITE; full route retained; G1/G2 still required |
| G1/G2 fixture approvals; `TASK-001` READY | Item in `DEVELOPMENT`, `engineer-resume-a` claims with `--ttl-minutes 1` |
| `engineer-resume-b` tries `claim --reclaim-expired` while lease active | Exit 2: `task TASK-001 claim by engineer-resume-a is still active until ...` |
| Sandbox time simulation: lock `expires_at` rewritten to a past timestamp (tool has no clock-injection switch) | `work_index.mjs` exits 0 with `WARN ... claim lease expired ... (agent engineer-resume-a); reclaim with --reclaim-expired`; `_index/ready-tasks.md` stale-claim table names old agent |
| Claim by `engineer-resume-b` without flag | Exit 2: `task TASK-001 status is IN_PROGRESS, not READY` |
| Claim by `engineer-resume-b` with `--reclaim-expired` | Exit 0: `CLAIMED ... attempts=2`; Task Progress records `reclaimed expired claim from engineer-resume-a`; Task `claimed_by` updated |
| Old agent heartbeat and release with old token | Exit 2 both: `lease lost ... token/agent mismatch (fenced)` and `release rejected (fenced)`; Task still belongs to new agent |
| New agent heartbeat succeeds; resumes from `## Progress`, fills Result, releases REVIEW; reviewer `engineer-resume-c` passes; normal QA/G3 closure | All validator checks pass; item ends `COMPLETED/DONE` with `architecture.md` present in LITE mode |

## 情境 4 - 並行任務認領：ORCA-004..ORCA-008

五個 DEVELOPMENT/READY 測試項目各有一個 READY 任務。跨這些項目同時啟動十二個
認領程序：ORCA-004..ORCA-007 各兩個，ORCA-008 四個。

| 項目 | 認領程序 | 勝出者 | 落敗者 |
|---|---|---|---|
| ORCA-004 | 2 | `engineer-race-004a` | 1 exit 2 (`status is IN_PROGRESS, not READY`) |
| ORCA-005 | 2 | `engineer-race-005a` | 1 exit 2 (same) |
| ORCA-006 | 2 | `engineer-race-006a` | 1 exit 2 (same) |
| ORCA-007 | 2 | `engineer-race-007a` | 1 exit 2 (same) |
| ORCA-008 | 4 | `engineer-race-008a` | 3 exit 2 (same) |

競速之後：每個項目皆為 `IN_PROGRESS`，每個任務的 `attempts: 1`，恰好一行
`CLAIM` Progress 列，一個 `agent` 等於勝出者的鎖定，且 `_index/ready-tasks.md`
沒有留下任何任務；`work_index.mjs --check` 回報 0 個錯誤。在此次執行中，落敗
程序在抵達獨占鎖建立（`wx`）前就先觀察到勝出者的任務狀態變更，因此錯誤訊息為
`status is IN_PROGRESS` 而非 `claim race lost`；兩條路徑都會在不寫入的情況下
拒絕。另一組預先植入作用中鎖定的測試（ORCA-095，任務仍為 `READY`）確認僅憑
鎖定存在即可阻擋認領：exit 2
`task TASK-001 is already claimed by engineer-holder until ...`，任務未變更。

## 情境 5 - 在真實 `index.html` 上進行系統地圖影響分析

`verify-map.mjs` 驗證沙盒副本的雜湊與儲存庫 `index.html` 相符（838 條內容列，
未變更）。結果：

- **引用：** 12 個系統地圖檔案中共有 188 筆 `index.html:NN`／範圍引用，
  102 個不同範圍；每個被引用的列／範圍都在 1..838 內；最大被引用列為 835。
- **影響 A - 縮短專注時間（25 -> 20 分鐘）：** `CHANGE-IMPACT.md` 第 1 節
  開啟 `timer-engine`、`focus-session` 與 `ui-shell`（靜態提示引用
  `index.html:347`），列出檢查 `SMOKE-01`、`SMOKE-02`、`SMOKE-03`、
  `FINISH-01`、`FINISH-02`、`THEME-01`、`TITLE-01`，並明確排除儲存形狀、音訊
  合成器內部與任務新增／刪除。原始碼檢查：第 347 列是靜態的 25/5 提示；
  第 414-418 列定義 `FOCUS_MS = 25 * 60 * 1000`、`BREAK_MS = 5 * 60 * 1000`、
  `DEFAULT_TITLE`、`RING_R = 104`、`RING_C`。
- **影響 B - 新增一個儲存的任務欄位：** 第 3 節開啟 `persistence`、
  `state-persistence`、`todo-list`、`timer-engine` 與 `INTERFACES.md` 第 1 節，
  並說明舊的已儲存項目可能缺少新欄位；在 `loadState` 中正規化或容忍缺失值
  （變更儲存鍵需要遷移／回退）。原始碼檢查：`loadState()` 位於第 455-470 列，
  檢查 `Array.isArray(parsed.tasks)` 並預設缺失的 `currentId`／`focusCount`；
  第 747 列以 `task.tomatoes > 0` 容忍每項任務缺少 `tomatoes`。
- **影響 C - 雲端同步／後端（無相符情境）：** 沒有相符情境；
  `CHANGE-IMPACT.md` 要求停止並記錄 `NEEDS_ANALYSIS` 而非猜測；
  `INTERFACES.md` 說明沒有 `fetch`／`XMLHttpRequest`、cookie、iframe/postMessage
  或伺服器 API；`DEPENDENCIES.md` 說明不存在第三方套件、CDN、建置工具、CI
  或測試框架。完整路由的架構階段必須先分析它，才能擴充地圖。

## 負向防護檢查

每次檢查後皆移除所有臨時測試檔案；最終重建：`0 errors, 0 warnings`。

| 無效狀態 | 驗證器／工具結果 |
|---|---|
| FEATURE placed in `PLANNING` without G1 approval (and missing `architecture.md`) | Exit 1: `architecture stage output architecture.md is missing` and `past ARCHITECTURE without G1-ARCHITECTURE APPROVED in approval-log.md` |
| FEATURE routed with SKIPPED architecture and a skip record | Exit 1: `architecture skip is only allowed for BUG unless ROUTE-EXCEPTION approved` |
| FEATURE using LITE architecture | Exit 1: `LITE architecture is only allowed for IMPROVEMENT unless ROUTE-EXCEPTION approved` |
| Task `DONE` with `reviewed_by == assignee` | Exit 1: `DONE reviewer must differ from implementer` (plus expected stage-state errors) |
| Claim against a Task with an active lock file | Claim process exit 2, message `already claimed by engineer-holder`; Task remained `READY` |

情境 1 的預期錯誤：所有任務皆 DONE 但仍在 `DEVELOPMENT` -> exit 1
`all Tasks are DONE; item must move to VALIDATION/VALIDATING` 與
`IN_PROGRESS item in DEVELOPMENT needs at least one IN_PROGRESS/REVIEW Task`。

最終沙盒狀態：8 個工作項目（ORCA-001..003 COMPLETED/DONE、ORCA-004..008
IN_PROGRESS/DEVELOPMENT）、9 個任務、0 個可認領任務、0 個過期認領、0 個錯誤。

## 走查測試發現的工作區修復

1. **紀錄範本已與交付物起始範本分離。** 先前整批複製
   `_templates/work-item/` 會把空白的 `architecture.md`、`plan.md`、
   `development.md` 與 `validation.md` 放入每個新項目，因此略過的路由看起來像
   有架構交付物，且空白標題可能被算作存在。受理現在只複製
   `_templates/work-item/`（CONTEXT、requirement、approval-log、stage-log）；
   階段代理從 `_templates/records/` 複製起始範本。
2. **審查決定後的工作項目狀態。** `work_index.mjs` 強制要求：處於
   `IN_PROGRESS` 的 `DEVELOPMENT` 項目有一個作用中任務，而 `READY` 項目至少有
   一個 READY 任務。Coordinator／工程師／狀態機文件現在要求在審查者
   `DONE`／`changes_requested` 後重新推導工作項目的 `READY`／`BLOCKED`，
   並附上 `STATUS` 階段紀錄項目。
3. **實作期間新增驗證器強化並重新測試：** 所有項目載入後才檢查工作項目相依性
   （無論 ID 順序皆可運作）；路由前取消且 `route` 為空會被接受；略過路由紀錄
   必須包含 `decided_by=` 與 `human_approval=`；路由前 `architecture_mode`
   必須為 null。
4. **工具／文件對齊：** `release` 先更新任務再解除鎖定連結；`stage-log` 範本
   列出 `STATUS` 事件；`claim_task.mjs` 行為記錄於 `_meta/state-machine.md`；
   修正 `links.mjs` 輸入路徑，使工作區檢查乾淨通過。
5. **`links.mjs` 乾淨基準：** 加入 `DESIGN.md` 與驗證文件後，儲存庫工作區最終為
   `53 files, 242 links and inputs checked, 0 broken`。

## 殘餘風險與未測試邊界

- 測試資料是合成狀態／證據測試；它們不會操作瀏覽器 UI、音訊或真實產品行為。
  實際 Orca 程式碼變更的驗證仍需依
  `pipeline/04_validation/references/manual-test-checklist.md` 進行人工／瀏覽器
  檢查。
- 租約到期是透過改寫沙盒鎖定中的 `expires_at` 模擬，而不是等待實際時鐘 TTL。
  真實實際時鐘到期使用相同比較（`expires_at <= Date.now()`），但未等待時間流逝。
- 檔案系統租約不是多寫者資料庫交易：`claim`、`heartbeat` 與 `release` 會依序
  讀寫鎖定 JSON 及任務／工作項目 Markdown 檔案。寫入之間若發生崩潰，或心跳
  恰好在過期回收的瞬間競速，可能留下不一致的鎖定／紀錄，需由操作者或
  Coordinator 從磁碟修復。單一勝出者認領與回收後隔離已測試；同時發生的
  心跳／回收交錯則未測試。
- 並行認領執行中，落敗者是在任務狀態被拒絕，而非觀察到低階 `wx` EEXIST 分支；
  獨占建立已實作且作用中鎖定拒絕已分別測試，但未插入決定性的程序屏障來強制
  兩者於同一微秒抵達 `wx`。
- `work_index.mjs` 強制結構不變式與關卡／證據存在，而非書面證據的語意品質；
  檢查清單與人類關卡仍負責判斷內容。複製後未填寫的佔位標題仍可能通過結構檢查，
  除非審查者察覺。
- 根工作流程（`AGENTS.md`、`.opencode/`、`docs/tasks/`）刻意保持不動；其與
  `icm/` 的互動仍是 `DESIGN.md` 中的待決事項。

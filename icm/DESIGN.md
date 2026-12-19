# Orca ICM 工作區 - 設計紀錄

這是 `icm/` 工作區的設計紀錄：它為何如此形塑、各部分擁有什麼、通過了什麼驗證，以及仍有什麼尚未定案。它是設計的地圖；規範性規則位於連結的檔案中，不在此重複。

- 基準產品：`../index.html`，838 行內容，提交 `29049e7`（2026-12-18）。
- 工作區根目錄：`icm/`；進入點：[AGENTS.md](AGENTS.md)。
- 設計日期：2026-12-19。
- 狀態：全部四種形式／支援工具皆已建置並完成走測；第 1 階段邊界與未定問題列於第 13 節。

## 1. 脈絡與限制

該倉庫是既有的單檔瀏覽器應用程式，並非全新專案。Phase A 檢視發現：

| 項目 | 觀察到的狀態 |
|---|---|
| 產品原始碼 | 僅追蹤 `index.html`；靜態 Pomodoro 計時器 + 每日待辦清單，內嵌 CSS/JS，`localStorage` 持久化，無建置、無套件、無網路呼叫 |
| 既有的根工作流程 | 未追蹤的 `AGENTS.md`、`.opencode/`、`docs/tasks/` - 位於 `icm/` 之外，保持不動 |
| 執行環境 | 存在 Node.js `v26.14.0`；未安裝 Python |
| 倉庫狀態 | 未追蹤的根工作流程檔案加上新的 `icm/`；已追蹤的 `index.html` 在 `29049e7` 未修改 |

此設計所接受的硬性限制：

1. 不得修改或破壞 `index.html` 或既有的根工作流程檔案。
2. 第 1 階段恰好使用四種 ICM 形式：**流程**、**系統地圖**、**紀錄庫**、**知識包**。Umbrella 與 Context Map 刻意排除。
3. 僅四個階段：`01_architecture`、`02_planning`、`03_development`、`04_validation`。無起始、發佈、部署或維護階段。
4. 條件式路由僅限已核准者：簡單的 `BUG` 可跳過 `ARCHITECTURE`，但須有強制跳過紀錄；低風險的 `IMPROVEMENT` 可使用 `LITE` 架構。強制階段與人類關卡永不跳過。
5. ID `ORCA-###` 用於工作項目；類型 `FEATURE | BUG | IMPROVEMENT`；工作項目狀態恰為 `NEW, TRIAGE, READY, IN_PROGRESS, BLOCKED, REVIEW, VALIDATING, COMPLETED, CANCELLED`；任務狀態恰為 `TODO, READY, IN_PROGRESS, BLOCKED, REVIEW, DONE`；任務執行角色 `engineer`。
6. 認領是併發安全的，且工作可從磁碟恢復，無需聊天記憶。
7. 系統地圖只描述真實原始碼；不確定的事實標記為 `UNKNOWN` / `NEEDS_ANALYSIS`，絕不臆造。

### 交付物及其所在位置

| 要求的交付物 | 位置 |
|---|---|
| ICM 設計 | 本檔案、[CONTEXT.md](CONTEXT.md)、[AGENTS.md](AGENTS.md) |
| 目錄結構 | 下方第 3 節；每個資料夾都有 `CONTEXT.md` |
| 流程規格 | [pipeline/CONTEXT.md](pipeline/CONTEXT.md) 及階段契約 |
| 工作項目 schema | [_meta/work-item-schema.md](_meta/work-item-schema.md) |
| 任務 schema | [_meta/task-schema.md](_meta/task-schema.md) |
| 狀態轉換規則 | [_meta/state-machine.md](_meta/state-machine.md) |
| 代理協定 | [agents/CONTEXT.md](agents/CONTEXT.md) 及角色契約 |
| 系統地圖規格 | [system-map/CONTEXT.md](system-map/CONTEXT.md)、[system-map/SYSTEM.md](system-map/SYSTEM.md) |
| 走測結果 | [verification/walk-test-results.md](verification/walk-test-results.md) |
| 未解決的設計問題 | 下方第 13 節 |

## 2. ICM 設計與層級對應

### 使用中的四種形式

| 形式 | 位置 | 單一職責 |
|---|---|---|
| 流程 | `pipeline/` | 四個階段契約、路由規則與退出條件 |
| 系統地圖 | `system-map/` | 真實 Orca 系統今日的樣貌與變更會觸及什麼 |
| 紀錄庫 | `work-items/` | 每個 `ORCA-###` 工作項目一個持久紀錄資料夾，含其任務 |
| 知識包 | `knowledge/` | 可重複使用的標準與準則，絕不逐項目複製 |

**為何第 1 階段沒有 Umbrella 或 Context Map：** 只有一個產品、一個流程和一個工作區根目錄。只有在需要跨多個流程／產品路由時才需要 Umbrella，跨多個工作區路由時才需要 Context Map。它們的路由職責由 [AGENTS.md](AGENTS.md) 加上產生的索引完成。這是刻意的第 1 階段邊界，於未定問題 Q1 重新檢視。

### 層級對應

| ICM 層級 | 檔案 |
|---|---|
| 目錄（僅路由：「我該去哪裡？」） | [AGENTS.md](AGENTS.md)、[CONTEXT.md](CONTEXT.md)、每個資料夾的 `CONTEXT.md`、[system-map/SYSTEM.md](system-map/SYSTEM.md)、產生的 `_index.md` / `_index/` 檢視 |
| 契約（各單一職責） | `pipeline/` 下的階段契約、`agents/` 下的角色契約、紀錄契約（`work-items/CONTEXT.md`、schema） |
| 工廠（跨執行穩定） | `_meta/`、`_templates/`、`_tools/`、`knowledge/`、流程規則、系統地圖卡片 |
| 產品（單次執行） | 一個 `work-items/ORCA-###/` 資料夾及其產物；產生的 `_index/` 檢視 |

兩項不變式形塑一切：

- **狀態存在磁碟上。** 工作項目狀態是 `work-items/ORCA-###/CONTEXT.md` 中的 `status:` 欄位；任務狀態是其任務檔案中的 `status:` 欄位。產生的索引與系統地圖是衍生或驗證過的檢視，絕非手動編輯的狀態。
- **每個事實只有一個歸屬。** 需求位於 `requirement.md`；決策位於 `approval-log.md`；狀態歷程與跳過位於 `stage-log.md`；系統事實位於 `system-map/`；標準位於 `knowledge/`。不一致的副本會被更正，絕不保留為第三份來源。完整表格位於 [_meta/conventions.md](_meta/conventions.md)。

## 3. 目錄結構

```
icm/
  AGENTS.md                     entry point and router
  CONTEXT.md                    workspace in one screen: forms, layers, commands
  DESIGN.md                     this design record
  _meta/                        stable rules
    CONTEXT.md                  index of rules
    conventions.md              IDs, naming, dates, frontmatter subset, ownership, commands
    work-item-schema.md         Work Item fields, folder contents, statuses by stage
    task-schema.md              Task fields, body sections, claim/readiness rules
    state-machine.md            legal transitions, gates, skip record, validator invariants
    approval-and-change.md      human gates, change proposals, scope control, blockers
  _templates/                   blank starters; copied, never edited in place
    component.md                new System Map component card
    process.md                  new System Map process card
    task.md                     Task starter
    work-item/                  Intake-only record files: CONTEXT.md, requirement.md,
                                 approval-log.md, stage-log.md
    records/                    deliverable starters written by later stages:
                                 architecture.md, plan.md, development.md, validation.md
  pipeline/                     Pipeline form
    CONTEXT.md                  stage map, conditional routes, skip record rules
    01_architecture/CONTEXT.md  + references/architecture-checklist.md
    02_planning/CONTEXT.md      + references/planning-checklist.md
    03_development/CONTEXT.md   (no reference subfolder; uses knowledge/ + Task/Reviewer rules)
    04_validation/CONTEXT.md    + references/manual-test-checklist.md
  agents/                       agent protocol (cold-start contracts)
    CONTEXT.md                  cold start, role routing, boundaries, agent id format
    intake.md  architect.md  planner.md  engineer.md  qa.md  coordinator.md
  work-items/                   Record Library form
    CONTEXT.md                  record contract, folder map, commands
    _index.md                   generated listing
    ORCA-###/                   one folder per Work Item (created by Intake on demand)
      CONTEXT.md  requirement.md  approval-log.md  stage-log.md
      architecture.md  plan.md  development.md  validation.md   (as routed/needed)
      tasks/TASK-###.md  tasks/.claims/TASK-###.lock
  system-map/                   System Map form (verified against real index.html)
    CONTEXT.md                  walk order, universes, name collisions, update protocol
    SYSTEM.md                   map entry and status
    INTERFACES.md  DEPENDENCIES.md  CHANGE-IMPACT.md
    COMPONENTS/                 CONTEXT.md, _index.md, six component cards
    processes/                  CONTEXT.md, _index.md, three process cards
  knowledge/                    Knowledge Bundle form
    CONTEXT.md  coding-standards.md  architecture-rules.md
    development-guidelines.md  testing-standards.md
  _index/                       generated cross-record views (never edit)
    work-items.md  ready-tasks.md
  _tools/                       Node ESM workspace tools (see section 10)
    lib.mjs  work_index.mjs  claim_task.mjs  index.mjs  links.mjs
  verification/                 evidence, not specification
    CONTEXT.md  walk-test-results.md
```

註解：

- **範本拆分：** `_templates/work-item/` 僅包含 Intake 建立工作項目時複製的檔案（`CONTEXT.md`、`requirement.md`、`approval-log.md`、`stage-log.md`）。交付物起始檔位於 `_templates/records/`，由產生它們的階段複製。這可避免新工作項目攜帶空白的 `architecture.md` / `plan.md` 檔案，使被跳過的階段看起來已存在。
- `_templates/` 依設計排除於連結檢查之外（其佔位符描述未來的檔案）；其他每個資料夾，包括 `work-items/` 與 `verification/`，都會被檢查。
- 倉庫中不儲存任何佔位工作項目；`work-items/` 僅持有 `CONTEXT.md` 與產生的 `_index.md`，直到真正進行 intake。

## 4. 流程設計

規範性文件：[pipeline/CONTEXT.md](pipeline/CONTEXT.md) 及每個階段的 `CONTEXT.md`。

| 階段 | 職責 | 工作項目資料夾中的交付物 | 退出 |
|---|---|---|---|
| `01_architecture` | 瞭解影響、設計最小方案 | `architecture.md` | 人類關卡 `G1-ARCHITECTURE` |
| `02_planning` | 將已核准範圍分解為可認領的任務 | `plan.md` + `tasks/TASK-###.md` | 人類關卡 `G2-PLAN` |
| `03_development` | 實作、整合、獨立審查 | 程式碼變更、任務證據、`development.md` | 所有任務 `DONE`、已審查、證據完整 |
| `04_validation` | 獨立驗證並準備結案 | `validation.md`、缺陷 | QA `PASS`，接著人類關卡 `G3-CLOSURE` |

不存在用於起始、發佈、部署、維護或產品生命週期的階段。每個功能請求與錯誤報告都是新的工作項目；流程從第一個路由的階段進入。每個階段代理僅載入其契約與指名的輸入，而非其他工作項目或整個工作區。

### 路由規則

路由在 `TRIAGE` 時固定並寫入工作項目 frontmatter（`route`、`architecture_mode`）及 `stage-log.md`。`PLANNING -> DEVELOPMENT -> VALIDATION` 對每個工作項目皆為強制。

| 情況 | 規則 ID | 路由 | `architecture_mode` | 關卡 |
|---|---|---|---|---|
| 任何 `FEATURE` | `ROUTE-FEATURE-FULL` | ARCHITECTURE -> PLANNING -> DEVELOPMENT -> VALIDATION | `FULL` | G1, G2, G3 |
| 滿足每一項簡單錯誤條件的 `BUG` | `ROUTE-BUG-SIMPLE` | PLANNING -> DEVELOPMENT -> VALIDATION | `SKIPPED` | 跳過紀錄, G2, G3 |
| 任何其他 `BUG` | `ROUTE-BUG-FULL` | full | `FULL` | G1, G2, G3 |
| 滿足每一項低風險條件的 `IMPROVEMENT` | `ROUTE-IMPROVEMENT-LITE` | full | `LITE` | G1, G2, G3 |
| 任何其他 `IMPROVEMENT` | `ROUTE-IMPROVEMENT-FULL` | full | `FULL` | G1, G2, G3 |
| 不清楚／存疑／條件未全部成立 | 預設 | full | `FULL` | G1, G2, G3 |

`ROUTE-BUG-SIMPLE` 需全部滿足：可重現的錯誤且有清楚的預期／實際結果；系統地圖識別受影響元件且不需新元件／介面／資料模型；不變更介面、儲存鍵／schema、無關的 UI 行為或相依性；無安全／隱私／資料遺失影響且無遷移；局部修正（單一元件中最多兩個任務）且具可測試驗收條件，包括迴歸檢查。任何疑慮即走完整路由。

`ROUTE-IMPROVEMENT-LITE` 需全部滿足：改善既有行為（非新功能／元件）；不變更介面契約、儲存 schema、相依性或安全邊界且易於回復；受影響的元件／介面／行為已由地圖確認且無關鍵的 `NEEDS_ANALYSIS`；`architecture.md` 仍包含需求分析、既有行為、引用的影響分析、技術註記與測試策略（僅可縮短較長的替代方案章節）。

任何超出這些規則的情況，需在 `approval-log.md` 中有 `ROUTE-EXCEPTION ... APPROVED` 紀錄，triage 才能完成。

### 跳過紀錄（當 `architecture_mode: SKIPPED` 時為強制）

附加至 `stage-log.md`：

```
- YYYY-MM-DD | SKIP ARCHITECTURE | rule=ROUTE-BUG-SIMPLE | reason=... | risk=LOW: ... | downstream=PLANNING gets <affected components, acceptance criteria, constraints> | decided_by=<Intake agent id> | human_approval=<n/a-rule | ROUTE-EXCEPTION row>
```

缺少原因、風險判斷、下游確認或可追溯性會使跳過無效；驗證器會拒絕不完整的紀錄。`PLANNING`、`DEVELOPMENT`、`VALIDATION` 及所有適用的人類關卡永不跳過 - 即使簡單錯誤或 LITE 改善也一樣。`LITE` 仍需要 `G1-ARCHITECTURE`。

## 5. 工作項目 schema 與生命週期

規範性文件：[_meta/work-item-schema.md](_meta/work-item-schema.md)。單一真實來源：`work-items/ORCA-###/CONTEXT.md` 的 frontmatter（僅限扁平 YAML 子集）。

欄位：`id`、`title`、`type`（`FEATURE|BUG|IMPROVEMENT`）、`description`、`priority`（`LOW|NORMAL|HIGH|URGENT`）、`status`、`current_stage`、`route`、`architecture_mode`（`FULL|LITE|SKIPPED|null`）、`assignee`、`dependencies`（`ORCA-###` 清單或 `[]`）、`requester`、`created`、`updated`。

狀態意義與允許的階段（`work_index.mjs --check` 強制此點）：

| 狀態 | 意義 | 允許的 `current_stage` |
|---|---|---|
| `NEW` | 已登錄，尚未 triage | `NONE` |
| `TRIAGE` | 分類中、路由中、撰寫可測試的 AC | `NONE` |
| `READY` | 已路由並等待當前階段的代理；在 DEVELOPMENT 中，存在可挑選的工作 | `ARCHITECTURE`, `PLANNING`, `DEVELOPMENT` |
| `IN_PROGRESS` | 正在產出階段交付物，或至少一個任務為 `IN_PROGRESS`/`REVIEW` | `ARCHITECTURE`, `PLANNING`, `DEVELOPMENT` |
| `BLOCKED` | 無法繼續；已記錄阻礙、影響、負責人、所需行動 | 任何非 `DONE` 的階段或 `NONE` |
| `REVIEW` | 交付物完成，等待指名的人類關卡 | `ARCHITECTURE`, `PLANNING`, `VALIDATION` |
| `VALIDATING` | QA 正在階段 04 驗證 | `VALIDATION` |
| `COMPLETED` | 已記錄人類結案核准 | `DONE` |
| `CANCELLED` | 人類取消；未完成任務凍結 | 凍結階段 |

`COMPLETED` 與 `CANCELLED` 為終止狀態。重新開啟需要由 `dependencies` 連結的新工作項目，或人類核准的變更提案。相依性必須為 `COMPLETED`，依附項目才能成為 `READY` 或更後面的狀態（在所有項目載入後檢查，因此 ID 順序無關）。

工作項目資料夾檔案：`CONTEXT.md`、`requirement.md`（含編號的 `AC-n` 條件 - 至少需要一項可測試的條件才能離開 `TRIAGE`）、`architecture.md`、`plan.md`、`tasks/TASK-###.md`、`development.md`、`validation.md`、`approval-log.md` 與 `stage-log.md`（兩者皆僅附加），以及 `tasks/.claims/TASK-###.lock`（工具擁有的租約，不是文件）。檔案不存在 = 未產出；佔位文字不計為證據。

## 6. 任務 schema、認領與恢復

規範性文件：[_meta/task-schema.md](_meta/task-schema.md)。任務是一個 `work-items/ORCA-###/tasks/TASK-###.md`，在其工作項目內唯一。

Frontmatter：`task_id`、`work_item`、`title`、`kind`（`IMPLEMENTATION|TEST|REVIEW|FIX`）、`status`（`TODO|READY|IN_PROGRESS|BLOCKED|REVIEW|DONE`）、`priority`、`role`（`engineer`）、`assignee`、`depends_on`、`related_components`（既有的系統地圖 slug）、`created`、`updated`、`blocker`、`claimed_by`、`claim_token`、`claimed_at`、`last_heartbeat`、`attempts`、`reviewed_by`、`review_result`（`pass|changes_requested|null`）。

正文區段：`## Description`、`## Acceptance Criteria`（任務層級的 `AC-n`）、`## Progress`（僅附加的檢查點／恢復日誌）、`## Result`（變更的檔案、指令與真實結果、測試、限制、偏差）、`## Review`（審查者、日期、決定、發現）。審查者必須是實作者以外的代理實例。

### 併發安全的認領協定（`_tools/claim_task.mjs`）

- **狀態：** `tasks/.claims/TASK-###.lock` JSON 持有 task、work item、agent、token、`claimed_at`、`heartbeat_at`、`expires_at`。鎖的存在加上 `IN_PROGRESS` 狀態即為單一有效認領。
- **認領：** 獨占式檔案建立（`wx`，即 `O_CREAT|O_EXCL`）使恰好一個併發程序成為贏家。認領僅接受 `DEVELOPMENT` 項目中狀態為 `READY` 或 `IN_PROGRESS` 的 `READY` 任務（或搭配 `--reclaim-expired` 的過期 `IN_PROGRESS` 租約），且所有相依性為 `DONE` 且無有效鎖。它會建立鎖、將任務設為 `IN_PROGRESS`、遞增 `attempts`、設定 claim 欄位與 token、附加一行 `CLAIM` Progress，若項目原為 `READY` 則將其移至 `IN_PROGRESS` 並加上 `START` 階段紀錄項目。
- **租約：** 預設 TTL 30 分鐘（`--ttl-minutes N`）。持有者以 `heartbeat` 續約（需要 agent + token）。過期鎖由 `work_index.mjs --check` 報告為警告，並出現在 `_index/ready-tasks.md` 的過期認領表中。
- **中斷後恢復：** 新的代理讀取任務的 `## Progress`、其相關的系統地圖卡片和 `git diff`，然後認領。過期租約僅能以 `claim --reclaim-expired` 接管；新的 agent/token 取代舊欄位且 `attempts` 遞增。舊 token 現已失效，因此舊持有者的 `heartbeat`/`release` 以退出碼 2 失敗（fencing）。新的 `CLAIM` Progress 行記錄先前的代理。
- **釋放：** 需要目前的 agent + token；移除鎖、清除 claim 欄位、附加 `RELEASE`，並接受 `--status REVIEW | READY | BLOCKED` 及可選的 `--note`。任務在鎖被移除前先寫入。當任務為 `REVIEW` 且具 `## Result` 證據時，下一個行動者是獨立審查者；`DONE` 任務必須有 `reviewed_by != assignee`、`review_result: pass`、Result 證據及 Review 註記。在 `DEVELOPMENT` 中釋放時，工具會從其任務重新推導工作項目狀態（有效任務 -> `IN_PROGRESS`；READY 任務 -> `READY`；全部阻礙 -> `BLOCKED`），並在變更時記錄 `STATUS` 行。
- **工具限制：** `claim_task.mjs` 從不提升 `TODO` 任務、從不寫入 `approval-log.md`、從不變更 `current_stage`，也從不結案項目。任何代理都不得手動編輯任務來認領它，鎖檔案也絕不手動編輯或刪除。

## 7. 狀態轉換規則

規範性文件：[_meta/state-machine.md](_meta/state-machine.md)（轉換 + 不變式）、[_meta/approval-and-change.md](_meta/approval-and-change.md)（關卡、變更控制）。

### 人類關卡

人類擁有者是唯一的核准者。只有當使用者清楚指名核准目標（任務 + 交付物／版本）時核准才有效。「Continue」、沉默或一般性的鼓勵不是核准。

| 關卡 | 時機 | 指名的交付物 | 紀錄 |
|---|---|---|---|
| `G1-ARCHITECTURE` | 階段 01 `REVIEW`，僅當 `ARCHITECTURE` 在 `route` 中 | `architecture.md` v1 | 具 `APPROVED` 的 `approval-log.md` 列 |
| `G2-PLAN` | 階段 02 `REVIEW` | `plan.md` v1 + 任務 | 同上 |
| `G3-CLOSURE` | 階段 04 `REVIEW`，於 QA `PASS` 之後 | `validation.md` v1 | 同上 |

人類決策列使用由驗證器解析的管線格式：

```
- YYYY-MM-DD | GATE-ID | <document> v<N> | APPROVED|REJECTED|REVISION_REQUESTED | exact user wording | recorded by <agent>
```

只有 `APPROVED` 計數；代理記錄確切措辭，絕不編造。`ROUTE-EXCEPTION` 與 `SCOPE-CHANGE` 列使用相同格式。若紀錄無法可靠寫入，代理必須說明，且不得聲稱核准已記錄。

### 工作項目流程摘要

`NEW -> TRIAGE -> READY -> IN_PROGRESS -> REVIEW -> (gate) -> next stage ... -> VALIDATING -> REVIEW -> (G3) -> COMPLETED`，其中 `BLOCKED` 可從任何非終止狀態發生，`CANCELLED` 依明確的人類指示（先將有效任務釋放為 `BLOCKED`，再凍結）。特定規則：

- `TRIAGE -> READY` 設定 `route` + `architecture_mode`，需要可測試的 AC，且對 `SKIPPED` 需有完整的跳過紀錄。
- 在核准的關卡之後，`REVIEW` 會前進到下一階段（`ARCHITECTURE -> PLANNING`、`PLANNING -> DEVELOPMENT`，並將無相依性的任務提升為 `READY`），或在驗證時，僅有 `G3-CLOSURE APPROVED` 才能到 `COMPLETED` / `DONE`。
- 關卡拒絕／`REVISION_REQUESTED` 會將項目退回該階段的 `IN_PROGRESS`；交付物在重新請求同一關卡前先修訂。
- `IN_PROGRESS -> VALIDATING` 需要所有任務 `DONE` 且存在 `development.md`；只有 Coordinator 執行該移動，且 QA 從不驗證有未完成任務的項目。
- QA `PASS`/`CONDITIONAL PASS`（條件已揭露）設定 `VALIDATION`/`REVIEW`；QA `FAIL` 記錄至少一個具重現步驟的 `DEF-###`，並將項目退回 `DEVELOPMENT`/`READY`，不重新開始架構。缺陷以 `FIX` 任務退回給工程師；QA 從不編輯產品程式碼。
- 在審查者將任務標記為 `DONE` 或 `changes_requested` 後，Coordinator 重新推導工作項目狀態並提升新解除阻礙的任務；驗證器拒絕沒有有效任務的 `IN_PROGRESS` 項目、沒有可挑選任務的 `READY` 項目，以及所有任務皆 DONE 卻仍在 `DEVELOPMENT` 的項目。

### 任務轉換

`TODO -> READY`（在 G2／相依性完成後提升）、`READY -> IN_PROGRESS`（僅經由 `claim_task.mjs claim`）、`IN_PROGRESS -> REVIEW | BLOCKED | READY`（經由 `claim_task.mjs release`）、`REVIEW -> DONE`（獨立審查者，通過）或 `REVIEW -> READY`（`changes_requested`，清除 assignee）、`BLOCKED -> READY|TODO` 於解決後。`DONE` 任務絕不重寫；以新的 `FIX` 任務重新開啟。

### 變更控制

核准後，文件不會被覆寫。若新事實使已核准的需求、架構、介面、資料 schema、安全邊界、測試策略或路由失效，受影響的工作停止，`stage-log.md` 取得 `CHANGE` 提案，`approval-log.md` 記錄 `SCOPE-CHANGE ... PENDING`，並視需要阻礙項目。在明確核准後建立新版本（例如 `architecture-v2.md`），而核准的版本保持完整，且受影響的工作與下游關卡會重新運行。

## 8. 代理協定

規範性文件：[agents/CONTEXT.md](agents/CONTEXT.md) 及每個角色的單一契約。

| 角色 | 契約 | 何時開始 | 產出 |
|---|---|---|---|
| Intake | [agents/intake.md](agents/intake.md) | 新的請求／錯誤到達 | 新的 `ORCA-###` 紀錄、triage、路由、`requirement.md` |
| Architect | [agents/architect.md](agents/architect.md) | 項目在 `ARCHITECTURE` 為 `READY` | `architecture.md`、`REVIEW`、G1 待決 |
| Planner | [agents/planner.md](agents/planner.md) | G1 通過或架構跳過；項目在 `PLANNING` 為 `READY` | `plan.md` + `TASK-###.md`、`REVIEW`、G2 待決 |
| Engineer | [agents/engineer.md](agents/engineer.md) | 任務為 `READY` 或在 `REVIEW` | 實作、任務證據、獨立審查、結案時的 `development.md` |
| QA | [agents/qa.md](agents/qa.md) | 項目 `VALIDATING` | `validation.md`、PASS 或附缺陷的 FAIL |
| Coordinator | [agents/coordinator.md](agents/coordinator.md) | 任何時候狀態過時或關卡通過 | 一致的狀態欄位、提升、重建產生的索引；從不撰寫交付物 |

**冷啟動／從磁碟恢復（無先前聊天）：**

1. 讀取 [AGENTS.md](AGENTS.md)、[CONTEXT.md](CONTEXT.md)，然後 [agents/CONTEXT.md](agents/CONTEXT.md) 及角色契約。
2. 查詢磁碟狀態：`_index/work-items.md` 取得所有項目，`_index/ready-tasks.md` 取得可挑選的任務，然後項目的 `CONTEXT.md`、`stage-log.md`、`approval-log.md`。
3. 只做契約與狀態機允許的事；若磁碟狀態與聊天矛盾，磁碟優先並報告矛盾。
4. 任何狀態變更後執行 `node _tools/work_index.mjs`；claim 欄位僅由 `claim_task.mjs` 觸碰。
5. 若受阻礙，記錄阻礙（什麼、影響、負責人、所需決定）並停止；絕不臆測或擴張範圍。

**邊界：**

- 沒有代理會核准人類關卡、取消工作項目或變更已核准範圍。
- 只有 Engineer 編輯產品程式碼，且僅在已核准的任務範圍內。
- 審查者不是獨立的代理類型：由實作者以外的 Engineer 實例執行任務審查；單一代理從不認領並核准自己的任務，且 QA 不是實作者。
- 代理 ID 為 `<role>-<short-instance-id>`（例如 `engineer-a123`、`intake-01`），每個執行實例全新；claim token 從不重複使用或共用。
- 每個代理僅載入其契約與指名的輸入（目標約 8k tokens）；其他工作項目永遠禁止。

## 9. 系統地圖規格

規範性文件：[system-map/CONTEXT.md](system-map/CONTEXT.md) 與 [system-map/SYSTEM.md](system-map/SYSTEM.md)。

- **真實來源：** 真實的 `index.html`。卡片引用確切行號（`index.html:NN` / `index.html:NN-MM`）；若程式碼與卡片不一致，程式碼優先且卡片會被更正。
- **已驗證基準：** 提交 `29049e7`，2026-12-19，838 行內容。地圖檢查：12 個地圖檔案中共 188 個 `index.html` 引用、102 個不同範圍、最大引用行 835。
- **結構：** 地圖進入點（`SYSTEM.md`）、`COMPONENTS/` 下的元件卡片（六個：`timer-engine`、`todo-list`、`persistence`、`audio-cue`、`toast`、`ui-shell`）、`processes/` 下的流程卡片（三個：`focus-session`、`task-lifecycle`、`state-persistence`）、`INTERFACES.md`（儲存 schema／鍵、DOM 契約、瀏覽器介面、事件／動作）、`DEPENDENCIES.md`（內部邊 + 外部介面），以及 `CHANGE-IMPACT.md`（變更情境 -> 卡片、檢查、地圖更新）。
- **謹慎區分：** 元件是單一 IIFE 內的邏輯職責，不是強制的模組；宇宙為 `live`、`leftover`（未發現）、`ghost`（無人聲稱）；名稱衝突記錄一次（例如任務紀錄 vs 待辦項目、「Orca」vs `index.html`）。
- **誠實規則：** 卡片 frontmatter `status: verified` 需要驗證日期、提交與引用；不確定的內容標記為 `UNKNOWN` 或 `NEEDS_ANALYSIS`。若 `CHANGE-IMPACT.md` 沒有相符情境或歸屬不清，階段代理停止並記錄 `NEEDS_ANALYSIS` 而非臆測。當卡片的引用可能過期時，卡片轉為 `needs-recheck`。
- **程式碼變更後的更新協定：** 編輯前檢查 `CHANGE-IMPACT.md`，之後重新驗證每個受影響的引用／行為／介面，更新受影響的卡片與 `INTERFACES.md`/`DEPENDENCIES.md`，僅為真正的新區域從 `_templates/` 新增卡片，用 `node _tools/index.mjs system-map/COMPONENTS system-map/processes` 重建元件／流程索引，並執行 `node _tools/links.mjs`。
- **未涵蓋：** 既有的根工作流程檔案不是產品執行期元件；它們僅作為外部脈絡提及。

## 10. 工具與驗證

ICM skill 的預設輔助工具是 Python；此環境有 Node.js `v26.14.0` 且無 Python，因此輔助工具移植為 `_tools/` 中無相依性的 Node ESM 腳本，僅使用標準函式庫。所有指令皆從 `icm/` 根目錄執行。

| 工具 | 角色 |
|---|---|
| `_tools/lib.mjs` | 共用的 frontmatter 解析／寫入與紀錄輔助 |
| `_tools/work_index.mjs [--check]` | 驗證工作項目、任務、路由、關卡、相依性、認領、執行狀態；重建 `_index/work-items.md` 與 `_index/ready-tasks.md` |
| `_tools/claim_task.mjs` | 用於原子任務租約的 `claim`、`heartbeat`、`release`、`status` |
| `_tools/index.mjs <folder> ...` | 從 frontmatter 產生各資料夾的 `_index.md` |
| `_tools/links.mjs` | 檢查每個本機 Markdown 連結與每個契約輸入路徑 |

驗證器強制的不變式（`work_index.mjs --check`）：ID／enum／schema 檢查與檔名相符；狀態對階段允許；路由形狀與 `architecture_mode` 一致（路由前為 `null`）；在需要處存在 G1/G2/G3 關卡；跳過時有完整的 `SKIP ARCHITECTURE` 紀錄且在不允許處無跳過／LITE；任務相依性存在、無循環且為 `DONE` 前提；`IN_PROGRESS` 有 claim 欄位 + 相符的鎖且其他地方無鎖；`REVIEW`/`DONE` 有任務證據與獨立審查；DEVELOPMENT 階段狀態一致；存在 `related_components` slug；對於有效／完成狀態的工作項目相依性為 `COMPLETED`；產生的索引與全新建置相符。過期租約產生警告與過期認領清單，而非硬性錯誤，使崩潰的代理不會永遠阻礙工作區。

產生的檔案（`_index/work-items.md`、`_index/ready-tasks.md`、`work-items/_index.md`、`system-map/COMPONENTS/_index.md`、`system-map/processes/_index.md`）由工具重建且絕不手動編輯。

## 11. 驗證摘要

完整證據：[verification/walk-test-results.md](verification/walk-test-results.md)。測試在可拋棄式沙盒（`R:/Temp/opencode/orca-icm-walktest-20261219`）中，使用 `icm/` 的副本加上真實 `index.html` 的副本執行；倉庫檔案保持不動，且未執行任何部署或破壞性動作。

- **結果：** 136 項斷言通過，0 項失敗，涵蓋所有要求的走測：
  1. 新 `FEATURE`（`ORCA-001`）- 完整路由含 G1、G2、G3、兩個相依任務、各任務的認領／審查、`development.md`、QA 通過、`COMPLETED / DONE`。
  2. 簡單 `BUG`（`ORCA-002`）- `ROUTE-BUG-SIMPLE`、強制跳過紀錄、`architecture.md` 不存在、無 G1、仍強制 G2/G3、`COMPLETED / DONE`。
  3. `IMPROVEMENT` `LITE` + 中斷代理恢復（`ORCA-003`）- 仍需要 G1/G2；有效時過期租約被拒絕；以 `--reclaim-expired` 接管（`attempts: 2`）；舊持有者的 heartbeat/release 被隔離（退出碼 2）；新代理恢復並完成項目。
  4. 併發任務認領（`ORCA-004..008`）- 5 個任務中 12 個認領程序；每個任務恰好一個贏家，7 個落敗程序以退出碼 2 被拒絕且無寫入，無重複認領或過期認領；有效鎖的拒絕另行測試。
  5. 對真實 `index.html` 的系統地圖影響情境 - 引用全在範圍內；「縮短專注時長」開啟 `timer-engine`、`focus-session`、`ui-shell` 提示與指名檢查；「新增已儲存項目欄位」開啟 persistence/persistence 流程/todo-list/timer-engine/`INTERFACES.md` 並說明相容性；「雲端同步後端」無相符情境並被路由至 `NEEDS_ANALYSIS`。
- **負向防護被拒絕：** 在 PLANNING 中無 G1 的 FEATURE／缺少 `architecture.md`；跳過架構的 FEATURE；使用 LITE 的 FEATURE；由實作者審查的 `DONE` 任務；對有效鎖的認領。
- **走測發現的工作區修正：** 範本拆分（Intake 紀錄檔案 vs 交付物起始檔）；記錄審查後工作項目狀態推導；針對相依性、路由前取消、跳過紀錄欄位與路由前 `architecture_mode` 的驗證器強化；釋放順序；契約輸入路徑修正。

## 12. 記錄的關鍵決策

1. **工作區根目錄 `icm/`**，自給自足；此階段既有根工作流程檔案與產品程式碼保持不動。
2. **僅四種形式**，Umbrella/Context Map 延後；路由由 `AGENTS.md` + 產生的索引處理，因為只有一個產品與一個流程。
3. **Node ESM 工具移植** 取代 Python，符合可用的執行環境。
4. **紀錄與交付物範本拆分**，使被跳過的階段無法以空白檔案出現，並使早期連結檢查在 Intake 紀錄上通過。
5. **僅附加的 `approval-log.md` 與 `stage-log.md`**，具可解析的管線列與逐字的人類措辭；關卡從磁碟驗證。
6. **檔案系統租約認領工具** 取代建議式的「我來接手」編輯：一個獨占鎖檔案、TTL、fencing token、明確的過期接管與釋放驗證。
7. **跳過有效性是資料，不是散文：** 規則 ID、原因、風險、下游確認、決定者與人類核准參照為驗證器檢查的必要欄位。
8. **條件式路由條件嚴格且故障安全：** 任何未滿足條件、模糊或疑慮皆預設為完整路由。
9. **審查獨立但不是獨立的代理類型：** 由實作者以外的 Engineer 實例審查；QA 是分開的且不能編輯程式碼。
10. **系統地圖在提交上以行引用驗證**，包括「未觸及」邊界與對未知區域明確的 `NEEDS_ANALYSIS`。
11. **產生的索引是可拋棄的檢視**，在每次狀態變更後由工具重建；磁碟紀錄仍是唯一真實來源。
12. **倉庫中無佔位工作項目**；驗證僅使用可拋棄的沙盒項目。

## 13. 未定問題與未解決風險

狀態圖例：**Open** = 需要擁有者決定後才能依賴；**Residual** = 已接受並具所述緩解措施的已知限制。

| # | 問題／風險 | 狀態 | 目前處理／所需決定 |
|---|---|---|---|
| Q1 | 根工作流程（`AGENTS.md`、`.opencode/`、`docs/tasks/`）與 `icm/` 共存；根 `AGENTS.md` 目前描述不同的五代理工作流程。 | **Open** | `icm/` 自給自足且未動；擁有者必須決定根 `AGENTS.md` 應指向 `icm/`、取代舊工作流程，或保持分離。 |
| Q2 | `index.html` 沒有自動化瀏覽器／UI 測試工具。 | **Open** | 驗證是透過 `manual-test-checklist.md` 的手動瀏覽器證據；擁有者日後可新增瀏覽器測試工具，那也會成為新的系統地圖相依性。 |
| Q3 | 邏輯元件不是強制的程式碼模組；單一 IIFE 可能跨越邊界。 | **Residual** | 卡片引用確切行號與「未觸及」邊界；影響檢查依賴行引用，而非 import。 |
| Q4 | 檔案系統租約不是交易式資料庫。鎖 JSON 與任務／工作項目檔案為循序寫入；寫入之間崩潰，或心跳與過期接管競爭，可能需要手動修復。 | **Residual** | 鎖建立是獨占的（`wx`）；釋放時在移除鎖之前先更新任務；舊 token 被隔離；`work_index --check` 揭露不一致。同時發生的心跳／接管交錯未進行壓力測試。 |
| Q5 | 併發 Intake 可能配置相同的下一個 `ORCA-###`（無原子 ID 配置器）。 | **Residual** | 慣例說 Intake 指派下一個未使用的 ID；實務上 intake 透過人類擁有者序列化。平行 intake 需要 ID 鎖工具。 |
| Q6 | 驗證器檢查結構、存在性與關卡紀錄，而非書面證據的品質／真實性或佔位標題是否已填寫。 | **Residual** | 獨立審查者、QA 與人類關卡審查內容；走測明確將測試資料證據標記為合成。 |
| Q7 | `approval-log.md` 是純文字：無簽章或驗證身分，且時間戳來自記錄代理的時鐘。 | **Residual** | 需要確切措辭；人類可檢視日誌。更嚴格的稽核機制需要外部身分／簽章系統。 |
| Q8 | 第 1 階段排除 Umbrella 與 Context Map。 | **Open (scope)** | 若工作區擴展至多個產品／流程或多個脈絡則重新檢視；今日單一產品／流程不足以合理化它們。 |
| Q9 | 靜態提示文字 `index.html:347` 重複 25/5 分鐘常數；變更時長需同時編輯兩者。 | **Open (product)** | 地圖與檢查清單標記此耦合；是否在執行期衍生提示是未來工作項目的產品決定。 |
| Q10 | 租約過期是透過在沙盒中重寫 `expires_at` 驗證，而非等待 30 真實分鐘；EEXIST 分支未以確定性方式強制（落敗者先看到任務狀態變更）。 | **Residual / test limitation** | 有效鎖拒絕以植入的鎖測試；過期比較是直接的 `expires_at <= now` 檢查。實際時鐘測試或時鐘注入開關可補上缺口。 |
| Q11 | 多個 `VALIDATING` 項目的平行 QA 與多工程師協作任務（每個任務超過一位有效工程師）未建模。 | **Open (scope)** | 一個任務 = 一次一個有效認領；多位工程師透過認領不同任務合作。若團隊平行度需要更多則重新檢視。 |

## 14. 需求可追溯性

| 需求 | 滿足處 |
|---|---|
| 尊重既有倉庫，不編輯 `index.html` 或根工作流程 | 所有產物位於 `icm/` 下；基準 `29049e7`；`git status` 僅顯示新的 `icm/` 加上既有的未追蹤檔案 |
| 僅四種 ICM 形式 | 第 2 節；`pipeline/`、`system-map/`、`work-items/`、`knowledge/` |
| 僅四個階段，無生命週期額外項 | 第 4 節；`pipeline/CONTEXT.md` |
| 條件式路由、強制跳過紀錄、無跳過的關卡 | 第 4 節；`pipeline/CONTEXT.md`；`_meta/state-machine.md` 跳過紀錄；驗證器檢查 |
| 確切的工作項目／任務 enum 與角色 | 第 5-6 節；`_meta/work-item-schema.md`；`_meta/task-schema.md` |
| 併發安全、可恢復的認領 | 第 6 節；`_tools/claim_task.mjs`；情境 3-4 結果 |
| 代理從磁碟恢復；系統地圖忠實於原始碼 | 第 8-9 節；`agents/CONTEXT.md`；`system-map/` 具引用與 `NEEDS_ANALYSIS` 規則 |
| 設計、結構、規格與未解決問題已交付 | 本檔案加上連結的規範性文件；第 12-13 節 |

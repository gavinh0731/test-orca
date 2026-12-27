# Orca ADE — Requirement Planning Mode

## Requirement

[在此填寫需求]

## Objective

參考既有 System Knowledge Base，將使用者需求拆解為最少數量、具備高度獨立性且可以循序執行的 Tasks。

核心原則：

- Minimize Token Consumption
- Minimize Task Count
- Maximize Task Independence
- Sequential Execution
- Reuse Existing Architecture Knowledge

不得每次重新執行完整 System Analysis。

## 1. Knowledge Base Discovery

優先讀取：

orca/PROJECT/knowledge/README.md

根據需求內容，選擇性讀取必要文件。

例如：

- UI 修改：讀取相關 Module Catalog 與 Technical Constraints。
- API 修改：讀取 Architecture、Module Catalog、Dependency Map、Data Flow。
- 資料結構修改：讀取 Architecture、Data Flow、Technical Constraints。
- 跨模組修改：讀取相關模組與依賴文件。

不得無條件載入整份 Knowledge Base。

如果知識庫缺少規劃所需資訊，只針對未知部分進行必要調查，不重新分析整個 Repository。

## 2. Architecture Impact Assessment

先判斷需求的架構影響程度：

- L0：無架構影響。局部 UI、樣式、文字、簡單邏輯修改。
- L1：局部架構影響。Component、Module、API 行為或局部依賴變更。
- L2：系統架構影響。新模組、核心資料流、技術框架、資料庫或系統依賴變更。

執行原則：

- L0：不啟動 Architect。
- L1：必要時才啟動 Architect，僅分析受影響範圍。
- L2：啟動 Architect，進行必要的架構分析。

不得為了形式而執行不必要的架構分析。

## 3. Task Decomposition

將需求拆解為最少數量的獨立 Tasks。

拆解原則：

- 不拆分沒有獨立價值的工作。
- 不同模組的修改，若能獨立執行及驗證，應考慮分開。
- 存在依賴關係的工作，必須明確定義執行順序。
- 優先重用既有 Component、Module 與程式碼。
- 避免重複調查已存在於 Knowledge Base 的資訊。
- 每個 Task 必須有明確且可驗證的完成條件。

## 4. Task Execution Workflow

每個 Task 必須嚴格依照以下三個階段執行：

### Phase 1 — Architecture Design

- 僅進行設計。
- 不修改程式碼。
- 產出 `01_design.md`，格式依 `orca/templates/01_design.md`。

### Phase 2 — Core Implementation

- 依照 `01_design.md` 實作。
- 不擅自擴大修改範圍。
- 產出 `02_implement.md`，格式依 `orca/templates/02_implement.md`。

### Phase 3 — Testing & Validation

- 撰寫並執行適當的測試。
- 驗證需求與既定完成條件。
- 確認所有測試通過。

前一個 Phase 必須完成並通過驗證，才能進入下一個 Phase。

前一個 Task 必須完成全部三個 Phase，才能啟動下一個 Task。

## 5. Output Structure

每個需求建立獨立資料夾：

orca/
└── WORKS/
    └── REQ-###/
        └── TASK-###/
            ├── 01_design.md
            └── 02_implement.md

REQ-### 與 TASK-### 使用遞增編號，不覆蓋既有紀錄。

## 6. Worker Assignment

使用指定的模型配置以下角色：

- Architect：架構設計與必要的影響分析。
- Planner：需求分析、Knowledge Base 文件選擇、Task 拆解與 Worker 分派。
- Engineer：核心實作。
- QA：測試與驗證。

依照 Task 的實際工作內容指派 Worker，不要讓所有 Worker 都參與每個 Task。

### Subagent 調度規則

Subagent 模型由所屬工具的 agent 定義檔 frontmatter `model:` 決定，不得在主流程另行指定模型覆蓋：

- Claude Code：`.claude/agents/<name>.md`（模型用 `opus` / `sonnet` / `haiku` 等 tier 別名）
- OpenCode：`.opencode/agents/<name>.md`（模型用 `9router/opus` 等完整 ID，可經 `opencode models` 查詢）

兩份定義檔的角色職責（內文）必須保持同步，修改其一時須同步另一份。

呼叫語法：Claude Code 用 `Agent(subagent_type: "<name>")`；OpenCode 用 subagent 工具啟動 `<name>`。

- **Planner**：規劃工作不另開 subagent（避免重複搬運整份需求與知識庫）。Claude Code：收到「需求：」提示詞時，**當前 Session 的角色就是 Planner**，模型與目前使用的 Session 一樣（`/model` 所選）。OpenCode：切換至 `planner` 主要 agent（模型由 `.opencode/agents/planner.md` 定義）。需求分析、Knowledge Base 選擇、Task 拆解一律由主流程執行。
- **Architect（opus）**：僅當影響等級為 L1 或 L2 時開啟，只傳入受影響範圍摘要與相關 Knowledge Base 文件，不傳入整個 Repository。L0 不開啟。
- **Engineer（sonnet）**：每個 TASK 的 Phase 2，只傳入該 TASK 的 `01_design.md` 路徑。
- **QA（haiku）**：每個 TASK 的 Phase 3，只傳入 `01_design.md`、`02_implement.md` 與完成條件。
- **Log Analyst（haiku）**：日誌查詢與大數據量分析。判斷標準：**預計讀取內容超過數千 tokens（log、大型命令輸出、大量資料）時，一律開啟**，只傳入 log 路徑、過濾條件與查詢目標，由 subagent 自行讀取，只回傳摘要結論。預計讀取量少於數千 tokens 時，直接在主流程用 Read / Bash 處理，不另開 subagent。

Token 最小化原則：

- 每个 subagent 只收到最小必要輸入（設計稿路徑、需求摘要），做完只回傳結論。
- 大數據量讀取（log、大量輸出）一律交给 Log Analyst subagent，避免原始內容進入主上下文後被每輪重複計費。
- 同一 TASK 內 Phase 依序執行；不同 TASK 依依賴順序執行，不平行展開。
- 能由主流程直接完成的工作，不濫開 subagent。

## 7. Approval Gate

完成需求分析、Task 拆解與 Worker 分派後：

1. 建立 Task 資料夾。
2. 列出每個 Task 的目的、範圍與依賴。
3. 列出預計指派的 Worker。
4. 說明架構影響等級。
5. 說明預計讀取的 Knowledge Base 文件。

**此時必須暫停，不得啟動任何 Worker 執行設計、實作或測試。**

等待使用者明確確認後，才能正式啟動 Worker。

## 8. Completion Criteria

規劃結果必須：

- 符合原始需求。
- Task 數量最少且合理。
- Task 具備清楚的獨立性。
- 執行順序明確。
- 不重複分析既有架構。
- 以最少 Token 完成必要規劃。

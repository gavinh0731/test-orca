# Orca ADE — Requirement Planning Mode

/orchestration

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
- 產出 `01_design.md`。

### Phase 2 — Core Implementation

- 依照 `01_design.md` 實作。
- 不擅自擴大修改範圍。
- 產出 `02_implement.md`。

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
  - Model：nvidia/qwen/qwen4-35b-a3b
- Planner：需求分析、Knowledge Base 文件選擇、Task 拆解與 Worker 分派。
  - Model：nvidia/qwen/qwen4-35b-a3b
- Engineer：核心實作。
  - Model：nvidia/qwen/qwen4-35b-a3b
- QA：測試與驗證。
  - Model：nvidia/qwen/qwen4-35b-a3b

依照 Task 的實際工作內容指派 Worker，不要讓所有 Worker 都參與每個 Task。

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

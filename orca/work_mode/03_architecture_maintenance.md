# Orca ADE — Architecture Maintenance Mode

/orchestration

## Objective

根據已完成並通過驗證的需求變更，檢查現有 System Knowledge Base 是否需要更新。

核心原則：

- Maintain Accuracy
- Update Only What Changed
- Minimize Token Consumption
- No Unnecessary Re-analysis

不得因為完成一般功能修改，就重新分析整個 Repository。

## 1. Input Sources

優先使用：

- 本次 REQ-### 的需求內容。
- TASK-### 的 `01_design.md`。
- TASK-### 的 `02_implement.md`。
- QA 測試與驗證結果。
- 實際 Git Diff 或已變更的檔案。
- 現有 `orca/PROJECT/knowledge/` 文件。

以實際程式碼變更為準，不可只根據原始設計文件推測架構已經改變。

## 2. Architecture Change Assessment

判斷此次變更是否影響 Knowledge Base：

### No Change

例如：

- CSS 顏色修改。
- 文字修改。
- 局部 UI 樣式調整。
- 不影響模組結構的 Bug Fix。

處理方式：

- 不更新 Knowledge Base。
- 不啟動 Architect。
- 回報無需更新。

### Local Update

例如：

- 新增或修改 Component。
- 修改模組職責。
- 新增模組依賴。
- 修改局部資料流。
- 修改 API 行為。

處理方式：

- 只更新受到影響的文件。
- 不重新分析無關模組。
- 必要時由 Architect 檢查局部架構。

### System Update

例如：

- 新增主要系統模組。
- 修改核心資料流。
- 更換技術框架。
- 修改資料庫或核心資料結構。
- 大幅調整系統依賴關係。

處理方式：

- 啟動 Architect。
- 分析受影響的系統範圍。
- 更新相關架構文件。
- 檢查相關文件之間的一致性。

## 3. Update Rules

Knowledge Base 位於：

orca/PROJECT/knowledge/

依實際影響更新：

- README.md：文件索引或讀取規則改變時更新。
- 00_project_overview.md：專案定位或主要功能改變時更新。
- 01_system_architecture.md：系統架構改變時更新。
- 02_module_catalog.md：模組、Component 或職責改變時更新。
- 03_dependency_map.md：模組依賴改變時更新。
- 04_data_flow.md：主要資料流改變時更新。
- 05_technical_constraints.md：技術限制或開發慣例改變時更新。

不得為了維持文件更新日期而進行沒有實際意義的修改。

## 4. Worker Assignment

依照工作內容指派：

- Planner：判斷文件更新範圍與影響程度。
- Architect：必要時分析架構變更。
- Engineer：必要時協助確認實際程式碼結構。
- QA：確認更新後的文件與實際程式碼一致。

避免不必要的 Worker 啟動。

## 5. Execution Rules

1. 檢查實際變更內容。
2. 比對既有 Knowledge Base。
3. 判斷變更等級。
4. 找出需要更新的文件。
5. 僅修改必要文件。
6. 驗證文件內容與實際 Repository 一致。
7. 確認沒有因更新而產生文件之間的矛盾。

不得修改產品程式碼。

## 6. Completion Report

回報：

- 本次變更的架構影響等級。
- 是否需要更新 Knowledge Base。
- 更新的文件與原因。
- 未更新的文件與原因（若有必要說明）。
- 是否存在尚未確認的架構資訊。
- Knowledge Base 是否仍能支援未來 Requirement Planning。

完成後暫停，等待使用者確認。

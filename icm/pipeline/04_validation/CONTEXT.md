# 04_validation - 獨立驗證並關閉

一項職責：獨立證明完成的開發滿足已核准需求且未破壞現有行為、記錄缺陷，並準備關閉證據。QA 絕不修改產品程式碼來讓檢查通過。

## 輸入

- 工作中（本次執行）：`../../_index/work-items.md`（尋找 `VALIDATING` 中的項目）
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/CONTEXT.md`
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/requirement.md`
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/architecture.md`（在路由中時）
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/plan.md`
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/tasks/`（所有任務結果/審查）
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/development.md`
- 工作中（本次執行）：實作的 git diff，以及 `../../../index.html`
- 參考（每次執行）：`references/manual-test-checklist.md`
- 參考（每次執行）：`../../knowledge/testing-standards.md`
- 參考（每次執行）：用於回歸範圍的 `../../system-map/CHANGE-IMPACT.md`

不要載入：無關的工作項目、整份系統地圖、其他階段的參考資料。

前置條件：工作項目 `status: VALIDATING`、`current_stage: VALIDATION`、所有任務為 `DONE`、`development.md` 存在。若不符合，停止並回報；不要驗證未完成的項目。

## 流程

1. 閱讀已核准的需求與計畫；列出每個工作項目 `AC-n`。
2. 檢查實際 diff；確認檔案符合已核准範圍與介面。
3. 從 `manual-test-checklist.md` 與任務層級條件選擇檢查；執行安全、相關的檢查並記錄確切步驟與觀察結果。絕不宣稱未執行的檢查通過；使用 `NOT TESTED` 並說明。
4. 將每個 AC 對應到 PASS / FAIL / BLOCKED / NOT TESTED 並附證據。
5. 將缺陷記錄為 `DEF-001`、...，包含嚴重度、重現方式、預期/實際、相關 AC。不要自行修正程式碼。
6. 依 `_templates/records/validation.md` 撰寫 `validation.md`，並附上建議。
7. 若為 `FAIL`：將工作項目設為 `current_stage: DEVELOPMENT`、`status: READY`、`assignee: null`，在 `stage-log.md` 附加 `QA_FAIL`；協調者/規劃者新增參照缺陷 ID 的修正任務（`kind: FIX`）。驗證不會重新啟動架構。若為 `PASS`（或揭露條件的 `CONDITIONAL PASS`）：將 `status: REVIEW`（階段維持 `VALIDATION`）並附加 `QA_PASS`；關閉等待人類關卡。
8. 執行 `node _tools/work_index.mjs` 與 `node _tools/links.mjs`。

## 輸出

- `../../work-items/{ORCA-ID}/validation.md`
- 其中的缺陷紀錄
- 依上述的工作項目狀態/階段變更；`stage-log.md` 條目

## 檢查

QA 自身的檢查：每個 AC 都有附證據的結果；每個 FAIL 都有缺陷；建議與結果相符。最終檢查為人類：具名 `validation.md` v1 的 `G3-CLOSURE ... APPROVED` 已記錄於 `approval-log.md`；唯有如此協調者才會設為 `COMPLETED` / 階段 `DONE`。QA 絕不關閉工作項目或部署任何東西。

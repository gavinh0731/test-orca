# 02_planning - 拆解為可執行任務

一項職責：將已核准的需求與架構（或已記錄的跳過）轉化為一組有順序、小型、可認領的任務，具有清楚的依賴關係與驗收條件。本階段不撰寫任何產品程式碼。

## 輸入

- 工作中（本次執行）：`../../work-items/{ORCA-ID}/CONTEXT.md`
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/requirement.md`
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/architecture.md`（僅在 `architecture_mode: SKIPPED` 時不存在）
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/stage-log.md`
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/approval-log.md`
- 參考（每次執行）：`../../system-map/CHANGE-IMPACT.md`
- 參考（每次執行）：相關元件的 `../../system-map/COMPONENTS/` 卡片
- 參考（每次執行）：`../../knowledge/testing-standards.md`
- 參考（每次執行）：`../../_meta/task-schema.md`
- 參考（每次執行）：`references/planning-checklist.md`

不要載入：無關的工作項目、整份系統地圖、其他階段的參考資料。

開始前，先驗證規劃前的關卡：若 `route` 中包含 `ARCHITECTURE`，必須存在有效的 `G1-ARCHITECTURE ... APPROVED` 列；若架構為 `SKIPPED`，`stage-log.md` 中必須存在有效的 `SKIP ARCHITECTURE` 紀錄。若沒有，停止並回報。

## 流程

1. 確認狀態 `READY` / `current_stage: PLANNING`；設為 `IN_PROGRESS`；在 `stage-log.md` 附加 `START`。
2. 將每個工作項目 `AC-n` 對應到一個或多個任務層級條件；不得有 AC 沒有負責的任務。
3. 依 `_templates/records/plan.md` 建立 `plan.md`，並依 `_templates/task.md` 為每個任務建立一個 `tasks/TASK-###.md`。任務預設為 `TODO`；所有任務欄位都必須填寫（schema 位於 `../../_meta/task-schema.md`）。
4. 選擇能分離關注點且可獨立審查的最少任務數量。在 `depends_on` 記錄依賴關係；不得有循環。
5. 指派執行 `role: engineer`、優先順序、`related_components`（僅限既有 slug）與測試策略。
6. 將工作項目狀態設為 `REVIEW`、`updated`；在 `stage-log.md` 附加 `DELIVERABLE`。
7. 執行 `node _tools/work_index.mjs` 與 `node _tools/links.mjs`；在關卡 `G2-PLAN` 停止。

## 輸出

- `../../work-items/{ORCA-ID}/plan.md`
- `../../work-items/{ORCA-ID}/tasks/TASK-###.md`（核准前皆為 `TODO`）
- 更新後的工作項目 frontmatter/狀態與 `stage-log.md`

## 檢查

擁有者在 `G2-PLAN` 核准具名的 `plan.md` 版本及其任務清單；確切文字寫入 `approval-log.md`。代理也會檢查規劃檢查清單：每個 AC 都已涵蓋、依賴無循環、元件存在、任務條件可測試。

核准後，協調者將工作項目推進至 `DEVELOPMENT`，將沒有未滿足依賴的任務設為 `READY`，其餘維持 `TODO`，並重建索引。任何任務被認領前，必須先核准計畫。

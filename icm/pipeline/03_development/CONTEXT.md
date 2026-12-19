# 03_development - 實作、整合、審查

一項職責：工程師認領已核准的任務，在已核准計畫內變更產品程式碼，並讓每個任務接受獨立審查；當所有任務為 DONE 且證據完整時，階段結束。絕不透過手動編輯檔案來認領任務。

## 輸入

- 工作中（本次執行）：`../../_index/ready-tasks.md`（挑選任務）
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/tasks/TASK-###.md`（已認領的任務）
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/CONTEXT.md`、`requirement.md`、`plan.md`
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/architecture.md`（若在路由中）
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/approval-log.md`（驗證 G2）
- 參考（每次執行）：該任務的 `related_components` 卡片，位於 `../../system-map/COMPONENTS/` 下
- 參考（每次執行）：`../../system-map/CHANGE-IMPACT.md`、`../../system-map/INTERFACES.md`
- 參考（每次執行）：`../../knowledge/coding-standards.md`、`../../knowledge/development-guidelines.md`
- 參考（每次執行）：`../../knowledge/testing-standards.md`
- 工作中（本次執行）：產品原始碼位於 `../../../index.html`（相對於 repo 根目錄為 `index.html`）

不要載入：無關的工作項目、你未認領的任務、整份系統地圖，或你不被允許編輯的已核准文件。

## 流程

1. 閱讀 `_index/ready-tasks.md`；選擇符合你角色的 `READY` 任務。若沒有，停止：回報無可執行工作。
2. 驗證前置條件：工作項目位於 `DEVELOPMENT`、G2 核准存在、依賴皆為 DONE。
3. 原子性認領：
   `node _tools/claim_task.mjs claim ORCA-XXX TASK-YYY --agent <agent-id>`
   若指令失敗，不要進行該任務；挑選其他任務或交接。
4. 閱讀任務、其工作項目紀錄、相關系統地圖卡片與知識檔案。若為續作，先閱讀 `## Progress`、`git diff` 與發布說明。
5. 僅實作任務範圍，遵循已核准設計與編碼標準。若已核准的輸入有誤或缺少，停止並使用變更程序；絕不悄悄擴大範圍或變更介面。
6. 工作期間，在 `## Progress` 附加簡明檢查點，並在 TTL 到期前以 `claim_task.mjs heartbeat` 續訂租約。中斷時，另一位代理必須能從檔案續作。
7. 誠實執行相關檢查。在 `## Result` 填入變更的檔案、指令與實際輸出、測試、限制與偏差。
8. 提交審查：
   `node _tools/claim_task.mjs release ORCA-XXX TASK-YYY --agent <id> --token <token> --status REVIEW`
   若受阻：以 `--status BLOCKED --note "<blocker; owner; next action>"` 釋放。
9. 審查路徑（由非實作者的代理執行）：檢查 diff、任務 Result、已核准計畫與標準。寫入 `reviewed_by`、`review_result` 與 `## Review`。通過時設為 `DONE`；`changes_requested` 時將狀態設為 `READY`、`assignee: null`，將發現保留在 `## Progress`，並通知協調者。
10. 當所有任務為 `DONE`，依 `_templates/records/development.md` 撰寫 `development.md`（摘要、檔案、任務索引、檢查、審查結果、偏差）。接著協調者將工作項目推進至 `VALIDATION` / `VALIDATING` 並重建索引。

## 輸出

- 產品程式碼變更（僅限已核准範圍）
- 各任務的 `## Progress`、`## Result`、`## Review` 及 `tasks/TASK-###.md` 中的狀態
- 階段結束時的 `development.md`
- 更新後的工作項目狀態/階段與 `stage-log.md` 條目
- 已移除認領鎖，除非任務正處於 `IN_PROGRESS`

## 檢查

退出檢查（無新增人類關卡）：每個任務為 `DONE`；每個 `DONE` 任務都有 `reviewed_by != assignee`、`review_result: pass`、`## Result` 證據與審查註記；`development.md` 誠實列出檔案/檢查；`node _tools/work_index.mjs --check` 通過。只有協調者可將工作項目移至 `VALIDATION`。若之後發現缺陷，QA 會將其退回此處；QA 絕不編輯程式碼。

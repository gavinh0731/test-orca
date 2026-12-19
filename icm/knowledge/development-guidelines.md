# 開發指引

Engineer 如何執行已核准的 Orca 任務並留下可恢復的證據。

## 編輯前

1. 從 `_index/ready-tasks.md` 挑選 `READY` 任務；絕不憑對話記憶工作。
2. 確認工作項目處於 `DEVELOPMENT`，且 `approval-log.md` 有
   `G2-PLAN ... APPROVED`（當架構在路由中時另加 `G1-ARCHITECTURE`）。
3. 原子認領：`node _tools/claim_task.mjs claim ORCA-### TASK-### --agent <id>`。
   若失敗（已持有／未就緒），挑選另一個任務；絕不手動編輯認領。
4. 閱讀任務、計畫、已核准的 `architecture.md`、任務的 `related_components` 卡片、
   `CHANGE-IMPACT.md` 與相關知識檔案。不要載入無關的工作項目或整份地圖。
5. 若中斷後恢復：閱讀 `## Progress`、`git diff` 與鎖狀態。
   僅在過期時重新認領（`--reclaim-expired`）；絕不假設舊代理的上下文。

## 編輯時

- 只變更已核准範圍與計畫中具名的檔案／元件。新欄位、
  DOM id、儲存變更或相依性是範圍變更：停止並請求變更
  核准（`_meta/approval-and-change.md`）。
- 遵循 `coding-standards.md`；維持單檔靜態應用程式可從
  `file://` 執行。
- 將檢查點附加至任務 `## Progress`（變更什麼、如何驗證、下一步），並
  在租約到期前以 `claim_task.mjs heartbeat` 更新。租約是唯一的
  併發防護；絕不在代理之間共用認領 id。
- 執行任務／計畫指名的檢查。記錄實際命令與觀察到的結果；
  絕不捏造輸出。沒有破壞性或影響生產的命令（此應用程式不應需要
  任何此類命令）。
- 若已核准的輸入有誤，或任務無法安全完成：以 `BLOCKED` 釋放並附上
  `--note "<blocker; owner; next action>"`，然後停止。

## 提交與審查

- 在 `claim_task.mjs release ... --status REVIEW` 之前填寫 `## Result`
  （檔案、檢查／結果、限制、偏差）；認領 token 會被清除，實作者保留在
  `assignee`。
- 由不同代理（或人類）對照任務條件、計畫與標準審查 diff；
  寫入 `reviewed_by`、`review_result`、`## Review`；通過 -> `DONE`，需修改 ->
  `READY` 並在 `## Progress` 記錄發現。實作者不能將自己的任務標記為 DONE。
- 當所有任務為 DONE，填寫 `development.md`（摘要、檔案、任務索引、檢查、
  審查結果、偏差），讓 Coordinator 可將項目移至 `VALIDATION`。

## 程式碼變更後：保持系統地圖正確

- 更新受影響系統地圖卡片的行為與 `index.html:NN` 引用；設定
  `verified` 並附日期與提交。遵循 `../system-map/CONTEXT.md` 更新協定。
- 當契約／邊界／流程反轉時，更新 `INTERFACES.md`、`DEPENDENCIES.md`、流程卡片與
  `CHANGE-IMPACT.md`；將缺少的驗證檢查新增至檢查清單。
- 重建索引：`node _tools/index.mjs system-map/COMPONENTS system-map/processes`
  與 `node _tools/work_index.mjs`，然後 `node _tools/links.mjs`。
- 沒有發布／部署步驟；不要發明一個，也不要推送到生產環境。

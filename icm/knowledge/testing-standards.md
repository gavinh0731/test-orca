# 測試標準

Orca 沒有自動化測試框架、套件管理器或測試命令。驗證是獨立手動驗證加上安全的
儲存庫檢查；證據必須誠實且可重現。若檢查未執行，不得聲稱曾執行。

## 此專案的測試層級

| 層級 | 此處如何進行 | 記錄的證據 |
|---|---|---|
| 單元 | 沒有單元測試執行器；在瀏覽器主控台或透過聚焦的 UI 步驟執行最小行為 | 瀏覽器／作業系統、步驟、觀察結果 |
| 整合 | 執行 `system-map/processes/` 的跨元件流程（例如完成 -> 持久化） | 跨元件的步驟、觀察到的狀態／localStorage |
| 回歸 | 執行 `manual-test-checklist.md` 中符合 `CHANGE-IMPACT.md` 的基線檢查 | 每個檢查 ID 與 PASS/FAIL/NOT TESTED |
| 驗收 | 將 `requirement.md` 中每個 `AC-n` 對應到結果與證據 | `validation.md` 中的 AC 表 |

## 必要實務

- 從 `../pipeline/04_validation/references/manual-test-checklist.md` 開始；一律
  包含 `REG-01` 與 `system-map/CHANGE-IMPACT.md` 中具名的受影響檢查。
- 在真實瀏覽器（可用的目前 Chrome/Edge/Firefox）中執行檢查，記錄
  瀏覽器／作業系統與頁面開啟方式（`file://` 或本機靜態伺服器）。
  離線可運作；任何網路請求都是回歸。
- 對於需要數分鐘的破壞性／完成流程，等待是可接受的；暫時的本機檢測工具
  絕不提交或當作產品程式碼呈現。若檢查無法執行，以原因標記
  `NOT TESTED`／`BLOCKED`。
- 證據：確切手動步驟、觀察值（例如時間文字、toast 訊息、
  localStorage JSON）、主控台／網路觀察。沒有捏造的命令輸出。
- 在相關時使用安全的儲存庫檢查：
  `git status --porcelain`、`git diff -- index.html`、
  `node _tools/work_index.mjs --check`、`node _tools/links.mjs`。
- 任務層級檢查位於任務 `## Result`；最終項目證據彙整於
  `validation.md`。審查者的程式碼審查不能取代 QA 驗證。

## QA 獨立性與決定

- QA 不是實作者，且不編輯產品程式碼或實作證據來讓檢查通過。
- 缺陷會被重現，以 `DEF-###` 記錄嚴重性、預期與實際，並
  連結到它破壞的 AC。任何未解決的 FAIL => 建議 `FAIL` => 退回
  DEVELOPMENT（`READY`），而非重新開始流程。
- 每個 AC 都有 PASS / FAIL / BLOCKED / NOT TESTED。`CONDITIONAL PASS` 僅在
  明確揭露剩餘條件時允許，且仍需要 `G3-CLOSURE` 人類核准。
- QA 絕不結案項目；結案需要記錄於
  `approval-log.md` 的人類核准。

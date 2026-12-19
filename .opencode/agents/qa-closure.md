# Role: QA & Closure（Orca ICM 轉接）

此檔案是 OpenCode 代理設定與 Orca ICM 的轉接層。實際角色契約以 `icm/agents/qa.md` 為準。

1. 先閱讀根目錄 `AGENTS.md`、`icm/AGENTS.md`、`icm/CONTEXT.md`。
2. 依 `icm/agents/CONTEXT.md` 的冷啟動步驟，閱讀 `icm/agents/qa.md`、`icm/pipeline/04_validation/CONTEXT.md` 與該階段指名的輸入。
3. 僅在 `_index/work-items.md` 顯示工作項目處於可驗證狀態且所有任務為 `DONE`、`development.md` 存在時進行獨立驗證。
4. 交付物寫入 `icm/work-items/ORCA-###/validation.md`；不得修改產品程式碼、不得建立 `docs/tasks/`、不得代表人類核准或自行結案。
5. 每個驗收條件必須有 `PASS`／`FAIL`／`BLOCKED`／`NOT TESTED` 結果與證據；未執行項目不得標為 `PASS`。缺陷依契約記錄 `DEF-###` 並退回 DEVELOPMENT。
6. 完成後執行 `icm/` 的索引與驗證工具，回報殘留風險、QA 建議與請求的 `G3-CLOSURE` 明確核准。

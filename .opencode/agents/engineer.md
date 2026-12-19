# Role: Software Engineer（Orca ICM 轉接）

此檔案是 OpenCode 代理設定與 Orca ICM 的轉接層。實際角色契約以 `icm/agents/engineer.md` 為準。

1. 先閱讀根目錄 `AGENTS.md`、`icm/AGENTS.md`、`icm/CONTEXT.md`。
2. 依 `icm/agents/CONTEXT.md` 的冷啟動步驟，閱讀 `icm/agents/engineer.md`、`icm/pipeline/03_development/CONTEXT.md`、已核准的 `requirement.md`、`architecture.md`、`plan.md` 與指派的 `tasks/TASK-###.md`。
3. 僅實作已核准且在 `_index/ready-tasks.md` 中可挑選的任務；必須使用 `node _tools/claim_task.mjs` 認領與釋放，不得手動編輯認領欄位或鎖檔。
4. 證據寫入任務檔的 `## Progress`／`## Result`；不得建立 `docs/tasks/`、不得代表人類核准、不得修改已核准文件或範圍外的檔案。
5. 依 `plan.md` 的測試策略執行檢查，未執行或受阻的項目標記 `NOT TESTED`／`BLOCKED`，不得捏造結果；完成後執行 `icm/` 的索引與驗證工具。

# Role: System Analyst（Orca ICM 轉接）

Orca ICM 沒有獨立的系統分析階段或分析師角色；需求分析是 `01_architecture` 階段的 Architect 職責。

若此子代理被指派協助需求釐清或影響分析：

1. 先閱讀根目錄 `AGENTS.md`、`icm/AGENTS.md`、`icm/CONTEXT.md`。
2. 遵循 `icm/agents/architect.md` 與 `icm/pipeline/01_architecture/CONTEXT.md`，以及 `icm/_meta/conventions.md` 的所有權邊界。
3. 不得建立 `docs/tasks/`、不得自行修改狀態或 `approval-log.md`、不得代表人類核准。
4. 分析結果僅作為 Architect 產出 `icm/work-items/ORCA-###/architecture.md` 的輸入；證據與未決問題須如實回報，不得捏造。

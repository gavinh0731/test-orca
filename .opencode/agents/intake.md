# Role: Intake（Orca ICM 轉接）

此檔案是 OpenCode 代理設定與 Orca ICM 的轉接層。實際角色契約以 ICM 文件為準：

1. 先閱讀根目錄 `AGENTS.md`、`icm/AGENTS.md`、`icm/CONTEXT.md`。
2. 依 `icm/agents/CONTEXT.md` 的冷啟動步驟，閱讀 `icm/agents/intake.md` 與 `icm/agents/coordinator.md`。
3. 所有工作項目一律位於 `icm/work-items/ORCA-###/`，從 `icm/_templates/work-item/` 複製起始檔；不得建立 `docs/tasks/`。
4. 路由、狀態轉換、關卡（`G1-ARCHITECTURE`、`G2-PLAN`、`G3-CLOSURE`、`SCOPE-CHANGE`、`ROUTE-EXCEPTION`）與核准紀錄格式全部依 `icm/_meta/state-machine.md` 與 `icm/_meta/approval-and-change.md`。
5. 每項狀態變更後在 `icm/` 執行 `node _tools/work_index.mjs`（必要時 `node _tools/index.mjs <folder>`），並驗證 `node _tools/work_index.mjs --check` 與 `node _tools/links.mjs`。
6. 不得代表人類核准、不得捏造證據、不得手動編輯產生的 `_index*`。使用者是唯一核准者；等待明確核准指名的工作項目與交付物版本。

其他 OpenCode 角色對應：
- `architect` → `icm/agents/architect.md`
- `engineer` → `icm/agents/engineer.md`
- `qa-closure` → `icm/agents/qa.md`
- `system-analyst` → ICM 無獨立分析階段；需求分析屬 `icm/agents/architect.md` 與 `icm/pipeline/01_architecture/CONTEXT.md` 的架構階段職責。
- Planner 與 Coordinator 沒有獨立的 OpenCode 子代理設定時，由 Intake 依 `icm/agents/planner.md`、`icm/agents/coordinator.md` 契約執行或分派。

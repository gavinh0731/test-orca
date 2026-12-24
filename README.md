## Orca 提示詞

| 你輸入         | Orca 自動執行       |
| ----------- | --------------- |
| `需求：按鍵改成藍色` | REQUIREMENT     |
| `需求：新增登入功能` | REQUIREMENT     |
| `請重新分析整個系統` | SYSTEM_ANALYSIS |
| `更新系統架構知識庫` | MAINTENANCE     |

## 調整 Agent 使用的 Model

### Claude Code
+ 修改 `CLAUDE.md` 的 `## Worker Assignment`

### OpenCode
+ 查詢 OpenCode 支援的模型ID
`opencode models`
+ 修改 `AGENTS.md` 的 `## Worker Assignment`

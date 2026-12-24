# 系統總則與最高紅線

- 所有回應請使用「繁體中文」
- 所有說明、分析、任務拆解請使用中文
- 程式碼內註解請使用中文（必要時可中英混用）
- API / 變數名稱維持英文

# 統一指令路由表（符合以下前綴時，立即載入對應 Skill 執行，嚴禁自行發揮）

| 使用者輸入前綴 | 意圖類型 | 強制執行動作（按需載入） |
| :--- | :--- | :--- |
| `需求：` | REQUIREMENT | 載入 `orca/work_mode/02_requirement_planning.md` |
| `請重新分析整個系統` | SYSTEM_ANALYSIS | 載入 `orca/work_mode/01.system_analysis.md` |
| `更新系統架構知識庫` | MAINTENANCE | 載入 `orca/work_mode/03_architecture_maintenance.md` |

---
id: ORCA-XXX
title: ""
type: FEATURE
priority: NORMAL
description: ""
status: NEW
current_stage: NONE
route: []
architecture_mode: null
assignee: null
dependencies: []
requester: ""
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# ORCA-XXX - {title}

單行成果：{對 Orca 使用者而言有什麼改變}。

## 紀錄

| 檔案 | 內容 | 狀態 |
|---|---|---|
| `requirement.md` | 問題、預期行為、範圍、限制、驗收條件 | 在受理時撰寫 |
| `architecture.md` | 需求分析、系統影響、設計、技術審查 | 階段 01 前不存在 |
| `plan.md` | 執行計畫、任務地圖、測試策略 | 階段 02 前不存在 |
| `tasks/` | 每個任務一份 `TASK-###.md` | 由 Planner 建立 |
| `development.md` | 整合摘要與審查結果 | 階段 03 關閉前不存在 |
| `validation.md` | 驗收條件結果、檢查、缺陷、建議 | 階段 04 前不存在 |
| `approval-log.md` | 僅附加的人類關卡決定 | 一律存在 |
| `stage-log.md` | 僅附加的狀態與略過歷史 | 一律存在 |

## 目前狀態

- 狀態：見 frontmatter。
- 下一步：{下一位代理或人類必須做什麼}
- 阻礙：無

## 冷啟動代理的閱讀順序

1. 此檔案的 frontmatter。
2. 你在 `../../agents/CONTEXT.md` 的角色契約。
3. `../../pipeline/` 中對應 `current_stage` 的階段契約。
4. 僅閱讀你所在階段需要的紀錄（在該契約中指名）。

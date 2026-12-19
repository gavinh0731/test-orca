---
id: ORCA-001
title: "按鈕主題改為紅色（回溯收錄自 TASK-0002）"
type: IMPROVEMENT
priority: NORMAL
description: "將 index.html:11 的按鈕主題 token --btn-accent 由 #1a1a1a 改為 #d95030"
status: COMPLETED
current_stage: DONE
route: [ARCHITECTURE, PLANNING, DEVELOPMENT, VALIDATION]
architecture_mode: LITE
assignee: null
dependencies: []
requester: 使用者
created: 2026-12-19
updated: 2026-12-19
---

# ORCA-001 - 按鈕主題改為紅色（回溯收錄自 TASK-0002）

成果：將單頁應用程式 `index.html` 的按鈕主題色由近黑改為紅色 `#d95030`，四類按鈕在專注與休息模式皆呈紅底白字。

> **回溯收錄聲明**：本工作項目建立於 2026-12-19，內容改寫自已依根流程結案的 TASK-0002（原 `docs/tasks/TASK-0002/` 下的 `01-requirement.md`、`01-requirement-v2.md`、`02-analysis.md`、`03-architecture.md`、`04-implementation-plan.md`、`04-implementation.md`、`05-verification.md`、`approval-log.md`；該目錄已依使用者指示於 2026-12-19 刪除，原文保留於 git 提交 `4f428f7`）。核准原文照引，測試證據維持原實況（無瀏覽器之動態項目為 `BLOCKED`／`NOT TESTED`，不因回溯改寫為 PASS）。此後以本 ORCA-001 為 ICM 正式紀錄。

## 紀錄

| 檔案 | 內容 | 狀態 |
|---|---|---|
| [requirement.md](requirement.md) | 問題、預期行為、範圍、限制、AC-1～AC-6 | 完成 |
| [architecture.md](architecture.md) | 需求分析、現況、影響分析、方案 A 設計、替代方案、技術審查（LITE） | v1 |
| [plan.md](plan.md) | 策略、任務地圖、相依、AC 覆蓋、測試策略 | v1 |
| [tasks/TASK-001.md](tasks/TASK-001.md) | 單一實作任務 | 見 frontmatter |
| [development.md](development.md) | 整合摘要、變更檔案、任務證據、審查結果 | 完成 |
| [validation.md](validation.md) | AC 逐項結果、殘留風險、QA 建議 | v1 |
| [approval-log.md](approval-log.md) | 人類關卡決定（G1、G2、G3、SCOPE-CHANGE） | 已核准 |
| [stage-log.md](stage-log.md) | 狀態、路由、關卡與交付物歷史（回溯重建） | 已記錄 |

## 目前狀態

- 狀態：見 frontmatter（最終 `COMPLETED`，階段 `DONE`）。
- 下一步：無；任務已結案。之後的新請求另建 `ORCA-002`。
- 阻礙：無
- 已核准範圍：僅 `index.html:11` `--btn-accent: #1a1a1a;` → `#d95030;`；OQ-1(a) 接受白字對比 4.09:1 未達 WCAG AA；OQ-2～OQ-7 保留基線（`#toastAction` 不改、休息模式雙色調、`icm/system-map` 文件未同步並於結案揭露）。

## 冷啟動代理的閱讀順序

1. 此檔案的 frontmatter。
2. 你在 `../../agents/CONTEXT.md` 的角色契約。
3. `../../pipeline/` 中對應 `current_stage` 的階段契約。
4. 僅閱讀你所在階段需要的紀錄（在該契約中指名）。

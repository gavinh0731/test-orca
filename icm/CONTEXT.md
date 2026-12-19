# Orca ICM - 一螢幕看完的工作區

Orca 是一個現有的單檔瀏覽器應用程式（`../index.html`）。此工作區管理對它的變更。它**不是**專案啟動、發佈、部署或維護系統：每個新功能請求與錯誤報告都是一個工作項目，只會經過它需要的階段。

## 使用的四種形式

| 形式 | 位置 | 職責 |
|---|---|---|
| 流程 | `pipeline/` | 四個階段的契約、路由與退出條件 |
| 系統地圖 | `system-map/` | 真實 Orca 系統是什麼，以及變更會影響什麼 |
| 紀錄庫 | `work-items/` | 每個 `ORCA-###` 工作項目一份累積紀錄，包含其任務 |
| 知識包 | `knowledge/` | 可重複使用的標準與指南，絕不按項目複製 |

Umbrella 與 Context 地圖在此階段刻意不建立。

## 各層如何對應

| 層 | 這裡 |
|---|---|
| Catalog（僅路由） | `AGENTS.md`、這個檔案、每個資料夾的 `CONTEXT.md`、`system-map/SYSTEM.md`、產生的 `_index*` |
| Contract（各一項職責） | `pipeline/*/CONTEXT.md`、`agents/*.md`、紀錄的 `CONTEXT.md` 檔案 |
| Factory（跨執行穩定） | `_meta/`、`_templates/`、`_tools/`、`knowledge/`、流程規則、系統地圖卡片 |
| Product（一次執行） | 一個 `work-items/ORCA-###/` 資料夾及其產出物；產生的 `_index/` 檢視 |

## 狀態存在磁碟上

- 工作項目的狀態是其 `work-items/ORCA-###/CONTEXT.md` 中的 `status:` 行。
- 任務的狀態是其 `work-items/ORCA-###/tasks/TASK-###.md` 中的 `status:` 行。
- 產生的索引（`_index/`、`_index.md`）由 `node _tools/work_index.mjs` 與 `node _tools/index.mjs <folder>` 重建；絕不手動編輯它們。
- 階段交付物在其檔案存在於工作項目資料夾時存在；人類關卡只在其核准項目進入 `approval-log.md` 後存在。

## 單一工作流程

自 2026-12-19 起，根目錄 `AGENTS.md` 與 `.opencode/` 的代理及命令設定皆指向此 `icm/` 工作區；舊 `docs/tasks/TASK-XXXX/` 流程與目錄已依使用者指示移除（歷史文件可自 git 提交 `4f428f7` 查閱）。`root-workflow.md` 僅保留為已淘汰流程的歷史參考，不再生效。處理工作項目的代理一律遵循 `icm/AGENTS.md`、`icm/CONTEXT.md` 與 `icm/agents/CONTEXT.md`。決策紀錄見 `DESIGN.md` Q1。

## 命令（從 `icm/` 執行）

- `node _tools/work_index.mjs` - 驗證狀態並重建 `_index/`
- `node _tools/work_index.mjs --check` - 僅驗證；不變式破損時以 1 結束
- `node _tools/index.mjs work-items` - 重建 `work-items/_index.md`
- `node _tools/links.mjs` - 檢查每個本機連結與契約輸入路徑
- `node _tools/claim_task.mjs --help` - 原子任務認領、心跳、釋放

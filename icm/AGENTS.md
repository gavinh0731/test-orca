# Orca ICM 工作區

Orca 的執行系統。工作以功能請求或錯誤報告進入，並以已核准、已驗證的工作項目離開。規則、紀錄、系統地圖與知識都存放在這裡；不依賴先前的對話。

## 東西放在哪裡

| 路徑 | 存放內容 |
|---|---|
| `CONTEXT.md` | 四種 ICM 形式以及它們如何連接 |
| `pipeline/` | `01_architecture` → `02_planning` → `03_development` → `04_validation` |
| `work-items/` | 紀錄庫：每個 `ORCA-###` 工作項目一份紀錄 |
| `system-map/` | 真實 Orca 系統的地圖（`index.html`），不是設計願望 |
| `knowledge/` | 可重複使用的標準、規則與指南 |
| `agents/` | 每個代理角色的執行契約 |
| `_meta/` | schema、狀態機、慣例 |
| `_templates/` | 空白起始範本；新紀錄是複本，絕不是空白頁面 |
| `_index/` | 產生的跨紀錄檢視；絕不手動編輯 |
| `_tools/` | 連結檢查、索引建置器、狀態驗證、原子任務認領 |
| `verification/` | 走查測試證據 |
| `DESIGN.md` | 設計紀錄、決策與開放問題 |
| `root-workflow.md` | 儲存庫根目錄工作流程的詳細角色界線與結案條件（不屬於 ICM 四種形式） |

## 依剛發生的事路由

| 若 | 前往 |
|---|---|
| 開始或恢復任何工作 | `agents/CONTEXT.md`，然後你的角色契約 |
| 新的功能請求或錯誤報告到達 | `agents/intake.md` |
| 不確定任務進度到哪裡 | `_index/work-items.md`，然後它的工作項目 |
| 工程師需要可挑選的任務 | `_index/ready-tasks.md` |
| 變更將觸及產品程式碼 | `system-map/SYSTEM.md` |
| 欄位、狀態或規則不清楚 | `_meta/CONTEXT.md` |

## 唯一規則

狀態就是磁碟上的內容。若沒有 `_meta/state-machine.md` 中指定的紀錄與檢查，任何階段都不得推進、任何任務都不得認領、任何關卡都不得通過。

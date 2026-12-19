# 流程 - 工作項目如何推進

一項職責：決定一個工作項目要經過哪些階段、以什麼順序進行，以及每個階段在下一階段開始前必須交付什麼。狀態值與每一項合法轉換位於 `../_meta/state-machine.md`；本檔案負責路由規則與階段地圖。

## 階段

| 階段 | 資料夾 | 職責 | 交付物（位於工作項目資料夾內） | 退出檢查 |
|---|---|---|---|---|
| 01 | `01_architecture/` | 理解影響並設計 | `architecture.md` | `G1-ARCHITECTURE` 人類核准 |
| 02 | `02_planning/` | 拆解為可執行任務 | `plan.md` + `tasks/TASK-###.md` | `G2-PLAN` 人類核准 |
| 03 | `03_development/` | 實作、整合、審查 | 原始碼變更、任務證據、`development.md` | 所有任務為 `DONE`、已審查、證據完整 |
| 04 | `04_validation/` | 獨立驗證、回歸、關閉 | `validation.md`、缺陷 | QA PASS 後為 `G3-CLOSURE` 人類核准 |

沒有啟動、發布、部署、維護或產品生命週期階段。新功能與錯誤修正都是新的工作項目，絕不是新的流程。

## 條件路由

路由在 `TRIAGE` 決定，並寫入工作項目 frontmatter（`route`、`architecture_mode`）與 `stage-log.md`。有疑問時，採用較安全、較完整的路由。強制規定：每個工作項目都必須經過 `PLANNING → DEVELOPMENT → VALIDATION`。

| 案例 | 規則 ID | 路由 | `architecture_mode` | 關卡 |
|---|---|---|---|---|
| 任何 `FEATURE` | `ROUTE-FEATURE-FULL` | ARCHITECTURE → PLANNING → DEVELOPMENT → VALIDATION | `FULL` | G1, G2, G3 |
| `BUG`，符合下方所有簡單錯誤條件 | `ROUTE-BUG-SIMPLE` | PLANNING → DEVELOPMENT → VALIDATION | `SKIPPED` | 跳過紀錄, G2, G3 |
| 任何其他 `BUG` | `ROUTE-BUG-FULL` | ARCHITECTURE → PLANNING → DEVELOPMENT → VALIDATION | `FULL` | G1, G2, G3 |
| `IMPROVEMENT`，符合下方所有低風險條件 | `ROUTE-IMPROVEMENT-LITE` | ARCHITECTURE → PLANNING → DEVELOPMENT → VALIDATION | `LITE` | G1, G2, G3 |
| 任何其他 `IMPROVEMENT` | `ROUTE-IMPROVEMENT-FULL` | ARCHITECTURE → PLANNING → DEVELOPMENT → VALIDATION | `FULL` | G1, G2, G3 |
| 其他任何情況、不清楚，或規則條件未全部成立 | 預設 | ARCHITECTURE → PLANNING → DEVELOPMENT → VALIDATION | `FULL` | G1, G2, G3 |

### `ROUTE-BUG-SIMPLE` - 所有條件都必須成立

1. 此 BUG 可透過具體步驟重現；預期與實際行為清楚。
2. 現有系統地圖指出受影響的元件；不需要新增任何元件、介面或資料模型。
3. 修正不會變更 `system-map/INTERFACES.md` 中的任何項目、不變更 localStorage schema/key、不變更缺陷之外的公開 UI 行為，且不新增依賴。
4. 沒有安全、隱私或資料遺失影響；不需要遷移。
5. 修正範圍局部（路由規則：預期最多需要兩個任務，且都在同一元件內），並具有可測試的驗收條件，包含回歸檢查。
6. 任何疑慮或未知情況都代表要走**完整路由**，而不是跳過。

### `ROUTE-IMPROVEMENT-LITE` - 所有條件都必須成立

1. 它改善現有行為；不是新功能或新元件。
2. 它不變更任何介面契約、localStorage schema、外部依賴或安全/權限邊界；且易於還原。
3. 受影響的元件、介面與現有行為已從目前的系統地圖確認；沒有關鍵性的 `NEEDS_ANALYSIS` 未知項。
4. `architecture.md` 可以簡短，但必須包含需求分析、現有行為、附地圖引用的影響分析、技術說明與測試策略。不需要冗長的替代方案章節。

非嚴格由這些規則產生的路由，必須在分診完成前於 `approval-log.md` 取得 `ROUTE-EXCEPTION` 核准。

## 跳過紀錄要求

每個被跳過或縮短的階段，都要在 `stage-log.md` 記錄：規則 ID、原因、風險判斷、確認下游階段已具備所需內容、決策代理，以及適用時的人類核准依據。格式規範於 `../_meta/state-machine.md`。`PLANNING`、`DEVELOPMENT`、`VALIDATION` 以及 `../_meta/approval-and-change.md` 所列的關卡絕不可跳過。

## 階段代理的閱讀順序

1. 若你剛加入，閱讀 `../../AGENTS.md` 與 `../../CONTEXT.md`。
2. 你在 `../../agents/` 的角色契約。
3. 本流程地圖，然後是你所在階段的 `CONTEXT.md`。
4. 工作項目的 `CONTEXT.md`、`stage-log.md`、`approval-log.md`，以及階段契約指定的輸入。絕不載入其他工作項目的檔案。

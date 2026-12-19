# agents - 每個角色如何在沒有聊天記憶下行動

一項職責：給任何新啟動的代理明確的進入點、可閱讀的檔案、可做的狀態變更與停止條件。你的角色契約是你唯一執行的契約。

## 冷啟動（沒有先前對話）

1. 閱讀 `../AGENTS.md`，然後 `../CONTEXT.md`。
2. 閱讀本檔案，然後下方你的角色契約。
3. 查詢磁碟狀態，絕不依賴記憶：
   - 所有工作項目：`../_index/work-items.md`
   - 可挑選的任務：`../_index/ready-tasks.md`
   - 單一工作項目：`../work-items/ORCA-###/CONTEXT.md` 及其 `stage-log.md`
4. 只做你的契約與 `../_meta/state-machine.md` 允許的事。若磁碟狀態與聊天內容矛盾，以磁碟為準；回報此矛盾。
5. 任何狀態變更後執行 `node _tools/work_index.mjs`；若任務已被認領，只有 `_tools/claim_task.mjs` 可碰觸其認領欄位。
6. 若你的工作受阻，記錄阻礙並停止；不要猜測或擴大範圍。

## 角色

| 角色 | 契約 | 進入條件 | 主要輸出 |
|---|---|---|---|
| 接收 | `intake.md` | 新請求/錯誤送達 | 新的 `ORCA-###` 紀錄，已分診並路由至 `READY` |
| 架構師 | `architect.md` | 工作項目處於 `READY`/`ARCHITECTURE` | `architecture.md`，狀態 `REVIEW` 等待 G1 |
| 規劃者 | `planner.md` | G1 通過或架構跳過，工作項目處於 `READY`/`PLANNING` | `plan.md` + 任務，狀態 `REVIEW` 等待 G2 |
| 工程師 | `engineer.md` | `_index/ready-tasks.md` 中的任務；`REVIEW` 中的審查任務 | 實作、任務證據、`development.md` |
| QA | `qa.md` | 處於 `VALIDATING` 的項目 | `validation.md`、PASS 或 FAIL 決定 |
| 協調者 | `coordinator.md` | 任何時間 | 一致狀態、已推進的關卡/任務、標示阻礙 |

審查者不是獨立的代理類型：由非實作者的工程師代理（或人類）執行 `engineer.md` 中的任務審查路徑。單一代理不得認領並同時核准自己的任務。

## 共同界線

- 沒有代理會核准人類關卡、取消工作項目或變更已核准範圍。
- 沒有代理會在 `engineer.md` 與已核准任務之外編輯產品程式碼。
- 沒有代理會編輯產生的檔案；使用工具重建。
- 不要載入整個工作區：一份契約加上其指定輸入應維持在約 8,000 token 以下。其他工作項目一律「不要載入」。
- `--agent` 的代理身分格式：`<role>-<short-instance-id>`，例如 `engineer-a123`、`engineer-b7f4`、`intake-01`。每個執行中的實例使用全新 ID；絕不重用其他實例的認領 token。

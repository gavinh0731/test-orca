# 核准與變更控制

## 人類關卡

人類擁有者是唯一核准者。只有使用者明確核准**具名的工作項目與具名的交付物／版本**時，
核准才有效。沉默、「繼續」、一般性的鼓勵，或要求說明，都不是核准。若措辭
含糊，詢問一個簡短的釐清問題。

每項決定都記錄在 `work-items/ORCA-###/approval-log.md`，格式如下：

```
- YYYY-MM-DD | <GATE-ID> | <document> v<N> | <DECISION> | <exact user wording> | recorded by <agent id>
```

`DECISION` 為 `APPROVED`、`REJECTED` 或 `REVISION_REQUESTED`。絕不改寫
「確切使用者措辭」；請照引（若原文是其他語言，使用引號）。若
紀錄無法可靠寫入，請說明，且不得聲稱已記錄。

關卡 ID：`G1-ARCHITECTURE`、`G2-PLAN`、`G3-CLOSURE`、`ROUTE-EXCEPTION`、`SCOPE-CHANGE`。

由誰記錄：Intake 或 Coordinator 接收人類回覆並寫入該列；任何
收到明確核准的其他代理可以寫入該列並執行
轉換，但僅限該列有效時。任何代理都不得自行標記 `APPROVED`。

## 不得默默變更範圍或設計

交付物經核准後，不得覆寫。若新事實使其失效：

1. 停止受影響的工作；不得在不符合的情況下繼續實作。
2. 在工作項目的 `stage-log.md` 寫下簡短變更提案，包含 `CHANGE` 列：
   受影響的已核准文件、變更內容、影響、選項，以及狀態 `PROPOSED`。
3. 在 `approval-log.md` 將請求記錄為 `PENDING`（使用 `SCOPE-CHANGE` 列，
   決定為 `PENDING`，直到人類回答；確切措辭僅在回答後記錄）。
4. 若工作無法安全繼續，將項目設為 `BLOCKED`。
5. 取得明確人類核准後，記錄 `SCOPE-CHANGE ... APPROVED | exact wording`；
   建立修訂版文件（例如 `architecture.md` v2 為
   `architecture-v2.md` 或附錄；保留 v1 完整）並更新連結／stage-log。
6. 僅恢復受影響的工作；重新執行其檢查，以及輸入已變更的任何下游關卡。

已核准計畫涵蓋的變更不需要新關卡。變更需求、
架構、公開介面、資料／儲存 schema、安全邊界或測試
策略則需要一個。路由變更也需要 `ROUTE-EXCEPTION ... APPROVED`，除非在分流時
嚴格符合 `pipeline/CONTEXT.md` 的路由規則。

## 有條件的流程略過

- 只有階段 `ARCHITECTURE` 可能被略過，且僅限符合 `pipeline/CONTEXT.md` 中每條
  簡單缺陷規則的 `BUG`，或經明確 `ROUTE-EXCEPTION` 核准。
- `IMPROVEMENT` 可依規則使用 `LITE` 架構；影響分析與測試
  絕不略過。
- 每次略過都在 `stage-log.md` 記錄原因、風險評估、下游輸入確認與
  決定行為者（格式見 `state-machine.md`）。
- `PLANNING`、`DEVELOPMENT`、`VALIDATION` 與所有適用的人類關卡絕不
  略過。

## 阻礙／拒絕處理

- 發現重大含糊之處的專家應停止，在工作項目的
  `CONTEXT.md` 寫下阻礙（`## Current Blocker`：什麼、影響、擁有者、所需決定），並附加
  至 `stage-log.md`；狀態從非審查狀態變成 `BLOCKED`，而不是
  猜測。
- 關卡拒絕會記錄確切措辭，並將項目送回同一
  階段的 `IN_PROGRESS`；重新請求同一關卡前，先修訂交付物。
- QA 失敗會退回 `DEVELOPMENT`（`READY`）；修正任務引用缺陷 ID。
  流程不會從架構階段重新開始。
- 只有人類可以取消工作項目或核准範圍例外。

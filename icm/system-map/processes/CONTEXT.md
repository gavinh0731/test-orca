# processes - 真實的動態

一項職責：每個實際在 `index.html` 中執行的動態一張卡片。只有真實流程：
專注/休息工作階段、待辦任務生命週期與持久化循環。產生的
索引：[`_index.md`](_index.md)（`node _tools/index.mjs system-map/processes`）。

| 流程 | 起始於 | 結束於 |
|---|---|---|
| [focus-session](focus-session.md) | 開始/暫停/模式按鈕 | 完成 -> 提示音、toast、下一模式待命 |
| [task-lifecycle](task-lifecycle.md) | 新增表單 / 清單動作 | 已儲存、重新渲染的待辦清單 |
| [state-persistence](state-persistence.md) | 頁面啟動 | 已載入狀態、寫穿式儲存 |

新增卡片時使用 `../../_templates/process.md`；在 frontmatter 的 `consumes` /
`produces` 中以相對連結命名物件，並在步驟中引用 `index.html:NN`。

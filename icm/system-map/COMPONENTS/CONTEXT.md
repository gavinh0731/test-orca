# COMPONENTS - Orca 的邏輯部分

一項職責：為 `index.html` 的每個邏輯元件持有依
`../../_templates/component.md` 複製的一張卡片，以及產生的索引。元件是
單一檔案應用程式內的職責叢集；它不是獨立模組。

## 卡片契約

每張卡片有 frontmatter `type: component`、`status`、`verified`、`commit`、`source`
以及正文區段：一句話身分、**為何如此設計**、**形狀** 與
`index.html:NN` 引用、**連接關係**、**若你變更此項**（影響 / 不
影響，僅一階）、**表面**、**參見**。影響清單也必須指名那個
**錯誤**的*明顯下一個*元件。

## 叢集與卡片

| 叢集 | 卡片 | 職責 |
|---|---|---|
| runtime | [timer-engine](timer-engine.md) | 倒數、模式、完成交接、標題/圓環更新 |
| data-ui | [todo-list](todo-list.md) | 今日待辦項目、目前項目、渲染、動作 |
| data | [persistence](persistence.md) | 以本地日期為鍵的每日 localStorage 快照載入/儲存 |
| audio | [audio-cue](audio-cue.md) | 合成的完成提示音 |
| ui | [toast](toast.md) | 過渡訊息 + 動作按鈕 |
| ui | [ui-shell](ui-shell.md) | 頁面外殼、CSS 主題/版面、DOM id、日期標頭 |

產生的索引：[`_index.md`](_index.md)（`node _tools/index.mjs system-map/COMPONENTS`）。

## 如何更新

1. 從 `../CHANGE-IMPACT.md` 尋找候選卡片；對照原始碼行號驗證。
2. 編輯卡片的形狀/影響/不影響；過期時 `status: needs-recheck`，然後
   以新日期與提交設為 `verified`。引用保持精確。
3. 重建 `_index.md`；從 `icm/` 執行 `node _tools/links.mjs`。

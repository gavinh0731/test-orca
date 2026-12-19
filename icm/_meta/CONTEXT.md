# _meta - 每次執行都不變的規則

只讀取你所在步驟需要的檔案。

| 檔案 | 回答的問題 |
|---|---|
| `conventions.md` | 命名、ID、日期、frontmatter、所有權、產生檔案 |
| `work-item-schema.md` | 工作項目欄位、狀態意義與允許的組合 |
| `task-schema.md` | 任務欄位、相依性、認領欄位與就緒狀態 |
| `state-machine.md` | 每個允許的轉換、行為者、守衛條件與副作用 |
| `approval-and-change.md` | 人類關卡、確切措辭規則、略過、變更提案 |

這些是工廠規則。空白實例來自 `../_templates/`，絕不來自這裡。
若這裡的規則變更，請檢查 `../pipeline/`、`../agents/` 與 `../_templates/` 中
是否有相同事實，並只保留一個歸屬位置：規則存放在這裡，其他位置連結到這裡。

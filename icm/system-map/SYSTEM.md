# Orca 系統地圖

真實 Orca 產品程式碼的地圖入口：一個靜態單一檔案 Web 應用程式，
[`index.html`](../../index.html)。此地圖引用原始碼；絕不作為第二份規格。

## 地圖狀態

- 對照驗證：`index.html` 於提交 `29049e7`，2026-12-19（`index.html` 的工作樹乾淨）。
- 真實來源：該檔案。若卡片與程式碼不一致，以程式碼為準，並更正卡片。
- 宇宙：**live** = 已交付的單頁應用程式及其瀏覽器儲存契約。
  原始碼中未發現殘留程式碼或虛構功能。

## 所在位置

| 路徑 | 存放內容 |
|---|---|
| `CONTEXT.md` | 如何瀏覽此地圖、宇宙、名稱衝突、更新協定 |
| `COMPONENTS/` | 元件卡片架 + 產生的 `_index.md`；從 `COMPONENTS/CONTEXT.md` 開始 |
| `processes/` | 真實反覆流程（`focus-session`、`task-lifecycle`、`state-persistence`） |
| `INTERFACES.md` | 各部分之間的儲存、DOM、瀏覽器介面與事件契約 |
| `DEPENDENCIES.md` | 內部相依邊 + 外部介面/消費者 |
| `CHANGE-IMPACT.md` | 「若我變更 X，開啟這些卡片並執行這些檢查」 |

## 依問題路由

| 問題 | 前往 |
|---|---|
| 各部分及其邊界是什麼？ | `COMPONENTS/CONTEXT.md`，然後 `COMPONENTS/_index.md` |
| 我有變更/影響分析請求 | `CHANGE-IMPACT.md` |
| 計時器工作階段實際如何流動？ | `processes/focus-session.md` |
| 哪些資料會被保存，什麼會破壞舊資料？ | `INTERFACES.md`、`COMPONENTS/persistence.md` |
| 此檔案在外部相依於什麼？ | `DEPENDENCIES.md` |
| 若我變更此處還會連動什麼？ | 卡片的「若你變更此項」+ `CHANGE-IMPACT.md` |

## 唯一規則

僅開啟變更所指定的卡片；切勿將整份地圖灌入小型任務。

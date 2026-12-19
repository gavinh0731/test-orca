# DEPENDENCIES - 什麼相依於什麼

## 內部相依方向（呼叫者 -> 被呼叫者）

```
timer-engine ──> todo-list        (getTask, state.tasks, currentId, renderTasks, tomatoes)
timer-engine ──> persistence      (saveState)
timer-engine ──> audio-cue        (playFinishSound; ensureAudio on start)
timer-engine ──> toast            (showToast; action marks todo done)
timer-engine ──> ui-shell         (DOM ids, body[data-mode], ring/time elements)
toast ──────────> todo-list       (via injected finish action: doneTask.done mutation)
todo-list ──────> persistence     (saveState after each mutation)
todo-list ──────> ui-shell        (DOM ids/classes)
persistence ────> browser localStorage + local date
audio-cue ──────> browser WebAudio
ui-shell ───────> none (static markup/CSS; date header is self-contained)
```

| 邊 | 證據 |
|---|---|
| timer-engine -> todo-list | `index.html:665-668`（`getTask`、`task.tomatoes`、`renderTasks`） |
| timer-engine -> persistence | `index.html:667`（`saveState`） |
| timer-engine -> audio-cue | `index.html:625`、`index.html:661` |
| timer-engine -> toast | `index.html:671-693` |
| timer-engine -> ui-shell | `index.html:592-607`、`index.html:641`；DOM 引用 `index.html:429-449` |
| toast -> todo-list | `index.html:675-685` 動作閉包設定 `doneTask.done` |
| todo-list -> persistence | `index.html:776`、`index.html:781`、`index.html:785`、`index.html:805`、`index.html:818`、`index.html:826` |
| todo-list -> ui-shell | `index.html:735-770`；DOM 引用 `index.html:429-449` |
| persistence -> localStorage/date | `index.html:420-426`、`index.html:455-473` |
| audio-cue -> WebAudio | `index.html:531-558` |

這些是單一 IIFE 內的邏輯相依；沒有 import 陳述式，也沒有
強制執行的模組邊界。回呼所隱含的循環（`toast -> todo-list`）是
在 `finish()` 中建立的執行期回呼，不是頂層參考。

## 外部表面

| 表面 | 方向 | 註記 |
|---|---|---|
| 瀏覽器 localStorage，鍵 `pomodoro-day-YYYY-MM-DD` | 讀/寫 | 每個來源、每個瀏覽器的持久資料；schema 見 `INTERFACES.md` |
| 本地系統時鐘/日期 | 讀取 | `endAt` 計算；頁面載入時的日鍵 |
| 瀏覽器 DOM/CSS | 讀/寫 | `index.html` 中的頁面標記 + CSS 變數 |
| WebAudio | 使用 | 選用；不可用時靜默略過 |
| `index.html` 檔案本身 | 入口 | 透過 `file://` 或靜態主機開啟 |

儲存庫中任何位置都未引用第三方套件、CDN、字型、圖片、API、建置工具、CI 工作或測試命令
（驗證於 2026-12-19）。

## 外部消費者（指向樹內的項目）

已檢查儲存庫：`git grep` 找不到其他引用 `index.html` 的檔案；沒有
`package.json`、lockfile、CI 設定或測試框架。唯一已知的外部
消費者是使用者的瀏覽器，它為頁面來源在其
`localStorage` 中保存每日快照。該資料是隱形的相容性契約：
變更鍵或 JSON 形狀可能遺失或忽略既有快照（`DAY-01`、
`PERSIST-03`）。任何其他外部消費者為 `UNKNOWN`，且在破壞入口路徑或儲存契約前
必須與所有人確認。

## 觀察到的耦合註記

- `finish()` 直接寫入任務狀態並呼叫儲存（`index.html:664-668`、
  `index.html:675-685`），而非透過 todo-list 處理常式；對 finish 的變更
  可能繞過 todo 不變式。
- 靜態提示文字寫 25/5 分鐘（`index.html:347`），而時長位於
  `FOCUS_MS`/`BREAK_MS`（`index.html:414-415`）：必須手動保持同步。
- 標題閃爍與圓環更新共用 timer-engine 計時器；`visibilitychange`
  會修正背景節流（`index.html:703-706`）。

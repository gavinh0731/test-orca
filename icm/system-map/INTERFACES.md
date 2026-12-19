# INTERFACES - Orca 各部分之間的契約

Orca 沒有網路 API、CLI、模組匯出或後端。其介面是
頁面內契約，若破壞會靜默地破壞同一檔案的另一部分。邏輯
元件共用一個 IIFE 作用域，因此這些是慣例，不是編譯器強制的型別。

## 1. 瀏覽器儲存快照（持久契約）

- **鍵：** `pomodoro-day-<YYYY-MM-DD>`，頁面載入時的本地日期。`todayKey()` 格式化
  本地日期；`STORAGE_KEY` 在載入時計算一次（`index.html:420-426`）。
- **值：** `state` 的 JSON 序列化（`index.html:471-473`）：

```json
{
  "tasks": [{ "id": "string", "text": "string", "done": false, "tomatoes": 0 }],
  "currentId": "string-or-null",
  "focusCount": 0
}
```

- **載入容忍：** 解析錯誤、缺少鍵或 `tasks` 非陣列時回退為
  `{ tasks: [], currentId: null, focusCount: 0 }`；解析出的 `currentId` 強制轉為
  字串或 null，`focusCount` 預設為 0（`index.html:455-470`）。
- **寫入者：** todo 變更（`index.html:775-777`、`index.html:780-782`、
  `index.html:804-807`、`index.html:816-820`、`index.html:823-828`）、timer finish
  （`index.html:664-668`）、toast 標記完成動作（`index.html:679-684`）。
- **不持久化：** `mode`、`remainingMs`、`endAt`、`running` 重新以專注 `25:00` 開始。
- **舊資料：** 項目依原樣儲存；缺少的選用欄位如 `tomatoes`
  由 `task.tomatoes > 0` 視為零（`index.html:747-749`）。僅在架構中有遷移/回退
  決策時才移除欄位。

## 2. DOM id 與標記契約（腳本 <-> HTML）

腳本在啟動時依固定 id 快取元素（`index.html:429-449`）。缺少
元素會變成 `null` 並破壞監聽器或渲染。未同時更新
HTML 與腳本，請勿重新命名。

| 區域 | 必要 id | 標記 / 引用 |
|---|---|---|
| 外殼/日期 | 下方的 `dateText`、`toast` 等 | `index.html:339-348` |
| 計時器 | `timeText`, `statusText`, `ringProgress`, `toggleBtn`, `resetBtn`, `skipBtn`, `modeFocusBtn`, `modeBreakBtn`, `currentTask`, `focusCount` | `index.html:353-379` |
| Todo | `taskList`, `taskInput`, `addForm`, `statsText`, `emptyState`, `clearDoneBtn` | `index.html:382-399` |
| Toast | `toast`, `toastMsg`, `toastAction`, `toastClose` | `index.html:404-408` |

進一步 DOM 契約：

- 待辦項目 `<li data-id="...">` 帶有 `data-action="current"`（按鈕）、
  `data-action="toggle"`（`.task-main` 內的核取方塊）、`data-action="delete"`
  （按鈕）；使用者文字以 `textContent` 放置（`index.html:743-762`）。
- 委派：`#taskList` 上的 click 僅處理 `current` 與 `delete`；核取方塊
  `change` 處理 `toggle`；任務查找比較 `String(id)`
  （`index.html:772-810`、`index.html:712-718`）。
- 主題：`<body data-mode="focus|break">`；CSS 變數以
  `body[data-mode="break"]` 為鍵（`index.html:20-23`、`index.html:337`），由
  `setMode`（`index.html:641`）與初始化（`index.html:831`）寫入。

## 3. 瀏覽器 API 表面（外部契約）

| 表面 | 契約 / 用法 | 引用 |
|---|---|---|
| `localStorage` | 同步字串儲存；儲存時捕捉配額/安全錯誤；載入時守護讀取 | `index.html:455-473` |
| `Date.now()` | `endAt`/`tick`/暫停與日鍵的時鐘來源 | `index.html:420-425`, `index.html:609-617`, `index.html:619-634` |
| `setInterval` / `setTimeout` / clear | 100 ms tick、900 ms 標題閃爍、9 s toast 隱藏 | `index.html:518-522`, `index.html:573-577`, `index.html:588-590`, `index.html:629-632` |
| DOM / `dataset` / 事件 | id、`data-mode`、`click`、`change`、`submit`、`visibilitychange` | `index.html:429-449`, `index.html:697-706`, `index.html:790-828` |
| `document.title` | 執行中的狀態文字；完成時閃爍；預設標題 | `index.html:416`, `index.html:505-527` |
| WebAudio（`AudioContext`/`webkitAudioContext`） | 合成的完成提示音；可能不存在或被靜默封鎖 | `index.html:528-558` |

檔案中不存在 `fetch`/`XMLHttpRequest`，沒有 cookie、外部 URL、iframe/postMessage，沒有
web worker，也沒有伺服器 API（經原始碼檢查驗證於 2026-12-19）。
`file://` 與任何靜態主機是唯二入口表面：`index.html`。

## 4. 內部回呼契約

`showToast(msg, action)` 接受選用的 `{ label, fn }` 物件；動作按鈕
隱藏 toast 然後呼叫 `fn`（`index.html:561-585`）。這是唯一的回呼
介面；其唯一正式用途是 finish 的「標記完成」動作
（`index.html:675-685`）。

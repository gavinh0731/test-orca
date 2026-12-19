---
type: component
title: 計時器引擎
description: 倒數、專注/休息模式狀態、完成交接、圓環與標題更新。
cluster: runtime
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# 計時器引擎

`index.html` 中的 Pomodoro 倒數與專注/休息狀態機；IIFE 中不存在其專屬
檔案或類別。

## 為何如此設計

單一可變的 `mode` + `remainingMs` + 絕對 `endAt` 讓計時器在背景分頁
interval 節流下仍能存活：每次 tick 都依 `endAt` 以 `Date.now()`
重新計算剩餘時間（`index.html:609-617`），而非遞減計數器。
單一 `finish()` 匯集兩種模式交接、持久化與 UI 副作用
（`index.html:658-695`）。

## 形狀

- 常數：`FOCUS_MS = 25 * 60 * 1000`、`BREAK_MS = 5 * 60 * 1000`、`RING_C`
  （`index.html:414-418`）。
- 狀態變數：`mode`、`remainingMs`、`endAt`、`timerId`、`running`、標題閃爍變數
  （`index.html:476-484`）；`totalMs()` 與 `fmt()`（`index.html:486-493`）。
- 控制函式：`stopTimer`、`updateUI`、`tick`、`startPause`、`setMode`、`reset`、
  `skip`、`finish`（`index.html:588-695`）；click 繫結與
  `visibilitychange` 重新同步（`index.html:697-706`）。
- 標題/閃爍：`updateTitle`、`startFlash`、`stopFlash`（`index.html:505-527`）。
- 它寫入的圓環/時間 DOM：`timeText`、`statusText`、`ringProgress`、`toggleBtn`、
  模式按鈕（`index.html:359-378`，引用 `index.html:429-449`）。

## 連接關係

- **使用：** [todo-list](todo-list.md)（`getTask`、`state.tasks`、`renderTasks`）、
  [persistence](persistence.md)（`saveState`）、[audio-cue](audio-cue.md)
  （`playFinishSound`）、[toast](toast.md)（`showToast`）、[ui-shell](ui-shell.md)（DOM id
  與 `body[data-mode]`）。
- **看似相關但並非：** toast 的「標記完成」動作在 `finish()` 中建立，
  但直接變更待辦項目而非呼叫 `handleTaskAction`
  （`index.html:675-685`）；倒數不被持久化（僅 `focusCount` 被保存）。

## 若你變更此項

- **影響：** `finish()` 順序影響 [persistence](persistence.md)、
  [todo-list](todo-list.md)、[audio-cue](audio-cue.md)、[toast](toast.md) 與標題
  閃爍；變更 `FOCUS_MS`/`BREAK_MS` 也會影響
  [ui-shell](ui-shell.md) 的靜態提示文字（`index.html:347`）與驗證清單的 smoke 檢查；
  變更 `setMode()` 會影響 [ui-shell](ui-shell.md) 的 `body[data-mode]` 主題契約
  （`index.html:641`）。
- **不影響：** [audio-cue](audio-cue.md) 的振盪器內部、
  [persistence](persistence.md) 的儲存鍵格式、待辦新增/刪除處理常式，或
  系統地圖的持久化 schema 卡片，除非 `focusCount` 語意改變。

## 表面

| 表面 | 角色 |
|---|---|
| `toggleBtn`, `resetBtn`, `skipBtn`, 模式按鈕 | 寫入（使用者輸入） |
| `timeText`, `statusText`, `ringProgress`, 標題 | 寫入（顯示） |
| `document.title` | 寫入（倒數 + 閃爍） |
| `visibilitychange` | 讀取（tick 修正） |

## 參見

- 原始碼：`index.html:414-418`、`index.html:476-527`、`index.html:588-706`
- 流程：[focus-session](../processes/focus-session.md)

---
type: component
title: Toast
description: 單一過渡訊息列，具選用動作按鈕與 9 秒自動隱藏。
cluster: ui
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# Toast

單一過渡訊息列（`#toast`），可攜帶一個動作按鈕，由計時器完成事件使用
（`index.html:561-585`，標記 `index.html:404-408`，CSS
`index.html:288-326`）。

## 為何如此設計

單一全域 toast 元素與 `toastCallback` 重用同一 DOM 節點與計時器，
而非堆疊通知（`index.html:561-579`）。`showToast(msg, action)` 儲存
回呼並顯示動作按鈕；按鈕點擊先隱藏 toast，再
呼叫儲存的回呼（`index.html:580-585`）。自動隱藏為 9000 ms
（`index.html:573`）。

## 形狀

- DOM：`#toast`、`#toastMsg`、`#toastAction`、`#toastClose`
  （`index.html:404-408`；引用 `index.html:446-449`）。
- 函式：`showToast(msg, action)`、`hideToast()`（`index.html:561-579`）。
- 監聽器：關閉按鈕、動作按鈕（`index.html:580-585`）。
- 呼叫者：計時器 `finish()` 顯示帶選用「標記完成」動作的專注結果，或不帶
  動作的休息結束訊息（`index.html:671-693`）。

## 連接關係

- **被使用於：** [timer-engine](timer-engine.md)（`finish()` 呼叫 `showToast`）。
- **使用：** 透過動作回呼間接使用 [todo-list](todo-list.md)，該回呼
  設定 `doneTask.done = true`、儲存並重新渲染（`index.html:675-684`）。
- **樣式/標記在：** [ui-shell](ui-shell.md)。

## 若你變更此項

- **影響：** [timer-engine](timer-engine.md) 的完成訊息/動作接線；
  僅在動作效果改變時影響 [todo-list](todo-list.md)；驗證檢查
  `FINISH-01/02`；`INTERFACES.md` DOM id。
- **不影響：** [persistence](persistence.md) schema、[audio-cue](audio-cue.md)、
  計時器倒數數學。

## 表面

| 表面 | 角色 |
|---|---|
| `#toastAction` 點擊 | 透過動作回呼寫入 |
| `#toastClose` 點擊 | 隱藏 toast |
| `showToast(msg, action)` | 進入此元件的唯一 API |

## 參見

- 原始碼：`index.html:561-585`

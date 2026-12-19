---
type: component
title: 待辦清單
description: 今日待辦項目、目前項目選擇、渲染、統計與動作。
cluster: data-ui
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# 待辦清單

`state.tasks[]` 中保存的今日待辦項目清單加上 `state.currentId`，以及
`index.html` 中渲染與變更它們的函式；此處的 "task" 指待辦項目，
不是 ICM `TASK-###`。

## 為何如此設計

清單在每次變更時由純陣列渲染（`renderTasks` 重建
`<ul>` 並以 `textContent` 重新填入使用者文字，`index.html:735-770`）。在
`#taskList` 上的事件委派（`data-action`）讓監聽器在完整重新渲染間保持穩定
（`index.html:790-810`）。項目是純物件
`{ id, text, done, tomatoes }`（`index.html:816`）。

## 形狀

- 項目物件：`id` 來自 `newId()`、`text`、`done`、`tomatoes`（`index.html:709-718`、
  `index.html:816`）；`currentId` 參照一個項目 id 或 null。
- 渲染：`renderFocusCount`、`renderCurrent`、`renderTasks`
  （`index.html:720-770`）；統計/空狀態/清除按鈕狀態在 `renderTasks` 中設定。
- 動作：`handleTaskAction`（目前/刪除）、核取方塊 `change`（完成）、`addForm`
  提交（新增）、`clearDoneBtn`（`index.html:772-828`）。
- DOM/CSS：待辦面板標記 `index.html:382-399`、任務項目 CSS `index.html:199-286`。

## 連接關係

- **使用：** [persistence](persistence.md)（每次變更後 `saveState`）、
  [ui-shell](ui-shell.md)（標記/CSS id）。
- **被使用於：** [timer-engine](timer-engine.md)（`getTask`、`currentId`、`tomatoes`
  遞增、來自 `finish()` 的 `renderTasks`、`renderFocusCount`）。
- **看似相關但並非：** `finish()` 中的 toast 動作設定 `task.done = true`
  並重新渲染，而不經過此元件的動作處理常式
  （`index.html:679-684`）。

## 若你變更此項

- **影響：** 項目欄位變更時影響 [persistence](persistence.md) 形狀/舊資料相容性；
  項目身分/完成語意變更時影響 [timer-engine](timer-engine.md) 的 `currentTask` 顯示、
  番茄遞增與完成 toast；僅在「標記完成」動作契約改變時影響
  [toast](toast.md)；驗證檢查 `TODO-01..03`、`PERSIST-*`。
- **不影響：** [timer-engine](timer-engine.md) 的倒數數學、[persistence](persistence.md) 的儲存鍵
  格式、[audio-cue](audio-cue.md)，或 toast CSS。

## 表面

| 表面 | 角色 |
|---|---|
| `#taskList` 點擊/變更事件 | 透過委派讀/寫 |
| `#taskInput`, `#addForm` | 寫入新項目 |
| `#clearDoneBtn` | 寫入移除已完成項目 |
| `#statsText`, `#emptyState`, `#currentTask`, `#focusCount` | 顯示寫入 |

## 參見

- 原始碼：`index.html:709-833`
- 流程：[task-lifecycle](../processes/task-lifecycle.md)

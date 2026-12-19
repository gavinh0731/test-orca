---
type: process
title: 任務生命週期
description: 新增、選擇、切換、刪除與清除今日待辦項目，每次變更後重新渲染並儲存。
status: verified
verified: 2026-12-19
commit: 29049e7
consumes: [../COMPONENTS/todo-list.md, ../COMPONENTS/ui-shell.md]
produces: [../COMPONENTS/persistence.md]
---

# 任務生命週期

今日待辦項目（`state.tasks`、`state.currentId`）的 CRUD + 選擇循環。

## 輸入 -> 動態 -> 輸出

使用者在新增表單、清單動作或清除按鈕上的輸入變更 `state.tasks` /
`currentId`；動態是處理常式 -> 變更 -> `saveState()` -> `renderTasks()`；
輸出是重建的清單與統計、已儲存快照與更新的目前任務顯示。

## 為何如此設計

從狀態完整重新渲染讓 DOM 成為單一陣列的純投影
（`index.html:735-770`）；事件委派在重新渲染後仍存活
（`index.html:790-810`）。每次變更立即呼叫 `saveState()`，因此重新載入
絕不會遺失編輯（`index.html:471-473`）。

## 步驟

1. 新增：提交處理常式修剪 `#taskInput`、推入 `{id,newId(), text, done:false,
   tomatoes:0}`、清除輸入、儲存、重新渲染（`index.html:812-821`、`index.html:816`）。
2. 選擇目前：播放按鈕將 `state.currentId` 切換為項目 id 或 null、儲存、
   重新渲染；`renderCurrent()` 顯示標題或自由專注提示
   （`index.html:772-777`、`index.html:724-733`）。
3. 切換完成：核取方塊 change 翻轉 `done`、儲存、重新渲染（`index.html:799-810`）。
4. 刪除：過濾掉項目 id；若 `currentId` 指向該項目則清除；儲存；重新渲染
   （`index.html:778-782`）。
5. 清除完成：保留未完成項目；若其項目被移除則清除 `currentId`；儲存；
   重新渲染（`index.html:823-828`）。
6. 渲染：統計與空狀態可見性；清單項目標記使用 `innerHTML` 建立
   結構與固定 `data-action` 值，並以 `textContent` 放置使用者文字
   （`index.html:735-770`）。

## 若你變更此項

- **影響：** [todo-list](../COMPONENTS/todo-list.md)、[persistence](../COMPONENTS/persistence.md)
  （已儲存形狀）、[timer-engine](../COMPONENTS/timer-engine.md)（`currentId` 目前
  項目與 `tomatoes`）、驗證 `TODO-01..03`、`PERSIST-01..03`。
- **不影響：** [audio-cue](../COMPONENTS/audio-cue.md)、倒數數學。

## 表面

| 表面 | 角色 |
|---|---|
| `#addForm`, `#taskInput` | 新增項目 |
| `#taskList` 點擊/變更 | 選擇/刪除/切換 |
| `#clearDoneBtn` | 移除已完成項目 |

## 參見

- 元件：[todo-list](../COMPONENTS/todo-list.md)、
  [persistence](../COMPONENTS/persistence.md)
- 原始碼：`index.html:709-833`

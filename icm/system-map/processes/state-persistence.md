---
type: process
title: 狀態持久化
description: 啟動時載入當日快照、在記憶體中變更、每次寫入後儲存，重新載入會重啟當日檢視。
status: verified
verified: 2026-12-19
commit: 29049e7
consumes: [../COMPONENTS/persistence.md]
produces: [../COMPONENTS/timer-engine.md, ../COMPONENTS/todo-list.md]
---

# 狀態持久化

每日 localStorage 快照的頁面啟動載入與寫穿式儲存循環。

## 輸入 -> 動態 -> 輸出

頁面載入讀取 `localStorage['pomodoro-day-<today>']`；動態是守護式 JSON
解析 + 預設值；輸出是待辦與計時器元件使用的記憶體 `state`，
且每次後續變更都將整個狀態寫回。

## 為何如此設計

日鍵在啟動時計算一次（`STORAGE_KEY`，`index.html:426`），因此頁面的
「今天」在重新載入前不會於午夜改變。`loadState()` 僅信任
`Array.isArray(parsed.tasks)`，否則回退為空
（`index.html:455-470`）；`saveState()` 吞掉配額/拒絕錯誤
（`index.html:471-473`）。沒有跨分頁同步。

## 步驟

1. 啟動計算 `todayKey()`（`index.html:420-426`）與 `state = loadState()`
   （`index.html:475`）。
2. `loadState()` 解析 JSON，將 `currentId` 正規化為字串或 null、
   `focusCount` 為數字，否則回傳空預設值（`index.html:455-470`）。
3. 待辦/計時器的變更呼叫 `saveState()`（`index.html:471-473`），例如新增/切換/
   刪除/清除（`index.html:772-828`）、finish 遞增（`index.html:664-668`）與
   toast 標記完成動作（`index.html:679-684`）。
4. 初始渲染在啟動時從已載入狀態執行（`index.html:830-834`）。
5. 重新載入對同一本地日重複步驟 1；新的一天使用新鍵。

## 若你變更此項

- **影響：** [persistence](../COMPONENTS/persistence.md)、[todo-list](../COMPONENTS/todo-list.md)、
  [timer-engine](../COMPONENTS/timer-engine.md)（`focusCount`）、與舊儲存值的向後相容性、
  驗證 `PERSIST-*`、`DAY-01`。
- **不影響：** 記憶體倒數變數（`mode`、`remainingMs`、`endAt`），
  因為它們不被持久化；toast/音效內部。

## 表面

| 表面 | 角色 |
|---|---|
| 瀏覽器 localStorage | 持久化快照 |
| 載入/儲存函式 | 唯一讀/寫路徑 |

## 參見

- 元件：[persistence](../COMPONENTS/persistence.md)、
  [todo-list](../COMPONENTS/todo-list.md)、[timer-engine](../COMPONENTS/timer-engine.md)
- 原始碼：`index.html:420-475`、`index.html:830-834`

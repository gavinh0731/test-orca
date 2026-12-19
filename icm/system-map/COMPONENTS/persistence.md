---
type: component
title: 持久化
description: 以本地日期為鍵的每日 localStorage 快照，具守護式載入與盡力儲存。
cluster: data
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# 持久化

唯一持久狀態：每個本地日曆日一份 `localStorage` JSON 快照，存於
`pomodoro-day-YYYY-MM-DD`（`index.html:420-426`、`index.html:455-473`）。

## 為何如此設計

儲存鍵在頁面載入時依本地日期計算一次；快照保存
`{ tasks, currentId, focusCount }`（`index.html:455-475`）。載入容忍缺少
或損壞的 JSON，且僅要求 `Array.isArray(parsed.tasks)`
（`index.html:455-470`）；儲存為盡力而為並吞掉配額錯誤
（`index.html:471-473`）。這讓應用程式可安全從 `file://` 開啟而無需
後端，代價是固定的日範圍與跨分頁的最後寫入者勝出行為。

## 形狀

- 鍵：`'pomodoro-day-' + todayKey()`，其中 `todayKey()` 格式化本地 `YYYY-MM-DD`
  （`index.html:420-426`）。
- 載入：`loadState()` 在缺少/無效資料時回傳預設 `{tasks: [], currentId: null, focusCount: 0}`
  （`index.html:455-470`）。
- 儲存：`saveState()` 寫入 `JSON.stringify(state)`（`index.html:471-473`）。
- 執行期狀態：`state` 由 `loadState()` 初始化（`index.html:475`）。
- *不*儲存的內容：`mode`、`remainingMs`、`endAt`、`running` — 重新載入會讓
  計時器以專注 `25:00` 重新開始，但保留任務/目前項目/專注次數。

## 連接關係

- **使用：** 瀏覽器 `localStorage`；`todayKey()`/`Date`。
- **被使用於：** [todo-list](todo-list.md)（所有變更呼叫 `saveState`）、
  [timer-engine](timer-engine.md)（`finish()` 遞增 `focusCount` 並儲存，
  `index.html:664-668`）、初始化 `index.html:830-834`。

## 若你變更此項

- **影響：** 每個既有使用者的已儲存資料（舊鍵/形狀）；[todo-list](todo-list.md)
  的欄位相容性；[timer-engine](timer-engine.md) 的 `focusCount`；
  `INTERFACES.md`；驗證 `PERSIST-01..03`、`DAY-01`；跨分頁行為（不存在
  `storage` 監聽器）。
- **不影響：** [audio-cue](audio-cue.md)、[toast](toast.md)，或計時器
  倒數數學，除非你也變更 `state` 的初始化方式。

## 表面

| 表面 | 角色 |
|---|---|
| `window.localStorage['pomodoro-day-YYYY-MM-DD']` | 讀/寫 JSON 快照 |
| 本地系統日期 | 決定每次頁面載入的鍵 |
| 共用來源的瀏覽器分頁 | 未同步的寫入者（最後寫入勝出） |

## 參見

- 原始碼：`index.html:420-426`、`index.html:455-475`、`index.html:830-834`
- 流程：[state-persistence](../processes/state-persistence.md)

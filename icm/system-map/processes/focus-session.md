---
type: process
title: 專注工作階段
description: 從開始/暫停經過 tick 到完成的單次倒數、休息交接與標題/音效/toast 副作用。
status: verified
verified: 2026-12-19
commit: 29049e7
consumes: [../COMPONENTS/timer-engine.md, ../COMPONENTS/audio-cue.md]
produces: [../COMPONENTS/todo-list.md, ../COMPONENTS/persistence.md, ../COMPONENTS/toast.md]
---

# 專注工作階段

單次倒數執行：開始或恢復模式、依真實時鐘 tick，並在歸零時
交接至另一模式並產生副作用。

## 輸入 -> 動態 -> 輸出

使用者點擊計時器狀態上的開始/暫停/重設/略過或模式按鈕
（`mode`、`remainingMs`、`endAt`、`running`）；動態是以時間戳為錨的 ticking 與
`finish()` 分支；輸出是更新的顯示/標題、記錄的專注次數/番茄、
提示音、toast 與切換後的待命模式。

## 為何如此設計

背景分頁中的 interval 會被節流，因此真實來源是 `endAt`，每次
tick 重新計算 `remainingMs = endAt - Date.now()`；`visibilitychange` 在返回時強制
立即 tick（`index.html:609-617`、`index.html:703-706`）。`finish()`
以 `setMode` 切換至下一模式的待命狀態而非自動開始，讓使用者
保有控制權（`index.html:686-690`）。

## 步驟

1. `startPause()`：開始時確保音效、必要時重設、設定
   `endAt = Date.now() + remainingMs`、啟動 100 ms interval；暫停時計算
   剩餘並清除 interval（`index.html:619-634`）。
2. `tick()`：從 `endAt` 減去現在時間；若 `<= 0` 呼叫 `finish()`；否則
   `updateUI()` 重繪時間、圓環與標題（`index.html:592-617`）。
3. `finish()` 專注分支：`playFinishSound()`；`focusCount += 1`；若存在目前待辦
   項目則遞增其 `tomatoes`；儲存狀態；重新渲染待辦；建立 toast 與選用
   「標記完成」動作；`setMode('break')`；閃爍標題；`showToast`（`index.html:658-688`）。
4. `finish()` 休息分支：`setMode('focus')`、閃爍標題、顯示休息結束 toast
   （`index.html:690-693`）。
5. `setMode()` 清除計時器、停止閃爍、設定 `mode` 與 `body.dataset.mode`、
   重設 `remainingMs = totalMs()`、更新 UI（`index.html:636-644`）。
6. `reset()` 與 `skip()` 是圍繞相同函式的捷徑
   （`index.html:646-656`）。

## 若你變更此項

- **影響：** timer-engine、persistence（`focusCount` 與任務 `tomatoes` 被儲存）、
  todo-list（渲染/目前項目）、audio-cue、toast、timer-engine 內的標題閃爍、
  ui-shell 主題；驗證 `SMOKE-02/03`、`FINISH-01/02`、`TITLE-01`、`AUDIO-01`。
- **不影響：** 任務新增/選擇/刪除處理常式、儲存鍵/日方案、CSS 版面。

## 表面

| 表面 | 角色 |
|---|---|
| 計時器按鈕 | 開始/停止流程 |
| `visibilitychange` | 觸發補上的 tick |
| `#toastAction` | 來自完成的選用標記完成回呼 |

## 參見

- 元件：[timer-engine](../COMPONENTS/timer-engine.md)、
  [todo-list](../COMPONENTS/todo-list.md)、[persistence](../COMPONENTS/persistence.md)、
  [audio-cue](../COMPONENTS/audio-cue.md)、[toast](../COMPONENTS/toast.md)
- 原始碼：`index.html:588-706`

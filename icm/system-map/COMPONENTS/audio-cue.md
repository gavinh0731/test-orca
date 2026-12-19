---
type: component
title: 音效提示
description: 延遲建立的 WebAudio context 與合成的三音完成提示音；無外部檔案。
cluster: audio
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# 音效提示

一個小型 WebAudio 合成器，在專注或休息工作階段結束時播放三音提示音
（`index.html:528-558`），不使用音訊檔案或網路請求。

## 為何如此設計

`ensureAudio()` 延遲建立/恢復 `AudioContext`，並由使用者手勢路徑
（`startPause`）與完成時呼叫，因此遵守瀏覽器自動播放政策，且缺少
AudioContext 時被靜默容忍（`index.html:531-539`、`index.html:625`）。
`playFinishSound()` 排程三個正弦振盪器與短增益包絡
（`index.html:540-558`）。

## 形狀

- `audioCtx` 模組作用域，延遲建立（`index.html:528-530`）。
- `ensureAudio()` 嘗試 `AudioContext || webkitAudioContext`，恢復被暫停的 context
  （`index.html:531-539`）。
- `playFinishSound()` 使用音符 `[880, 880, 1174.66]`、0.22s 間距、增益斜坡至
  0.25，停止每個振盪器（`index.html:540-558`）。

## 連接關係

- **被使用於：** [timer-engine](timer-engine.md) — `startPause()` 呼叫 `ensureAudio()`
  （`index.html:625`），`finish()` 呼叫 `playFinishSound()`（`index.html:661`）。
- **看似相關但並非：** 沒有音訊元素、沒有檔案資源、沒有 UI 控制項。

## 若你變更此項

- **影響：** 若重新命名/移除函式，影響 [timer-engine](timer-engine.md) 的 finish 路徑；
  瀏覽器自動播放行為；驗證 `AUDIO-01`；`DEPENDENCIES.md`
  外部 WebAudio 表面。
- **不影響：** [persistence](persistence.md)、[todo-list](todo-list.md)、
  [toast](toast.md)、[ui-shell](ui-shell.md) 的版面/CSS。

## 表面

| 表面 | 角色 |
|---|---|
| `window.AudioContext` / `webkitAudioContext` | 瀏覽器能力 |
| `startPause`, `finish` 呼叫者 | 唯一呼叫點 |

## 參見

- 原始碼：`index.html:528-558`、`index.html:625`、`index.html:661`

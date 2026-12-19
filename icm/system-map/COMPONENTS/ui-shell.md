---
type: component
title: UI 外殼
description: 靜態 HTML/CSS 外殼、主題變數與模式屬性、響應式版面、DOM id、日期標頭。
cluster: ui
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# UI 外殼

圍繞兩個面板的靜態頁面：CSS 自訂屬性與 `body[data-mode]`
主題（`index.html:8-23`、`index.html:337`）、版面/響應式 CSS
（`index.html:36-335`）、腳本所需的元素 id（`index.html:339-408`），以及
日期標頭渲染器（`index.html:496-502`）。

## 為何如此設計

所有內容都在單一 HTML 檔案中，沒有元件或資源；腳本依
固定 id 觸及 DOM（`index.html:429-449`），並透過設定 `document.body.dataset.mode`
切換主題（`index.html:641`，初始 `index.html:831`）。CSS 變數為專注與休息變更強調色
（`index.html:8-23`）。在 `max-width: 820px` 時雙欄格線
收合為單欄（`index.html:329-335`）。

## 形狀

- 主題 token：`:root` 變數與 `body[data-mode="break"]` 覆寫
  （`index.html:8-23`）。
- 面板/標記：標頭/日期（`index.html:339-348`）、專注面板
  （`index.html:353-379`）、待辦面板（`index.html:382-399`）、toast 標記
  （`index.html:404-408`）、腳本容器（`index.html:410-835`）。
- 日期標頭：`#dateText` 中的本地日期 + 星期文字（`index.html:496-502`）。
- 靜態提示寫著「專注 25 分鐘 · 休息 5 分鐘」（`index.html:347`）— 手動耦合
  至 `FOCUS_MS`/`BREAK_MS`。

## 連接關係

- **標記供：** [timer-engine](timer-engine.md)、[todo-list](todo-list.md)、
  [toast](toast.md)。
- **看似相關但並非：** CSS 類別/id 不是私有的；變更
  `index.html:429-449` 中使用的 id 會在載入時破壞腳本。

## 若你變更此項

- **影響：** 每個讀取變更後 `id`、`data-mode` 或共用類別的元件；
  變更 `body[data-mode]`/圓環樣式時影響 [timer-engine](timer-engine.md)；
  變更其標記/CSS 時影響 [todo-list](todo-list.md) 與 [toast](toast.md)；
  驗證 `THEME-01`、`SMOKE-*`。
- **不影響：** [persistence](persistence.md) 或 [audio-cue](audio-cue.md)，除非
  其 id/名稱被移除；僅變更顏色時的 JS 狀態邏輯。

## 表面

| 表面 | 角色 |
|---|---|
| HTML 中的 DOM id | 啟動時由腳本讀取 |
| `body[data-mode]` | 由 CSS 讀取，由計時器 `setMode` 寫入 |
| 視口斷點 820px | 響應式版面 |

## 參見

- 原始碼：`index.html:1-408`、`index.html:496-502`

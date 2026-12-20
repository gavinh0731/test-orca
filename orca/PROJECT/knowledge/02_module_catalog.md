# 02_module_catalog.md — 模組目錄

> 索引：架構總覽詳見 `01_system_architecture.md`；模組依賴詳見 `03_dependency_map.md`；資料流詳見 `04_data_flow.md`。
>
> 說明：本專案為單檔應用，所有模組皆位於 `index.html` 同一 `<script>` IIFE 內，無獨立檔案，亦無 npm 套件。下表以「邏輯模組」為單位，標註在 `index.html` 中的行範圍。

| # | 模組名稱 | 職責 | 檔案位置 (index.html) | 對外輸入 | 對外輸出 | 依賴模組 |
|---|----------|------|----------------------|----------|----------|----------|
| M1 | 常數與鍵值 | 定義計時長度、儲存鍵名、環狀半徑與周長 | 414-425 | — | 供計時與儲存模組使用的常數 | — |
| M2 | DOM 參考 | 快取所有 DOM 元素 reference | 428-449 | — | 供所有視圖與事件模組使用的 DOM 指標 | — |
| M3 | 狀態管理 | 維護 `state`，定義 `totalMs()`、`fmt()` | 475-486 | — | `state` 物件與時間格式化函式 | M1 |
| M4 | 持久化 | `loadState()` / `saveState()` 讀寫 localStorage | 455-473 | localStorage (鍵: `pomodoro-day-YYYY-MM-DD`) | 還原或寫入 `state` | M3 (state 結構) |
| M5 | 日期渲染 | 寫入頁面日期與星期 | 496-502 | — | DOM (`dateText`) | — |
| M6 | 計時引擎 | 開始/暫停/重置/跳過/結束、模式切換、時間到處理 | 587-695 | 使用者按鈕、`visibilitychange` | 變更 `remainingMs`/`running`/`mode`，觸發 `finish()` | M1, M3, M7, M8, M9 |
| M7 | 視圖渲染 | 更新時間顯示、進度環、按鈕文字、標題、模式按鈕狀態 | 505-527, 592-607 | `remainingMs`/`mode`/`running` | DOM 更新 | M2, M3 |
| M8 | 音效模組 | Web Audio API 合成三個音節結束提示音 | 530-558 | `finish()` 呼叫 | 播放聲音 (靜默失敗不中斷) | — |
| M9 | 吐司模組 | 顯示臨時訊息，支援動作按鈕與自動隱藏 (9 秒) | 560-585 | `finish()` / 其他模組呼叫 | DOM (`#toast`) | M2 |
| M10 | 任務 CRUD | 新增/切換完成/刪除/設為當前/清除已完成 | 708-718, 772-788, 790-810, 823-828 | 使用者表單與按鈕事件 | 變更 `state.tasks` / `currentId` / `focusCount` | M3, M4, M11 |
| M11 | 清單渲染 | `renderTasks()` / `renderCurrent()` / `renderFocusCount()`，產生任務 LI DOM | 720-770 | `state` | DOM (`#taskList`, `#currentTask`, `#focusCount`, `#statsText`) | M2, M3 |
| M12 | 新增表單 | 監聽 `#addForm` submit，建立新任務並渲染 | 812-821 | 使用者輸入文字 | `state.tasks` 新增一項 | M10, M11 |
| M13 | 初始化 | 啟動首次渲染與計時 UI | 830-834 | — | 執行 `renderTasks()`/`renderFocusCount()`/`updateUI()` | M3, M4, M7, M11 |

## 7. 給 Planner 的查閱方式

- 需要知道「某功能在哪裡改」：對照上表模組名稱 → 行範圍，直接在 `index.html` 定位。
- 需要知道「某模組呼叫誰」：參見 `03_dependency_map.md`。
- 需要知道「資料如何流動」：參見 `04_data_flow.md`。

## 8. 未能確認的資訊

- 無模組化拆分計畫 (全部在單一檔案)，未來若拆分模組，本表需重新編製。

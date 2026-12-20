# 00_project_overview.md — 專案總覽

> 索引：本文件為知識庫入口。模組詳見 `02_module_catalog.md`、架構詳見 `01_system_architecture.md`、依賴詳見 `03_dependency_map.md`、資料流詳見 `04_data_flow.md`、限制詳見 `05_technical_constraints.md`。

## 1. 基本資訊

| 項目 | 內容 |
|------|------|
| 專案名稱 | 番茄鍾 · 今日待辦 (Pomodoro Timer + Todo) |
| 類型 | 單檔靜態客端 Web 應用 |
| 主要入口 | `index.html` (HTML + CSS + JS 內嵌於同一檔案) |
| 檔案總數 | 3 (`AGENTS.md`, `index.html`, `LICENSE`) |
| 授權 | MIT License (Copyright 2026 gavinh0731) |
| 目前分支 | `test` (對應 `origin/test`) |
| 建置工具 | 無 (純靜態，無 `package.json`、無建置步驟) |
| 後端 / API | 無 (純前端) |

## 2. 系統用途

一個瀏覽器端的番茄鍾與待辦清單，核心功能：
- 專注/休息兩種模式計時 (專注 25 分鐘、休息 5 分鐘)
- 環狀進度條顯示剩餘時間
- 待辦清單：新增、切換完成狀態、設為當前任務、刪除、清除已完成
- 番茄鐘計數 (🍅)，專注完成後自動記錄至當前任務
- 以 localStorage 依日期儲存狀態 (`pomodoro-day-YYYY-MM-DD`)，重整頁面不遺失

## 3. 程式碼與設計慣例 (摘錄自實際程式碼)

- 全檔以 IIFE 包裹：`(function () { 'use strict'; ... })();`
- 變數宣告使用 `var`，未採用 ES module
- CSS 使用 `:root` 變數 (`--accent`, `--bg`, `--card` 等)
- 事件採用委派：`[data-action]` 屬性統一處理任務列表操作
- 使用者輸入文字一律以 `textContent` 寫入 DOM (避免 XSS)，未使用 `innerHTML` 處理使用者內容
- 音效以 Web Audio API 即時合成 (oscillator)，無外部音檔
- 響應式：螢幕寬度 ≤ 820px 切為單欄佈局

## 4. 未能確認的資訊

- 無建置流程與部署設定，無法確認正式上線管道
- 無測試檔、無 CI/CD 設定檔
- 無設計稿或需求規格文件 (除 `AGENTS.md` 語言規則外)

## 5. 給 Planner 的使用建議

讀取本文件即可取得專案範圍與技術基準，無需再瀏覽原始碼即可判斷：「此專案為單檔純前端應用，任何新功能皆須在 `index.html` 內以純前端 JS 實作，不涉及後端或建置工具。」

# 03_dependency_map.md — 依賴關係圖

> 索引：模組目錄詳見 `02_module_catalog.md`；架構詳見 `01_system_architecture.md`；資料流詳見 `04_data_flow.md`。

## 1. 外部依賴 (第三方套件)

| 類別 | 內容 | 狀態 |
|------|------|------|
| 套件管理 | `package.json` | 不存在 |
| CSS 框架 | Bootstrap / Tailwind 等 | 無，使用原生 CSS + `:root` 變數 |
| JS 框架 | React / Vue 等 | 無，純原生 JavaScript (IIFE) |
| 圖標字體 | Font Awesome 等 | 無，使用 Emoji / 純文字按鈕 |
| 音效檔 | mp3/wav 等 | 無，以 Web Audio API 即時合成 |

**結論：** 零外部依賴。可直接以瀏覽器開啟 `index.html` 執行，無需安裝或建置。

## 2. 模組內部依賴 (有向圖)

```
M1 常數與鍵值 ─────┐
M2 DOM 參考        │
M3 狀態管理 ───────┼──► M4 持久化 (state 結構)
                   │
M6 計時引擎 ──► M7 視圖渲染
M6 計時引擎 ──► M8 音效模組
M6 計時引擎 ──► M9 吐司模組
M6 計時引擎 ──► M3 (變更 focusCount/currentId)
M10 任務 CRUD ──► M3 (變更 state)
M10 任務 CRUD ──► M4 持久化 (saveState)
M10 任務 CRUD ──► M11 清單渲染 (renderTasks)
M11 清單渲染 ──► M2 (DOM 操作)
M12 新增表單 ──► M10 / M11
M13 初始化 ──► M3 / M4 / M7 / M11
```

依賴方向摘要：
- **底層**：M1、M2、M3 (無上層依賴，被多模組引用)
- **中層**：M4 (持久化)、M6 (計時引擎)
- **上層**：M7、M8、M9、M10、M11、M12 (視圖與互動)
- **入口**：M13 (初始化，調用下層)

## 3. 事件依賴 (DOM 事件來源 → 處理模組)

| 來源元素 | 事件 | 處理模組 |
|----------|------|----------|
| `#toggleBtn` | click | M6 (startPause) |
| `#resetBtn` | click | M6 (reset) |
| `#skipBtn` | click | M6 (skip) |
| `#modeFocusBtn` / `#modeBreakBtn` | click | M6 (setMode) |
| `#taskList` | click `[data-action=current/delete]` | M10 (handleTaskAction) |
| `#taskList` | change checkbox | M10 (toggle) |
| `#addForm` | submit | M12 (新增任務) |
| `#clearDoneBtn` | click | M10 (清除已完成) |
| `#toastClose` / toast action | click | M9 |
| `document` | visibilitychange | M6 (tick 校正) |

## 4. 儲存依賴

- 唯一持久化媒介：`localStorage`
- 鍵名格式：`pomodoro-day-YYYY-MM-DD`
- 值：JSON 序列化的 `state` (`{tasks, currentId, focusCount}`)
- 跨日隔離：每日新鍵，舊日資料保留但不再讀取

## 5. 給 Planner 的查閱方式

- 新增功能需碰觸哪些模組：從上表找相關模組，再依「依賴模組」欄確認連帶影響範圍。
- 修改計時邏輯：重點關注 M6，並檢查其呼叫的 M7/M8/M9 是否受影響。
- 修改儲存行為：僅涉及 M4，但 M10 所有異動皆會呼叫 `saveState()`。

## 6. 未能確認的資訊

- 無模組化重構計畫，若未來拆分檔案，依賴圖需重新繪製。

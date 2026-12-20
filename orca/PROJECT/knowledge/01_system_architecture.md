# 01_system_architecture.md — 系統架構

> 索引：模組職責詳見 `02_module_catalog.md`；模組依賴詳見 `03_dependency_map.md`；資料流詳見 `04_data_flow.md`。

## 1. 架構型別

單頁應用 (SPA，但無路由)、單檔、純客端、無狀態伺服器。所有邏輯與狀態皆在瀏覽器記憶體與 localStorage 中。

```
瀏覽器
└── index.html (單檔)
    ├── <style>        — 佈局、主題變數、響應式
    ├── <body>         — 兩欄佈局：左專注鐘 / 右待辦清單
    └── <script> (IIFE) — 全部應用邏輯 (計時、任務、儲存、音效、吐司)
```

## 2. 邏輯模組劃分 (全部位於 `index.html` 的 `<script>` IIFE 內)

| 模組 | 職責 | 檔案位置 (line) |
|------|------|-----------------|
| 常數與鍵值 | 計時長度、儲存鍵名、環狀半徑 | 414-425 |
| DOM 參考 | 快取所有 DOM 元素 | 428-449 |
| 狀態管理 | `state` (tasks/currentId/focusCount)、localStorage 讀寫 | 455-473, 475-484 |
| 計時引擎 | 剩餘時間、結束時間戳、執行/暫停、轉換模式、結束處理 | 587-695 |
| 視圖渲染 | 時間顯示、進度環、按鈕狀態、標題閃爍 | 505-527, 592-607 |
| 任務模組 | 新增/切換/刪除/設定當前/清除已完成、渲染清單 | 708-828 |
| 持久化 | `loadState` / `saveState` (localStorage，依日期鍵) | 455-473 |
| 音效模組 | Web Audio API 合成結束提示音 | 530-558 |
| 吐司模組 | 非同步訊息提示，支援動作按鈕 | 560-585 |
| 初始化 | 啟動渲染與計時 UI | 830-834 |

## 3. 狀態模型

`state` 物件結構：

```js
{
  tasks: [ { id: string, text: string, done: boolean, tomatoes: number } ],
  currentId: string | null,
  focusCount: number
}
```

- `tasks[]`：待辦項目，每項獨立 id (`Date.now().toString(36) + random`)
- `currentId`：目前指派給番茄鐘的任務 id (null 表示「自由專注」)
- `focusCount`：今日完成番茄鐘總數

儲存鍵：`pomodoro-day-` + `YYYY-MM-DD` (每日獨立鍵，跨日不共享)

## 4. 計時狀態機

模式 `mode` ∈ {`'focus'`, `'break'`}

- `FOCUS_MS = 25 * 60 * 1000`
- `BREAK_MS = 5 * 60 * 1000`

狀態變數：`remainingMs`, `endAt` (結束時間戳), `timerId`, `running` (boolean)

轉換：
- 開始/暫停 (`startPause`)：切換 `running`，建立或清除 `setInterval(tick, 100)`
- 時間到 (`finish`)：`running = false`，播放音效，模式互換 (`focus ↔ break`)，顯示吐司，專注完成則 `focusCount++` 並對當前任務 `tomatoes++`
- 重置 (`reset`)：停止計時，回復該模式總時長
- 跳過 (`skip`)：立即切換模式

分頁重新進前台時 (`visibilitychange`) 呼叫 `tick()` 以時間戳校正剩餘時間。

## 5. 既有文件與實際程式碼的差異

未發現與現有專案文件 (`AGENTS.md` 僅規定回覆使用繁體中文) 衝突。`index.html` 內容即為唯一事實來源。

## 6. 未能確認的資訊

- 無建置指令、無套件管理檔，故無法確認建置/部署流程
- 無自動化測試，無法確認回歸驗證方式

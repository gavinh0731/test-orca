# 程式碼標準

在提交 `29049e7`（2026-12-19）時於 `index.html` 觀察到的慣例。除非已核准架構
明確另有指示，變更會維持這些慣例。

## 結構

- 單一靜態檔案：`index.html` 包含 HTML、一個 `<style>` 區塊與一個內嵌
  `<script>` IIFE。除非 `architecture.md` 以具體理由核准，不要拆分或新增
  建置步驟／相依性。
- 沒有外部 CSS／JS／字型／圖片／網路呼叫；頁面必須可從 `file://`
  執行（`index.html:1-8`，腳本 `index.html:410-835`）。
- 腳本包在 `(function () { 'use strict'; ... })();` 中；將輔助函式保留在
  IIFE 內（`index.html:410-412`）。
- 使用現有的 `var` 與 `function` 風格；優先採用小型具名函式而非
  新抽象（`index.html:420-493`）。不使用未具名框架或工具函式庫。

## 命名與格式

- 2 空格縮排；分號；單引號 JS 字串（在 `index.html:410-835` 各處可見）。
  CSS 使用小寫屬性與分組區段註解。
- 函式為 camelCase 動詞（`updateUI`、`startPause`、`finish`、`renderTasks`）；
  DOM 參照快取於依 id 命名的變數（`timeText`、`taskList`）。
- UI 文字為繁體中文，符合現有標籤（`index.html:343-397`）；
  新增字串時維持訊息語氣一致。
- 常數位於 IIFE 頂端附近（`FOCUS_MS`、`BREAK_MS`、`DEFAULT_TITLE`、
  `RING_R`、`RING_C`；`index.html:414-418`）。

## DOM 與安全

- 依 `INTERFACES.md` 的固定 id 定址元素；未同時變更 HTML 與快取的參照，
  不得重新命名 id（`index.html:429-449`）。
- 以 `textContent` 插入使用者文字，絕不使用 `innerHTML`（`index.html:761-762`）。
  僅用於結構的 `innerHTML` 只能使用固定標記與內部產生的 id
  （`index.html:751-759`）。
- 保持 `#taskList` 中的 `data-action` 事件委派與 click/change
  處理器一致（`index.html:772-810`）。
- 跳脫／驗證任何進入標記的新字串；不要新增行內事件處理器
  屬性，也不要注入 URL。

## 狀態與持久化

- `state` 為 `{ tasks, currentId, focusCount }`；待辦項目為
  `{ id, text, done, tomatoes }`（`index.html:455-475`、`index.html:816`）。
- 將 `localStorage` 視為選用：防護 `getItem`／`JSON.parse`，為無效資料提供預設值，
  並捕捉儲存錯誤（`index.html:455-473`）。
- 維持已儲存任務的向後相容性；容忍缺少的選用欄位
  而非崩潰（`index.html:455-470`、`index.html:747-749`）。
- 不要在儲存中放置機密、token、個人資料或網路識別碼。

## 範圍紀律

- 為已認領任務做出最小且連貫的變更；不要重新格式化無關
  程式碼。
- 已變更的行為需要同一任務中更新對應的系統地圖卡片，或
  明確規劃的 `FIX` 任務；見 `system-map/CONTEXT.md` 更新協定。

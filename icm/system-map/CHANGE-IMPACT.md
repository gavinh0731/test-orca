# CHANGE-IMPACT - 若你變更 X，開啟這些並檢查這些

影響分析的入口。從變更的行為/行號開始，然後**僅**開啟
列出的卡片。每張卡片的「若你變更此項」擁有第一階影響清單；此
檔案將常見變更請求對應到卡片、要更新的地圖檔案，以及驗證檢查
ID（`pipeline/04_validation/references/manual-test-checklist.md`）。若索引與
卡片不一致，修正卡片。

變更後一律：重新驗證引用、更新驗證日期/提交、重建
`node _tools/index.mjs system-map/COMPONENTS system-map/processes`、若契約/邊/流程
移動則更新 `INTERFACES.md`/`DEPENDENCIES.md`/流程卡片，並執行
`node _tools/links.mjs`。當新元件或契約出現時，在此新增情境；
未知 => `NEEDS_ANALYSIS`，絕不假設。

## 1. 計時器時長、模式或次數（`FOCUS_MS`、`BREAK_MS`、`RING_*`）

- 開啟：[timer-engine](COMPONENTS/timer-engine.md)、[focus-session](processes/focus-session.md)、
  [ui-shell](COMPONENTS/ui-shell.md)（靜態提示 `index.html:347`、圓環 CSS）。
- 測試：`SMOKE-01`, `SMOKE-02`, `SMOKE-03`, `FINISH-01`, `FINISH-02`, `THEME-01`,
  `TITLE-01`。
- 更新地圖：timer-engine 形狀/影響、focus-session 步驟、ui-shell 靜態提示
  引用（若變更）；僅在持久化狀態語意改變時更新 `INTERFACES.md`。
- 不影響：儲存鍵/形狀、音效合成內部、任務新增/刪除。

## 2. `finish()` 行為或副作用順序

- 開啟：[timer-engine](COMPONENTS/timer-engine.md)、[focus-session](processes/focus-session.md)、
  [todo-list](COMPONENTS/todo-list.md)、[persistence](COMPONENTS/persistence.md)、
  [audio-cue](COMPONENTS/audio-cue.md)、[toast](COMPONENTS/toast.md)、
  [ui-shell](COMPONENTS/ui-shell.md)（標題/主題）。
- 測試：`FINISH-01`, `FINISH-02`, `TITLE-01`, `AUDIO-01`, `TODO-01`, `PERSIST-01`,
  `SMOKE-02`, `SMOKE-03`.
- 更新地圖：timer-engine 形狀/影響、focus-session 步驟、toast/todo-list 連接
  註記，若回呼變更則可能更新 `INTERFACES.md`。

## 3. 已儲存任務項目形狀或已儲存狀態（`state.tasks[]`、`currentId`、`focusCount`）

- 開啟：[persistence](COMPONENTS/persistence.md)、[state-persistence](processes/state-persistence.md)、
  [todo-list](COMPONENTS/todo-list.md)、[timer-engine](COMPONENTS/timer-engine.md)
  （`currentId`/`focusCount`/tomatoes）、`INTERFACES.md` §1。
- 測試：`TODO-01`, `TODO-02`, `TODO-03`, `PERSIST-01`, `PERSIST-02`, `PERSIST-03`,
  `FINISH-01`, `REG-01`。
- 更新地圖：todo-list 形狀、persistence 形狀/為何如此設計、state-persistence 步驟、
  `INTERFACES.md` 儲存 schema；為缺少欄位的回退新增驗證檢查。
- 相容性：舊的已儲存項目可能缺少新欄位；在 `loadState` 中正規化或
  容忍缺值；變更 `storage` 鍵需要遷移/回退（見 4）。

## 4. 儲存鍵、日界線或 `localStorage` 行為

- 開啟：[persistence](COMPONENTS/persistence.md)、[state-persistence](processes/state-persistence.md)、
  [todo-list](COMPONENTS/todo-list.md)、[timer-engine](COMPONENTS/timer-engine.md)
  （`focusCount` 於完成時儲存）、`INTERFACES.md` §1、`DEPENDENCIES.md`。
- 測試：`PERSIST-01`, `PERSIST-02`, `PERSIST-03`, `DAY-01`, `TODO-01`, `FINISH-01`.
- 更新地圖：persistence 卡片、state-persistence 步驟、`INTERFACES.md`、
  `DEPENDENCIES.md` 外部消費者註記。
- 相容性：若鍵變更，既有每日快照會變得不可見；在寫程式前於架構中定義
  回退/遷移。

## 5. Toast 標記、id、訊息或動作契約

- 開啟：[toast](COMPONENTS/toast.md)、[timer-engine](COMPONENTS/timer-engine.md)
  （`finish()` 呼叫者/動作）、[todo-list](COMPONENTS/todo-list.md)（動作效果）、
  [ui-shell](COMPONENTS/ui-shell.md)、`INTERFACES.md` §2/§4。
- 測試：`FINISH-01`, `FINISH-02`, `TODO-01`, `REG-01`.
- 更新地圖：toast 形狀/影響、ui-shell DOM 表格引用、`INTERFACES.md` id/動作。

## 6. 主題、版面、DOM id 或靜態標記/CSS

- 開啟：[ui-shell](COMPONENTS/ui-shell.md)、[timer-engine](COMPONENTS/timer-engine.md)
  （id/`data-mode`/圓環），以及任何所列 DOM 契約改變的卡片
  （[todo-list](COMPONENTS/todo-list.md)、[toast](COMPONENTS/toast.md)）、`INTERFACES.md` §2。
- 測試：`THEME-01`, `SMOKE-01`, `SMOKE-02`, `SMOKE-03`, `TODO-01`, `FINISH-01`.
- 更新地圖：ui-shell 形狀；每張引用變更 id 的卡片；`INTERFACES.md`。
- 註：id 在啟動時讀取一次（`index.html:429-449`）；重新命名需要在同一變更中
  同時更新 HTML 與腳本。

## 7. 待辦項目清單 DOM/動作或 `currentId` 語意

- 開啟：[todo-list](COMPONENTS/todo-list.md)、[task-lifecycle](processes/task-lifecycle.md)、
  [persistence](COMPONENTS/persistence.md)、[timer-engine](COMPONENTS/timer-engine.md)、
  [toast](COMPONENTS/toast.md)、[ui-shell](COMPONENTS/ui-shell.md)、`INTERFACES.md` §2。
- 測試：`TODO-01`, `TODO-02`, `TODO-03`, `PERSIST-01`, `PERSIST-03`, `FINISH-01`.
- 更新地圖：todo-list 形狀/影響、task-lifecycle 步驟、受影響的介面列。

## 8. 音效提示音

- 開啟：[audio-cue](COMPONENTS/audio-cue.md)、[timer-engine](COMPONENTS/timer-engine.md)
  （`startPause`/`finish` 呼叫點）、`DEPENDENCIES.md` 外部 WebAudio 列。
- 測試：`AUDIO-01`, `FINISH-01`, `FINISH-02`, `REG-01`.
- 更新地圖：audio-cue 形狀/影響、若行號改變則更新 timer-engine 呼叫引用。

## 此處沒有情境的變更

- 若變更新增元件/介面/流程，先從
  `_templates/component.md` / `_templates/process.md` 新增/延伸卡片，然後在此新增一節。
- 若無法判斷哪個元件擁有該行為，停止並在工作項目的 `architecture.md`
  記錄 `NEEDS_ANALYSIS`；勿從變更請求猜測。

# 04_data_flow.md — 資料流與主要呼叫流程

> 索引：模組目錄詳見 `02_module_catalog.md`；依賴詳見 `03_dependency_map.md`；架構詳見 `01_system_architecture.md`。

## 1. 資料模型摘要

```
state = {
  tasks: [ { id, text, done, tomatoes } ],
  currentId: string | null,
  focusCount: number
}
```

- `id`：`Date.now().toString(36) + Math.random().toString(36).slice(2,8)`
- 持久化：`localStorage['pomodoro-day-YYYY-MM-DD'] = JSON.stringify(state)`

## 2. 主要呼叫流程 (Token 精簡版)

### 流程 A — 新增待辦
```
使用者輸入文字 #addForm
    │ submit
    ▼
M12 新增表單 (event.preventDefault, 取 input 值)
    │
    ▼
state.tasks.push({id, text, done:false, tomatoes:0})
    │
    ▼
M4 saveState() → localStorage
    │
    ▼
M11 renderTasks() → 重繪 #taskList
    │
    ▼
M11 renderFocusCount() / renderCurrent() → 更新 #focusCount / #currentTask
    │
    ▼
taskInput.focus()
```

### 流程 B — 切換任務完成狀態 (checkbox)
```
#taskList change [data-action=toggle]
    │
    ▼
M10 handleTaskAction(task, 'toggle') → task.done = !task.done
    │
    ▼
M4 saveState()
    │
    ▼
M11 renderTasks()
```

### 流程 C — 設定/取消當前任務 (▶ / ● 按鈕)
```
#taskList click [data-action=current]
    │
    ▼
M10 handleTaskAction(task, 'current') → currentId = id 或 null
    │
    ▼
M4 saveState()
    │
    ▼
M11 renderTasks() / renderCurrent()
```

### 流程 D — 計時啟動 / 暫停 (▶ 開始 / ⏸ 暫停)
```
#toggleBtn click
    │
    ▼
M6 startPause()
    ├ running=true  → endAt = now + remainingMs, setInterval(tick,100)
    └ running=false → clearInterval(tick)
    │
    ▼
M7 updateUI() → 時間顯示、進度環、按鈕文字、標題
```

### 流程 E — 計時滴答與時間到 (tick / finish)
```
setInterval tick 每 100ms
    │ remainingMs = endAt - Date.now()
    │ remainingMs <= 0 ?
    ├ 否 ──► M7 updateUI() (更新時間與進度)
    └ 是 ──► M6 finish()
        │
        ├ running = false, clearInterval
        ├ M8 playFinishSound() (Web Audio 三音節)
        ├ mode == 'focus' ?
        │   ├ focusCount++, 當前任務 tomatoes++
        │   ├ M4 saveState()
        │   ├ M11 renderTasks() / renderFocusCount()
        │   ├ 吐司「專注完成」，選擇性「標記完成」動作 (M9)
        │   └ setMode('break') + 閃爍標題
        │
        └ mode == 'break' ?
            ├ setMode('focus') + 閃爍標題
            └ 吐司「休息結束」
        │
        ▼
        M7 updateUI()
```

### 流程 F — 模式切換 (專注 ↔ 休息)
```
#modeFocusBtn / #modeBreakBtn click, 或 finish() 內 setMode()
    │
    ▼
M6 setMode(nextMode)
    ├ stopTimer(), running=false
    ├ mode = nextMode, body.dataset.mode = nextMode
    ├ remainingMs = totalMs() (FOCUS_MS / BREAK_MS)
    └ M7 updateUI()
```

### 流程 G — 頁面載入與狀態還原
```
IIFE 執行
    │
    ▼
M4 loadState() → 從 localStorage 還原 state (或預設空狀態)
    │
    ▼
M3 state = 還回結果
    │
    ▼
M13 初始化 → renderTasks() / renderFocusCount() / updateUI()
```

### 流程 H — 分頁重新進前台 (visibilitychange)
```
document visibilitychange (not hidden && running)
    │
    ▼
M6 tick() → 以 endAt - now 校正 remainingMs，更新 UI
```

## 3. 關鍵不變式

- 所有對 `state` 的異動，隨即呼叫 `M4 saveState()` 再呼叫對應渲染函式。
- 使用者文字一律經 `textContent` 寫入，不進入 `innerHTML` (無 XSS 風險來源)。
- localStorage 鍵按日期分隔，跨日資料不互相讀取。

## 4. 給 Planner 的查閱方式

- 需要知道「某個使用者動作觸發了什麼」：對照「流程 A~H」找對應動作，即可看到涉及模組與呼叫順序。
- 需要知道「修改哪裡會影響儲存」：所有異動皆經 M4，且 M10 為主要異動入口。
- 需要知道「計時精度與觸發頻率」：`setInterval(tick, 100)`，以 `endAt - Date.now()` 校正，非累加。

## 5. 未能確認的資訊

- 無伺服器端資料流 (本專案無後端)。
- 無資料備份或匯出/匯入機制 (僅 localStorage)。

# Manual test checklist (baseline for Orca `index.html`)

There is no automated test harness in this repository. These are reproducible manual
checks for a desktop browser. Record browser, OS, step, expected and actual result in
`validation.md`; mark anything not executed `NOT TESTED`.

Run: open `index.html` in a browser (works from `file://`); open DevTools Console and
Network. For deterministic finish checks either wait the full 25/5 minutes or use a
separate local clock override that is never committed.

| ID | Check | Expected |
|---|---|---|
| `SMOKE-01` | Load page | Title `🍅 番茄鍾 · 今日待辦`; today's date; `25:00`; status `準備開始`; `今日完成 🍅 × 0`; empty-list message; no console errors |
| `SMOKE-02` | Click 開始, then 暫停, then 繼續 / 重置 | Running shows `專注中…` and `⏸ 暫停`; tab title includes remaining time; pause shows `已暫停`/`▶ 繼續`; reset returns `25:00`/`準備開始` |
| `SMOKE-03` | Switch 專注 / 休息 or 跳過 | Break shows `05:00`; accent/theme changes via `body[data-mode]`; switching stops a running timer |
| `FINISH-01` | Let a focus session reach 0 | Focus count +1; current task `tomatoes` +1; toast offers `標記完成` when a current unfinished task exists; mode becomes break standby at `05:00`; title flashes; finish chime attempted |
| `FINISH-02` | Let a break reach 0 | Returns to focus standby `25:00`; toast shown; focus count unchanged; title flashes |
| `TODO-01` | Add, toggle, delete, clear-done, set/clear current task | List/stats/current-task label update; done text struck through; clear-done removes only done; selecting another task updates focus display |
| `TODO-02` | Add text `<img src=x onerror=alert(1)>` | Rendered as literal text, no dialog, no HTML injection |
| `TODO-03` | Delete current task or clear done containing current task | `currentId` clears when its task disappears |
| `PERSIST-01` | Reload after task edits and focus count change | Tasks, `currentId`, `focusCount` restored from `localStorage['pomodoro-day-YYYY-MM-DD']` |
| `PERSIST-02` | Put invalid JSON in the day key and reload | No crash; empty state starts (`loadState` fallback) |
| `PERSIST-03` | Old/partial saved task object (missing `tomatoes`/fields) | List still renders; no exception; missing optional values behave as zero/absent |
| `AUDIO-01` | Finish a session after a user gesture | WebAudio chime plays or is silently skipped without console error; no external audio request |
| `THEME-01` | Desktop width >820px and narrow <=820px | Two-column layout on desktop; single column on narrow; no clipped controls |
| `TITLE-01` | Running title and background-tab return | Title shows countdown while running and returns to default when idle; returning from background corrects remaining time from timestamps |
| `REG-01` | Network panel and offline check | Zero external network requests; no console errors; no dependency added unless approved |
| `DAY-01` | Day rollover behavior | Day key is computed at page load; reload on the next day starts a new budget. Midnight rollover without reload is not implemented unless the change addresses it |

Use only the checks that apply to the approved change, plus `REG-01` and the baseline
smoke checks. A changed component's card and `CHANGE-IMPACT.md` name the minimum set.

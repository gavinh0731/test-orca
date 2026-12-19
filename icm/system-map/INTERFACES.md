# INTERFACES - contracts between parts of Orca

Orca has no network API, CLI, module exports or backend. Its interfaces are the
in-page contracts that, if broken, silently break another part of the same file. Logical
components share one IIFE scope, so these are conventions, not compiler-enforced types.

## 1. Browser storage snapshot (durable contract)

- **Key:** `pomodoro-day-<YYYY-MM-DD>`, local date at page load. `todayKey()` formats
  the local date; `STORAGE_KEY` is computed once at load (`index.html:420-426`).
- **Value:** JSON serialization of `state` (`index.html:471-473`):

```json
{
  "tasks": [{ "id": "string", "text": "string", "done": false, "tomatoes": 0 }],
  "currentId": "string-or-null",
  "focusCount": 0
}
```

- **Load tolerance:** parse errors, missing keys or a non-array `tasks` fall back to
  `{ tasks: [], currentId: null, focusCount: 0 }`; a parsed `currentId` is coerced to
  string or null, `focusCount` defaults to 0 (`index.html:455-470`).
- **Writers:** todo mutations (`index.html:775-777`, `index.html:780-782`,
  `index.html:804-807`, `index.html:816-820`, `index.html:823-828`), timer finish
  (`index.html:664-668`), toast mark-done action (`index.html:679-684`).
- **Not persisted:** `mode`, `remainingMs`, `endAt`, `running` restart at focus `25:00`.
- **Old data:** items are stored as-is; missing optional fields such as `tomatoes` are
  treated as zero by `task.tomatoes > 0` (`index.html:747-749`). Remove a field only
  with a migration/fallback decision in architecture.

## 2. DOM id and markup contract (script <-> HTML)

The script caches elements by fixed id at startup (`index.html:429-449`). Missing
elements become `null` and break listeners or rendering. Do not rename without updating
the HTML and the script together.

| Area | Required ids | Markup / refs |
|---|---|---|
| Shell/date | `dateText`, `toast` etc. below | `index.html:339-348` |
| Timer | `timeText`, `statusText`, `ringProgress`, `toggleBtn`, `resetBtn`, `skipBtn`, `modeFocusBtn`, `modeBreakBtn`, `currentTask`, `focusCount` | `index.html:353-379` |
| Todo | `taskList`, `taskInput`, `addForm`, `statsText`, `emptyState`, `clearDoneBtn` | `index.html:382-399` |
| Toast | `toast`, `toastMsg`, `toastAction`, `toastClose` | `index.html:404-408` |

Further DOM contracts:

- Todo item `<li data-id="...">` carries `data-action="current"` (button),
  `data-action="toggle"` (checkbox inside `.task-main`), `data-action="delete"`
  (button); user text is placed with `textContent` (`index.html:743-762`).
- Delegation: click on `#taskList` handles only `current` and `delete`; checkbox
  `change` handles `toggle`; task lookup compares `String(id)`
  (`index.html:772-810`, `index.html:712-718`).
- Theme: `<body data-mode="focus|break">`; CSS variables keyed on
  `body[data-mode="break"]` (`index.html:20-23`, `index.html:337`), written by
  `setMode` (`index.html:641`) and init (`index.html:831`).

## 3. Browser API surfaces (external contracts)

| Surface | Contract / usage | Refs |
|---|---|---|
| `localStorage` | synchronous string store; quota/security errors caught on save; read guarded on load | `index.html:455-473` |
| `Date.now()` | clock source for `endAt`/`tick`/pause and day key | `index.html:420-425`, `index.html:609-617`, `index.html:619-634` |
| `setInterval` / `setTimeout` / clear | 100 ms tick, 900 ms title flash, 9 s toast hide | `index.html:518-522`, `index.html:573-577`, `index.html:588-590`, `index.html:629-632` |
| DOM / `dataset` / events | ids, `data-mode`, `click`, `change`, `submit`, `visibilitychange` | `index.html:429-449`, `index.html:697-706`, `index.html:790-828` |
| `document.title` | status text while running; flash on finish; default title | `index.html:416`, `index.html:505-527` |
| WebAudio (`AudioContext`/`webkitAudioContext`) | synthesized finish chime; may be absent or blocked silently | `index.html:528-558` |

No `fetch`/`XMLHttpRequest`, no cookies, no external URLs, no iframe/postMessage, no
web worker, no server API exist in the file (verified by source inspection 2026-12-19).
`file://` and any static host are the only entry surfaces: `index.html`.

## 4. Internal callback contract

`showToast(msg, action)` takes an optional `{ label, fn }` object; the action button
hides the toast then invokes `fn` (`index.html:561-585`). This is the only callback
interface; its one production use is the finish "mark done" action
(`index.html:675-685`).

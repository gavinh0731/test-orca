---
type: component
title: Persistence
description: Per-day localStorage snapshot keyed by local date, with guarded load and best-effort save.
cluster: data
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# Persistence

The only durable state: one `localStorage` JSON snapshot per local calendar day under
`pomodoro-day-YYYY-MM-DD` (`index.html:420-426`, `index.html:455-473`).

## Why this shape

The storage key is computed once at page load from the local date; the snapshot holds
`{ tasks, currentId, focusCount }` (`index.html:455-475`). Loading tolerates missing
or corrupt JSON and only requires `Array.isArray(parsed.tasks)`
(`index.html:455-470`); saving is best-effort and swallows quota errors
(`index.html:471-473`). This makes the app safe to open from `file://` with no backend,
at the cost of a fixed day scope and last-writer-wins cross-tab behavior.

## Shape

- Key: `'pomodoro-day-' + todayKey()` where `todayKey()` formats local `YYYY-MM-DD`
  (`index.html:420-426`).
- Load: `loadState()` returns a default `{tasks: [], currentId: null, focusCount: 0}`
  on missing/invalid data (`index.html:455-470`).
- Save: `saveState()` writes `JSON.stringify(state)` (`index.html:471-473`).
- Runtime state: `state` initialized from `loadState()` (`index.html:475`).
- What is *not* saved: `mode`, `remainingMs`, `endAt`, `running` — a reload restarts
  the timer at focus `25:00` but keeps tasks/current item/focus count.

## Connected to

- **uses:** browser `localStorage`; `todayKey()`/`Date`.
- **used by:** [todo-list](todo-list.md) (all mutations call `saveState`),
  [timer-engine](timer-engine.md) (`finish()` increments `focusCount` and saves,
  `index.html:664-668`), initialization `index.html:830-834`.

## If you change this

- **Hits:** every existing user's saved data (old keys/shape); [todo-list](todo-list.md)
  for field compatibility; [timer-engine](timer-engine.md) for `focusCount`;
  `INTERFACES.md`; validation `PERSIST-01..03`, `DAY-01`; cross-tab behavior (no
  `storage` listener exists).
- **Does not hit:** [audio-cue](audio-cue.md), [toast](toast.md), or the timer
  countdown math unless you also change how `state` initializes.

## Surfaces

| Surface | Role |
|---|---|
| `window.localStorage['pomodoro-day-YYYY-MM-DD']` | reads/writes JSON snapshot |
| Local system date | determines key each page load |
| Browser tabs sharing origin | unsynchronized writers (last write wins) |

## See

- Source: `index.html:420-426`, `index.html:455-475`, `index.html:830-834`
- Flow: [state-persistence](../processes/state-persistence.md)

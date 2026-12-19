---
type: process
title: State Persistence
description: Load the day's snapshot at boot, mutate in memory, save after each write, reload restarts the day view.
status: verified
verified: 2026-12-19
commit: 29049e7
consumes: [../COMPONENTS/persistence.md]
produces: [../COMPONENTS/timer-engine.md, ../COMPONENTS/todo-list.md]
---

# State Persistence

The page-boot load and write-through save loop for the per-day localStorage snapshot.

## Input -> Movement -> Output

A page load reads `localStorage['pomodoro-day-<today>']`; movement is guarded JSON
parse + defaulting; output is the in-memory `state` used by todo and timer components,
and every later mutation writes the whole state back.

## Why this shape

The day key is computed once at boot (`STORAGE_KEY`, `index.html:426`), so the page's
"today" does not change at midnight until reload. `loadState()` only trusts
`Array.isArray(parsed.tasks)` and otherwise falls back to empty
(`index.html:455-470`); `saveState()` swallows quota/denied errors
(`index.html:471-473`). There is no cross-tab synchronization.

## Steps

1. Boot computes `todayKey()` (`index.html:420-426`) and `state = loadState()`
   (`index.html:475`).
2. `loadState()` parses JSON, normalizes `currentId` to string or null and
   `focusCount` to number, else returns the empty default (`index.html:455-470`).
3. Mutations in todo/timer call `saveState()` (`index.html:471-473`), e.g. add/toggle/
   delete/clear (`index.html:772-828`), finish increments (`index.html:664-668`), and
   the toast mark-done action (`index.html:679-684`).
4. Initial render runs from loaded state at boot (`index.html:830-834`).
5. Reload repeats step 1 for the same local day; a new day uses a new key.

## If you change this

- **Hits:** [persistence](../COMPONENTS/persistence.md), [todo-list](../COMPONENTS/todo-list.md),
  [timer-engine](../COMPONENTS/timer-engine.md) (`focusCount`), backward compatibility
  with old saved values, validation `PERSIST-*`, `DAY-01`.
- **Does not hit:** in-memory countdown variables (`mode`, `remainingMs`, `endAt`)
  because they are not persisted; toast/audio internals.

## Surfaces

| Surface | Role |
|---|---|
| browser localStorage | persisted snapshot |
| load/save functions | sole read/write path |

## See

- Components: [persistence](../COMPONENTS/persistence.md),
  [todo-list](../COMPONENTS/todo-list.md), [timer-engine](../COMPONENTS/timer-engine.md)
- Source: `index.html:420-475`, `index.html:830-834`

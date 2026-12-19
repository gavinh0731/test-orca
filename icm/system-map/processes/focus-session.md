---
type: process
title: Focus Session
description: One countdown from start/pause through tick to finish, break handoff and title/sound/toast side effects.
status: verified
verified: 2026-12-19
commit: 29049e7
consumes: [../COMPONENTS/timer-engine.md, ../COMPONENTS/audio-cue.md]
produces: [../COMPONENTS/todo-list.md, ../COMPONENTS/persistence.md, ../COMPONENTS/toast.md]
---

# Focus Session

One countdown run: start or resume a mode, tick against a real clock, and on zero hand
off to the other mode with side effects.

## Input -> Movement -> Output

The user clicks start/pause/reset/skip or a mode button on the timer state
(`mode`, `remainingMs`, `endAt`, `running`); movement is timestamp-anchored ticking and
the `finish()` branch; output is updated display/title, a recorded focus count/tomato,
a chime, a toast and a switched standby mode.

## Why this shape

Intervals throttle in background tabs, so the source of truth is `endAt` and every
tick recomputes `remainingMs = endAt - Date.now()`; `visibilitychange` forces an
immediate tick on return (`index.html:609-617`, `index.html:703-706`). `finish()`
switches to the next mode in standby (`setMode`) rather than auto-starting, leaving the
user in control (`index.html:686-690`).

## Steps

1. `startPause()`: on start, ensure audio, reset if needed, set
   `endAt = Date.now() + remainingMs`, start a 100 ms interval; on pause, compute
   remaining and clear the interval (`index.html:619-634`).
2. `tick()`: subtract now from `endAt`; if `<= 0`, call `finish()`; otherwise
   `updateUI()` redraws time, ring and title (`index.html:592-617`).
3. `finish()` focus branch: `playFinishSound()`; `focusCount += 1`; if a current todo
   exists increment its `tomatoes`; save state; re-render todo; build toast and optional
   "mark done" action; `setMode('break')`; flash title; `showToast` (`index.html:658-688`).
4. `finish()` break branch: `setMode('focus')`, flash title, show break-end toast
   (`index.html:690-693`).
5. `setMode()` clears the timer, stops flashing, sets `mode` and `body.dataset.mode`,
   resets `remainingMs = totalMs()`, updates UI (`index.html:636-644`).
6. `reset()` and `skip()` are shortcuts around the same functions
   (`index.html:646-656`).

## If you change this

- **Hits:** timer-engine, persistence (`focusCount` and task `tomatoes` saved),
  todo-list (render/current item), audio-cue, toast, title-flash inside timer-engine,
  ui-shell theme; validation `SMOKE-02/03`, `FINISH-01/02`, `TITLE-01`, `AUDIO-01`.
- **Does not hit:** task add/select/delete handlers, storage key/day scheme, CSS layout.

## Surfaces

| Surface | Role |
|---|---|
| timer buttons | starts/stops flow |
| `visibilitychange` | triggers catch-up tick |
| `#toastAction` | optional mark-done callback from finish |

## See

- Components: [timer-engine](../COMPONENTS/timer-engine.md),
  [todo-list](../COMPONENTS/todo-list.md), [persistence](../COMPONENTS/persistence.md),
  [audio-cue](../COMPONENTS/audio-cue.md), [toast](../COMPONENTS/toast.md)
- Source: `index.html:588-706`

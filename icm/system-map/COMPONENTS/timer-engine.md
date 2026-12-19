---
type: component
title: Timer Engine
description: Countdown, focus/break mode state, finish handoff, ring and title updates.
cluster: runtime
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# Timer Engine

The Pomodoro countdown and focus/break state machine in `index.html`; no file or class
of its own lives in the IIFE.

## Why this shape

A single mutable `mode` + `remainingMs` + absolute `endAt` lets the timer survive
background-tab interval throttling: every tick recomputes remaining time from
`Date.now()` against `endAt` (`index.html:609-617`) instead of decrementing a counter.
One `finish()` funnels both mode handoffs, persistence and UI side effects
(`index.html:658-695`).

## Shape

- Constants: `FOCUS_MS = 25 * 60 * 1000`, `BREAK_MS = 5 * 60 * 1000`, `RING_C`
  (`index.html:414-418`).
- State vars: `mode`, `remainingMs`, `endAt`, `timerId`, `running`, title flash vars
  (`index.html:476-484`); `totalMs()` and `fmt()` (`index.html:486-493`).
- Control functions: `stopTimer`, `updateUI`, `tick`, `startPause`, `setMode`, `reset`,
  `skip`, `finish` (`index.html:588-695`); click bindings and
  `visibilitychange` re-sync (`index.html:697-706`).
- Title/flash: `updateTitle`, `startFlash`, `stopFlash` (`index.html:505-527`).
- Ring/time DOM it writes: `timeText`, `statusText`, `ringProgress`, `toggleBtn`,
  mode buttons (`index.html:359-378`, refs `index.html:429-449`).

## Connected to

- **uses:** [todo-list](todo-list.md) (`getTask`, `state.tasks`, `renderTasks`),
  [persistence](persistence.md) (`saveState`), [audio-cue](audio-cue.md)
  (`playFinishSound`), [toast](toast.md) (`showToast`), [ui-shell](ui-shell.md) (DOM ids
  and `body[data-mode]`).
- **looks-like-but-is-not:** the toast's "mark done" action is created in `finish()`
  but mutates the todo item directly instead of calling `handleTaskAction`
  (`index.html:675-685`); the countdown is not persisted (only `focusCount` is).

## If you change this

- **Hits:** `finish()` order affects [persistence](persistence.md),
  [todo-list](todo-list.md), [audio-cue](audio-cue.md), [toast](toast.md) and title
  flashing; changing `FOCUS_MS`/`BREAK_MS` also hits the static hint text in
  [ui-shell](ui-shell.md) (`index.html:347`) and the validation checklist smoke checks;
  changing `setMode()` hits the `body[data-mode]` theme contract in
  [ui-shell](ui-shell.md) (`index.html:641`).
- **Does not hit:** [audio-cue](audio-cue.md)'s oscillator internals,
  [persistence](persistence.md)'s storage key format, todo add/delete handlers, or
  the System Map's persistence schema card except when `focusCount` semantics change.

## Surfaces

| Surface | Role |
|---|---|
| `toggleBtn`, `resetBtn`, `skipBtn`, mode buttons | writes (user input) |
| `timeText`, `statusText`, `ringProgress`, title | writes (display) |
| `document.title` | writes (countdown + flash) |
| `visibilitychange` | reads (tick correction) |

## See

- Source: `index.html:414-418`, `index.html:476-527`, `index.html:588-706`
- Flow: [focus-session](../processes/focus-session.md)

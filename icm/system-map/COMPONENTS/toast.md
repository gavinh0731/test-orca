---
type: component
title: Toast
description: One transient message bar with optional action button and 9-second auto-hide.
cluster: ui
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# Toast

The single transient message bar (`#toast`) that can carry one action button, used by
timer finish events (`index.html:561-585`, markup `index.html:404-408`, CSS
`index.html:288-326`).

## Why this shape

One global toast element and `toastCallback` reuse the same DOM node and timer instead
of stacking notifications (`index.html:561-579`). `showToast(msg, action)` stores the
callback and shows the action button; the button click hides the toast first, then
invokes the saved callback (`index.html:580-585`). Auto-hide is 9000 ms
(`index.html:573`).

## Shape

- DOM: `#toast`, `#toastMsg`, `#toastAction`, `#toastClose`
  (`index.html:404-408`; refs `index.html:446-449`).
- Functions: `showToast(msg, action)`, `hideToast()` (`index.html:561-579`).
- Listeners: close button, action button (`index.html:580-585`).
- Callers: timer `finish()` shows a focus result with optional "mark done" action, or a
  break-end message with no action (`index.html:671-693`).

## Connected to

- **used by:** [timer-engine](timer-engine.md) (`finish()` calls `showToast`).
- **uses:** [todo-list](todo-list.md) indirectly through the action callback, which
  sets `doneTask.done = true`, saves and re-renders (`index.html:675-684`).
- **styled by / markup in:** [ui-shell](ui-shell.md).

## If you change this

- **Hits:** [timer-engine](timer-engine.md) finish messages/action wiring;
  [todo-list](todo-list.md) only if the action's effect changes; validation checks
  `FINISH-01/02`; `INTERFACES.md` DOM ids.
- **Does not hit:** [persistence](persistence.md) schema, [audio-cue](audio-cue.md),
  timer countdown math.

## Surfaces

| Surface | Role |
|---|---|
| `#toastAction` click | writes via action callback |
| `#toastClose` click | hides toast |
| `showToast(msg, action)` | sole API into the component |

## See

- Source: `index.html:561-585`

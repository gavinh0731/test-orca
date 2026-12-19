---
type: component
title: Todo List
description: Today's todo items, current item selection, rendering, stats and actions.
cluster: data-ui
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# Todo List

The list of today's todo items held in `state.tasks[]` plus `state.currentId` and the
functions that render and mutate them in `index.html`; "task" here means a todo item,
not an ICM `TASK-###`.

## Why this shape

The list is rendered from a plain array on every mutation (`renderTasks` rebuilds the
`<ul>` and re-fills user text with `textContent`, `index.html:735-770`). Event
delegation on `#taskList` (`data-action`) keeps listeners stable across full re-renders
(`index.html:790-810`). An item is a plain object
`{ id, text, done, tomatoes }` (`index.html:816`).

## Shape

- Item object: `id` from `newId()`, `text`, `done`, `tomatoes` (`index.html:709-718`,
  `index.html:816`); `currentId` references one item id or null.
- Rendering: `renderFocusCount`, `renderCurrent`, `renderTasks`
  (`index.html:720-770`); stats/empty state/clear button state set in `renderTasks`.
- Actions: `handleTaskAction` (current/delete), checkbox `change` (done), `addForm`
  submit (add), `clearDoneBtn` (`index.html:772-828`).
- DOM/CSS: todo panel markup `index.html:382-399`, task item CSS `index.html:199-286`.

## Connected to

- **uses:** [persistence](persistence.md) (`saveState` after every mutation),
  [ui-shell](ui-shell.md) (markup/CSS ids).
- **used by:** [timer-engine](timer-engine.md) (`getTask`, `currentId`, `tomatoes`
  increment, `renderTasks` from `finish()`, `renderFocusCount`).
- **looks-like-but-is-not:** the toast action in `finish()` writes `task.done = true`
  and re-renders without going through this component's action handlers
  (`index.html:679-684`).

## If you change this

- **Hits:** [persistence](persistence.md) shape/old-data compatibility whenever item
  fields change; [timer-engine](timer-engine.md) `currentTask` display, tomato
  increment and finish toast when item identity/done semantics change;
  [toast](toast.md) only if its "mark done" action contract changes; validation checks
  in `TODO-01..03`, `PERSIST-*`.
- **Does not hit:** countdown math in [timer-engine](timer-engine.md), storage key
  format in [persistence](persistence.md), [audio-cue](audio-cue.md), or toast CSS.

## Surfaces

| Surface | Role |
|---|---|
| `#taskList` click/change events | reads/writes via delegation |
| `#taskInput`, `#addForm` | writes new item |
| `#clearDoneBtn` | writes removal of done items |
| `#statsText`, `#emptyState`, `#currentTask`, `#focusCount` | display writes |

## See

- Source: `index.html:709-833`
- Flow: [task-lifecycle](../processes/task-lifecycle.md)

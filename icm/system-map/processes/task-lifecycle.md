---
type: process
title: Task Lifecycle
description: Add, select, toggle, delete and clear today's todo items with re-render and save on each mutation.
status: verified
verified: 2026-12-19
commit: 29049e7
consumes: [../COMPONENTS/todo-list.md, ../COMPONENTS/ui-shell.md]
produces: [../COMPONENTS/persistence.md]
---

# Task Lifecycle

The CRUD + selection loop over today's todo items (`state.tasks`, `state.currentId`).

## Input -> Movement -> Output

User input on the add form, list actions or clear button mutates `state.tasks` /
`currentId`; the movement is handler -> mutate -> `saveState()` -> `renderTasks()`;
output is a rebuilt list and stats, saved snapshot and updated current-task display.

## Why this shape

Full re-render from state keeps the DOM a pure projection of one array
(`index.html:735-770`); event delegation survives the re-render
(`index.html:790-810`). Every mutation calls `saveState()` immediately so a reload
never loses an edit (`index.html:471-473`).

## Steps

1. Add: submit handler trims `#taskInput`, pushes `{id,newId(), text, done:false,
   tomatoes:0}`, clears input, saves, re-renders (`index.html:812-821`, `index.html:816`).
2. Select current: play button toggles `state.currentId` to the item id or null, saves,
   re-renders; `renderCurrent()` shows the title or the free-focus hint
   (`index.html:772-777`, `index.html:724-733`).
3. Toggle done: checkbox change flips `done`, saves, re-renders (`index.html:799-810`).
4. Delete: filter out item id; clear `currentId` if it pointed there; save; re-render
   (`index.html:778-782`).
5. Clear done: keep non-done items; clear `currentId` if its item was removed; save;
   re-render (`index.html:823-828`).
6. Render: stats and empty-state visibility; list item markup uses `innerHTML` for
   structure with fixed `data-action` values and `textContent` for user text
   (`index.html:735-770`).

## If you change this

- **Hits:** [todo-list](../COMPONENTS/todo-list.md), [persistence](../COMPONENTS/persistence.md)
  (saved shape), [timer-engine](../COMPONENTS/timer-engine.md) (`currentId` current
  item and `tomatoes`), validation `TODO-01..03`, `PERSIST-01..03`.
- **Does not hit:** [audio-cue](../COMPONENTS/audio-cue.md), countdown math.

## Surfaces

| Surface | Role |
|---|---|
| `#addForm`, `#taskInput` | add item |
| `#taskList` click/change | select/delete/toggle |
| `#clearDoneBtn` | remove done items |

## See

- Components: [todo-list](../COMPONENTS/todo-list.md),
  [persistence](../COMPONENTS/persistence.md)
- Source: `index.html:709-833`

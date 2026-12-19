---
type: component
title: UI Shell
description: Static HTML/CSS shell, theme variables and mode attribute, responsive layout, DOM ids, date header.
cluster: ui
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# UI Shell

The static page around the two panels: CSS custom properties and `body[data-mode]`
theme (`index.html:8-23`, `index.html:337`), layout/responsive CSS
(`index.html:36-335`), element ids the script requires (`index.html:339-408`), and the
date header renderer (`index.html:496-502`).

## Why this shape

Everything is one HTML file with no components or assets; the script reaches the DOM by
fixed ids (`index.html:429-449`) and toggles theme by setting `document.body.dataset.mode`
(`index.html:641`, initial `index.html:831`). CSS variables change the accent colors
for focus vs break (`index.html:8-23`). At `max-width: 820px` the two-column grid
collapses to one column (`index.html:329-335`).

## Shape

- Theme tokens: `:root` variables and `body[data-mode="break"]` overrides
  (`index.html:8-23`).
- Panels/markup: header/date (`index.html:339-348`), focus panel
  (`index.html:353-379`), todo panel (`index.html:382-399`), toast markup
  (`index.html:404-408`), script container (`index.html:410-835`).
- Date header: local date + weekday text in `#dateText` (`index.html:496-502`).
- Static hint says "專注 25 分鐘 · 休息 5 分鐘" (`index.html:347`) - manually coupled
  to `FOCUS_MS`/`BREAK_MS`.

## Connected to

- **marked up for:** [timer-engine](timer-engine.md), [todo-list](todo-list.md),
  [toast](toast.md).
- **looks-like-but-is-not:** CSS classes/ids are not private; changing an id used in
  `index.html:429-449` breaks the script at load.

## If you change this

- **Hits:** every component that reads a changed `id`, `data-mode`, or shared class;
  [timer-engine](timer-engine.md) when changing `body[data-mode]`/ring styles;
  [todo-list](todo-list.md) and [toast](toast.md) when changing their markup/CSS;
  validation `THEME-01`, `SMOKE-*`.
- **Does not hit:** [persistence](persistence.md) or [audio-cue](audio-cue.md) unless
  their ids/names are removed; JS state logic when only colors change.

## Surfaces

| Surface | Role |
|---|---|
| DOM ids in HTML | read by script at startup |
| `body[data-mode]` | read by CSS, written by timer `setMode` |
| viewport breakpoint 820px | responsive layout |

## See

- Source: `index.html:1-408`, `index.html:496-502`

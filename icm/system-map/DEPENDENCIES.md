# DEPENDENCIES - what depends on what

## Internal dependency direction (caller -> callee)

```
timer-engine ──> todo-list        (getTask, state.tasks, currentId, renderTasks, tomatoes)
timer-engine ──> persistence      (saveState)
timer-engine ──> audio-cue        (playFinishSound; ensureAudio on start)
timer-engine ──> toast            (showToast; action marks todo done)
timer-engine ──> ui-shell         (DOM ids, body[data-mode], ring/time elements)
toast ──────────> todo-list       (via injected finish action: doneTask.done mutation)
todo-list ──────> persistence     (saveState after each mutation)
todo-list ──────> ui-shell        (DOM ids/classes)
persistence ────> browser localStorage + local date
audio-cue ──────> browser WebAudio
ui-shell ───────> none (static markup/CSS; date header is self-contained)
```

| Edge | Evidence |
|---|---|
| timer-engine -> todo-list | `index.html:665-668` (`getTask`, `task.tomatoes`, `renderTasks`) |
| timer-engine -> persistence | `index.html:667` (`saveState`) |
| timer-engine -> audio-cue | `index.html:625`, `index.html:661` |
| timer-engine -> toast | `index.html:671-693` |
| timer-engine -> ui-shell | `index.html:592-607`, `index.html:641`; DOM refs `index.html:429-449` |
| toast -> todo-list | `index.html:675-685` action closure sets `doneTask.done` |
| todo-list -> persistence | `index.html:776`, `index.html:781`, `index.html:785`, `index.html:805`, `index.html:818`, `index.html:826` |
| todo-list -> ui-shell | `index.html:735-770`; DOM refs `index.html:429-449` |
| persistence -> localStorage/date | `index.html:420-426`, `index.html:455-473` |
| audio-cue -> WebAudio | `index.html:531-558` |

These are logical dependencies inside one IIFE; there are no import statements and no
enforced module boundaries. The cycles implied by callbacks (`toast -> todo-list`) are
runtime callbacks created in `finish()`, not top-level references.

## External surfaces

| Surface | Direction | Notes |
|---|---|---|
| Browser localStorage, key `pomodoro-day-YYYY-MM-DD` | reads/writes | durable per-origin, per-browser; schema in `INTERFACES.md` |
| Local system clock/date | reads | `endAt` math; day key at page load |
| Browser DOM/CSS | reads/writes | page markup + CSS variables in `index.html` |
| WebAudio | uses | optional; silently skipped if unavailable |
| `index.html` file itself | entry | opened via `file://` or static host |

No third-party package, CDN, font, image, API, build tool, CI job or test command is
referenced anywhere in the repository (verified 2026-12-19).

## Outside consumers (things pointing INTO the tree)

Checked the repository: `git grep` finds no other file referencing `index.html`; there
is no `package.json`, lockfile, CI config, or test harness. The only known outside
consumer is the user's browser, which keeps saved per-day snapshots in its
`localStorage` for the page's origin. That data is an invisible compatibility contract:
changing the key or JSON shape can lose or ignore existing snapshots (`DAY-01`,
`PERSIST-03`). Any other external consumer is `UNKNOWN` and must be confirmed with the
owner before breaking the entry path or storage contract.

## Observed coupling notes

- `finish()` writes task state and calls save directly (`index.html:664-668`,
  `index.html:675-685`) rather than going through todo-list handlers; changes to finish
  can bypass todo invariants.
- The static hint text says 25/5 minutes (`index.html:347`) while durations live in
  `FOCUS_MS`/`BREAK_MS` (`index.html:414-415`): they must be kept in sync manually.
- Title flashing and ring updates share timer-engine timers; `visibilitychange`
  corrects background throttling (`index.html:703-706`).

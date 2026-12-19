# System Map - how to walk it and keep it true

## What the system is

Orca is a single static HTML page, `index.html` (838 lines, checked 2026-12-19),
containing inline CSS and one inline script IIFE. It runs directly from
`file://` or any static host. No build step, package manager, network request,
backend, tests, or external assets exist in the repository.

## Verification

- Verified at repository commit `29049e7` on 2026-12-19; `git status -- index.html` is
  clean. Every card cites `index.html:NN` lines from that revision.
- `status: verified` requires a date, a commit and line citations. If you cannot
  verify a claim, label it `NEEDS_ANALYSIS` or do not write it.
- The components are **logical responsibilities inside one IIFE**, not separate files
  or modules. A function can touch several components; use the cited lines.

## Universes

| Universe | Meaning here |
|---|---|
| `live` | Code that runs in `index.html` today and its localStorage contract |
| `leftover` | None found in source at verification |
| `ghost` | None found; do not treat a roadmap idea as existing capability |

## Name collisions (state both once)

| Name | Meaning |
|---|---|
| Orca | Project/workspace name; product code is always `index.html` |
| component | Logical responsibility in `COMPONENTS/`, not an enforced JS module |
| Task | `TASK-###` Work Item record in `../work-items/`; **not** an entry of the saved todo list `state.tasks[]` (called a "todo" or "task item" in code) |
| focus session | One 25-minute focus countdown (`FOCUS_MS`), not a Work Item stage |
| break | One 5-minute break countdown (`BREAK_MS`) that follows a focus session |
| tomato | Counter `focusCount` (global per day) and `task.tomatoes` (per task item) |

## Walk order

1. `SYSTEM.md` (where can I go) → `CHANGE-IMPACT.md` (what does my change hit).
2. Open only the component cards listed; each card links its connected cards and
   sources.
3. For flows open `processes/<name>.md`; for contracts open `INTERFACES.md`.
4. Verify uncertain claims against `../index.html` lines before relying on them.

## Update protocol after a product change

A change is not done until the map is true again:

1. Use `CHANGE-IMPACT.md` before editing to list affected cards and map files.
2. After editing code, re-check every cited `index.html:NN` line in affected cards;
   update citations, behavior, Hits/Does not hit, and any interfaces/dependencies.
3. Update card frontmatter: `status: needs-recheck` while stale, then `verified` with
   the new date and commit. Never leave stale citations marked verified.
4. Rebuild `COMPONENTS/_index.md` and `processes/_index.md`:
   `node _tools/index.mjs system-map/COMPONENTS system-map/processes`
5. Update `CHANGE-IMPACT.md` if a new component/interface/edge exists; if the system
   gained a real new area, add a card from `../_templates/component.md`.
6. Record unresolved facts as `NEEDS_ANALYSIS`; never invent architecture.
7. Run `node _tools/links.mjs` from the `icm/` root.

## What this map does not cover

The repository's pre-existing development workflow files (root `AGENTS.md`,
`.opencode/`, `docs/tasks/`) are not product runtime components. They are outside this
map except as noted in `DEPENDENCIES.md` (outside consumers).

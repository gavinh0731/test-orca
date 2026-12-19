# Orca System Map

Map entry for the real Orca product code: one static single-file web app,
[`index.html`](../../index.html). The map cites the source; it is never a second spec.

## Map status

- Verified against: `index.html` at commit `29049e7`, 2026-12-19 (worktree clean for `index.html`).
- Source of truth: the file. If a card disagrees with the code, the code wins and the
  card is corrected.
- Universes: **live** = the shipped single-page app and its browser storage contract.
  No leftover code and no ghost feature were found in the source.

## Where things live

| Path | Holds |
|---|---|
| `CONTEXT.md` | how to walk this map, universes, name collisions, update protocol |
| `COMPONENTS/` | shelf of component cards + generated `_index.md`; start at `COMPONENTS/CONTEXT.md` |
| `processes/` | the real recurring flows (`focus-session`, `task-lifecycle`, `state-persistence`) |
| `INTERFACES.md` | storage, DOM, browser-surface and event contracts between parts |
| `DEPENDENCIES.md` | internal dependency edges + external surfaces/consumers |
| `CHANGE-IMPACT.md` | "if I change X, open these cards and run these checks" |

## Route by question

| Question | Go to |
|---|---|
| what are the parts and their boundaries? | `COMPONENTS/CONTEXT.md`, then `COMPONENTS/_index.md` |
| I have a change / impact analysis request | `CHANGE-IMPACT.md` |
| how does the timer session actually flow? | `processes/focus-session.md` |
| what data is persisted and what breaks old data? | `INTERFACES.md`, `COMPONENTS/persistence.md` |
| what does this depend on outside the file? | `DEPENDENCIES.md` |
| what else moves if I touch this? | the card's "If you change this" + `CHANGE-IMPACT.md` |

## One rule

Open only the cards a change names; never slurp the whole map into a small task.

# CHANGE-IMPACT - if you change X, open these and check these

Entry for impact analysis. Start with the changed behavior/line, then open **only**
the listed cards. Each card's "If you change this" owns the first-order Hits list; this
file maps common change requests to cards, map files to update, and validation check
IDs (`pipeline/04_validation/references/manual-test-checklist.md`). If the index and a
card disagree, fix the card.

Always after a change: re-verify citations, update verified date/commit, rebuild
`node _tools/index.mjs system-map/COMPONENTS system-map/processes`, update
`INTERFACES.md`/`DEPENDENCIES.md`/process cards if a contract/edge/flow moved, and run
`node _tools/links.mjs`. Add new scenarios here when a new component or contract
appears; unknown => `NEEDS_ANALYSIS`, never assume.

## 1. Timer durations, modes or counts (`FOCUS_MS`, `BREAK_MS`, `RING_*`)

- Open: [timer-engine](COMPONENTS/timer-engine.md), [focus-session](processes/focus-session.md),
  [ui-shell](COMPONENTS/ui-shell.md) (static hint `index.html:347`, ring CSS).
- Tests: `SMOKE-01`, `SMOKE-02`, `SMOKE-03`, `FINISH-01`, `FINISH-02`, `THEME-01`,
  `TITLE-01`.
- Update map: timer-engine Shape/Hits, focus-session steps, ui-shell static hint
  citation if changed; `INTERFACES.md` only if the persisted state semantics change.
- Not hit: storage key/shape, audio synth internals, task add/delete.

## 2. `finish()` behavior or side-effect order

- Open: [timer-engine](COMPONENTS/timer-engine.md), [focus-session](processes/focus-session.md),
  [todo-list](COMPONENTS/todo-list.md), [persistence](COMPONENTS/persistence.md),
  [audio-cue](COMPONENTS/audio-cue.md), [toast](COMPONENTS/toast.md),
  [ui-shell](COMPONENTS/ui-shell.md) (title/theme).
- Tests: `FINISH-01`, `FINISH-02`, `TITLE-01`, `AUDIO-01`, `TODO-01`, `PERSIST-01`,
  `SMOKE-02`, `SMOKE-03`.
- Update map: timer-engine Shape/Hits, focus-session steps, toast/todo-list connected
  notes, maybe `INTERFACES.md` if callbacks change.

## 3. Saved task item shape or saved state (`state.tasks[]`, `currentId`, `focusCount`)

- Open: [persistence](COMPONENTS/persistence.md), [state-persistence](processes/state-persistence.md),
  [todo-list](COMPONENTS/todo-list.md), [timer-engine](COMPONENTS/timer-engine.md)
  (`currentId`/`focusCount`/tomatoes), `INTERFACES.md` §1.
- Tests: `TODO-01`, `TODO-02`, `TODO-03`, `PERSIST-01`, `PERSIST-02`, `PERSIST-03`,
  `FINISH-01`, `REG-01`.
- Update map: todo-list Shape, persistence Shape/Why, state-persistence steps,
  `INTERFACES.md` storage schema; add a validation check for missing-field fallback.
- Compatibility: old saved items may lack the new field; normalize in `loadState` or
  tolerate missing values; changing `storage` key needs migration/fallback (see 4).

## 4. Storage key, day boundary or `localStorage` behavior

- Open: [persistence](COMPONENTS/persistence.md), [state-persistence](processes/state-persistence.md),
  [todo-list](COMPONENTS/todo-list.md), [timer-engine](COMPONENTS/timer-engine.md)
  (`focusCount` saved at finish), `INTERFACES.md` §1, `DEPENDENCIES.md`.
- Tests: `PERSIST-01`, `PERSIST-02`, `PERSIST-03`, `DAY-01`, `TODO-01`, `FINISH-01`.
- Update map: persistence card, state-persistence steps, `INTERFACES.md`,
  `DEPENDENCIES.md` outside-consumer note.
- Compatibility: existing day snapshots become invisible if the key changes; define
  fallback/migration in architecture before coding.

## 5. Toast markup, ids, messages or action contract

- Open: [toast](COMPONENTS/toast.md), [timer-engine](COMPONENTS/timer-engine.md)
  (`finish()` callers/action), [todo-list](COMPONENTS/todo-list.md) (action effect),
  [ui-shell](COMPONENTS/ui-shell.md), `INTERFACES.md` §2/§4.
- Tests: `FINISH-01`, `FINISH-02`, `TODO-01`, `REG-01`.
- Update map: toast Shape/Hits, ui-shell DOM table refs, `INTERFACES.md` ids/action.

## 6. Theme, layout, DOM ids or static markup/CSS

- Open: [ui-shell](COMPONENTS/ui-shell.md), [timer-engine](COMPONENTS/timer-engine.md)
  (ids/`data-mode`/ring), and any card whose listed DOM contract changes
  ([todo-list](COMPONENTS/todo-list.md), [toast](COMPONENTS/toast.md)), `INTERFACES.md` §2.
- Tests: `THEME-01`, `SMOKE-01`, `SMOKE-02`, `SMOKE-03`, `TODO-01`, `FINISH-01`.
- Update map: ui-shell Shape; every card citing a changed id; `INTERFACES.md`.
- Note: ids are read once at startup (`index.html:429-449`); renaming requires updating
  both HTML and script in the same change.

## 7. Todo item list DOM/actions or `currentId` semantics

- Open: [todo-list](COMPONENTS/todo-list.md), [task-lifecycle](processes/task-lifecycle.md),
  [persistence](COMPONENTS/persistence.md), [timer-engine](COMPONENTS/timer-engine.md),
  [toast](COMPONENTS/toast.md), [ui-shell](COMPONENTS/ui-shell.md), `INTERFACES.md` §2.
- Tests: `TODO-01`, `TODO-02`, `TODO-03`, `PERSIST-01`, `PERSIST-03`, `FINISH-01`.
- Update map: todo-list Shape/Hits, task-lifecycle steps, affected interface rows.

## 8. Audio chime

- Open: [audio-cue](COMPONENTS/audio-cue.md), [timer-engine](COMPONENTS/timer-engine.md)
  (`startPause`/`finish` call sites), `DEPENDENCIES.md` external WebAudio row.
- Tests: `AUDIO-01`, `FINISH-01`, `FINISH-02`, `REG-01`.
- Update map: audio-cue Shape/Hits, timer-engine call citations if lines changed.

## Change with no scenario here

- If the change adds a new component/interface/process, first add/extend cards from
  `_templates/component.md` / `_templates/process.md`, then add a section here.
- If you cannot tell which component owns the behavior, stop and record `NEEDS_ANALYSIS`
  in the Work Item's `architecture.md`; do not guess from the change request.

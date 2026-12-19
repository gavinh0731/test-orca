# COMPONENTS - logical parts of Orca

One job: hold one card per logical component of `index.html`, copied from
`../../_templates/component.md`, and a generated index. A component is a cluster of
responsibility inside the single-file app; it is not a separate module.

## Card contract

Every card has frontmatter `type: component`, `status`, `verified`, `commit`, `source`
and the body sections: one-sentence identity, **Why this shape**, **Shape** with
`index.html:NN` citations, **Connected to**, **If you change this** (Hits / Does not
hit, first-order only), **Surfaces**, **See**. Hit lists must name the *obvious next*
component that is **wrong** too.

## Clusters and cards

| Cluster | Card | Responsibility |
|---|---|---|
| runtime | [timer-engine](timer-engine.md) | countdown, modes, finish handoff, title/ring updates |
| data-ui | [todo-list](todo-list.md) | today's todo items, current item, rendering, actions |
| data | [persistence](persistence.md) | per-day localStorage snapshot load/save |
| audio | [audio-cue](audio-cue.md) | synthesized finish chime |
| ui | [toast](toast.md) | transient message + action button |
| ui | [ui-shell](ui-shell.md) | page shell, CSS theme/layout, DOM ids, date header |

Generated index: [`_index.md`](_index.md) (`node _tools/index.mjs system-map/COMPONENTS`).

## How to update

1. Find candidate cards from `../CHANGE-IMPACT.md`; verify against source lines.
2. Edit the card's Shape/Hits/Does not hit; `status: needs-recheck` while stale, then
   `verified` with a fresh date and commit. Keep citations exact.
3. Rebuild `_index.md`; run `node _tools/links.mjs` from `icm/`.

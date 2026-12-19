# processes - the real movements

One job: one card per movement that actually runs in `index.html`. Only real flows:
the focus/break session, todo task lifecycle, and the persistence cycle. Generated
index: [`_index.md`](_index.md) (`node _tools/index.mjs system-map/processes`).

| Process | Starts with | Ends with |
|---|---|---|
| [focus-session](focus-session.md) | start/pause/mode buttons | finish -> chime, toast, next mode standby |
| [task-lifecycle](task-lifecycle.md) | add form / list actions | saved, re-rendered todo list |
| [state-persistence](state-persistence.md) | page boot | loaded state, write-through saves |

Use `../../_templates/process.md` when adding a card; name objects in `consumes` /
`produces` frontmatter as relative links and cite `index.html:NN` in Steps.

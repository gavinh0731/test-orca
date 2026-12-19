# _meta - rules that do not change per run

Read only the file your step needs.

| File | Answers |
|---|---|
| `conventions.md` | naming, IDs, dates, frontmatter, ownership, generated files |
| `work-item-schema.md` | Work Item fields, status meanings and allowed combinations |
| `task-schema.md` | Task fields, dependencies, claim fields and readiness |
| `state-machine.md` | every allowed transition, actor, guard and side effect |
| `approval-and-change.md` | human gates, exact-wording rule, skips, change proposals |

These are factory rules. A blank instance comes from `../_templates/`, never from here.
If a rule here changes, check `../pipeline/`, `../agents/` and `../_templates/` for the
same fact and keep one home for it: the rule lives here, the others link here.

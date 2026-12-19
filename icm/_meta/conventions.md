# Conventions

Small, fixed rules. Everything else in `_meta/` depends on them.

## Naming and IDs

- Work Item ID: `ORCA-###`, zero-padded three digits, one counter for all types
  (`ORCA-001`, `ORCA-002`, ...). The ID is never reused.
- Task ID: `TASK-###`, unique **within** its Work Item. A global reference is
  `ORCA-001/TASK-003`.
- Defect ID: `DEF-###`, unique within a Work Item, recorded in that item's
  `validation.md`.
- Work Item types: `FEATURE`, `BUG`, `IMPROVEMENT`.
- Priorities: `LOW`, `NORMAL`, `HIGH`, `URGENT`.
- Stages: `ARCHITECTURE`, `PLANNING`, `DEVELOPMENT`, `VALIDATION`.
- Work Item `current_stage`: one of the stages, or `NONE` before routing, or `DONE`
  after closure.
- Folders and files: lowercase kebab-case (`work-items/ORCA-001/`). Stage folders use
  `NN_name` (`pipeline/01_architecture/`). Record IDs stay uppercase.

## Dates and timestamps

- Date fields use `YYYY-MM-DD` from the system clock. Never invent a time or a
  timestamp; if a real time is needed use ISO-8601 local time from the system.
- `created` and `updated` in Work Item `CONTEXT.md` are dates. `claimed_at`,
  `last_heartbeat`, `expires_at` in Tasks are ISO-8601 timestamps written by
  `_tools/claim_task.mjs`.

## Frontmatter

- Scalar fields are one `key: value` line. Lists use inline YAML form `[a, b]` or
  `[]`. Booleans/numbers are plain. Strings with `#`, `:` or leading brackets must be
  quoted. Multi-line text belongs in the body, not frontmatter.
- The tools parse only this flat subset; do not add nested YAML to Work Item or Task
  frontmatter.
- In Markdown body, citations to product source use `` `index.html:NN` `` or a range
  `` `index.html:NN-MM` ``. They are claims that must be re-checked when the source
  changes.

## One home per fact

| Fact | Home |
|---|---|
| Work Item fields and status | `work-items/ORCA-###/CONTEXT.md` frontmatter |
| Requirement and acceptance criteria | `work-items/ORCA-###/requirement.md` |
| Architecture analysis and design | `work-items/ORCA-###/architecture.md` |
| Plan and task breakdown | `work-items/ORCA-###/plan.md` + `tasks/TASK-###.md` |
| Per-task progress and evidence | the Task file's `## Progress` and `## Result` sections |
| Integration evidence and review summary | `work-items/ORCA-###/development.md` |
| Validation results and defects | `work-items/ORCA-###/validation.md` |
| Human gate decisions | `work-items/ORCA-###/approval-log.md` |
| State changes and skips | `work-items/ORCA-###/stage-log.md` |
| State/transition rules | `_meta/state-machine.md` |
| System facts | `system-map/` (cites `index.html`; never duplicated in a Work Item) |
| Reusable standards | `knowledge/` |
| Cross-item views | `_index/` (generated) |

If two places disagree, the owning file wins and the other is corrected; never create
a third copy.

## Generated files

`_index/work-items.md`, `_index/ready-tasks.md`, `work-items/_index.md`,
`system-map/COMPONENTS/_index.md`, `system-map/processes/_index.md` and any `_index.md`
are generated. Rebuild them after any state change; never hand-edit.

## Ownership

| Actor | May write | Must not write |
|---|---|---|
| Intake | new `work-items/ORCA-###/` from template; `requirement.md`; triage fields; route + skip record; `stage-log.md` | analysis, plan, task evidence, validation verdict |
| Architect | `architecture.md`; its stage status/stage-log entries | product code, plan, validation, approvals |
| Planner | `plan.md`; `tasks/TASK-###.md` (structure and initial TODOs); its stage entries | product code, architecture, requirement, validation |
| Engineer | approved product code; claimed Task `## Progress` / `## Result` and status IN_PROGRESS→REVIEW; `development.md` entries | requirement, architecture, plan scope, validation verdict, approvals |
| Reviewer (an agent other than the implementer) | Task `reviewed_by`, `review_result`; Task REVIEW→DONE | rewriting implementation evidence |
| QA | `validation.md`; defect records; return/fail transitions; Task fields only as stated in `state-machine.md` | product code, approvals, closure |
| Coordinator | state fields and `stage-log.md` strictly per `state-machine.md`; generated indexes | requirements, designs, product code, approval decisions |
| Human owner | `approval-log.md` decision entries (through an agent recording their exact words); `CANCELLED` decision | agent-owned deliverables |

## Commands

Run from the `icm/` workspace root. This environment has Node.js and no Python, so the
workspace tools are dependency-free Node ESM scripts in `_tools/` (documented deviation
from the ICM skill's Python defaults):

```
node _tools/work_index.mjs [--check]
node _tools/index.mjs <folder> [...]
node _tools/links.mjs
node _tools/claim_task.mjs <command> ...
```

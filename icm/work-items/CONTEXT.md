# Work Items - the Record Library

One job: hold one durable record per `ORCA-###` Work Item, so any agent can recover
the full state from disk without the earlier chat. A Work Item is the unit of work
for a feature, improvement or bug fix; its Tasks are the claimable units an Engineer
executes.

## Contract

- Create a new folder `ORCA-###/` by copying the Intake record files from
  `../_templates/work-item/`; stage agents copy deliverable starters from
  `../_templates/records/` when producing them. Never start from a blank page and
  never reuse an ID. IDs come from `../_meta/conventions.md`.
- `ORCA-###/CONTEXT.md` holds the Work Item frontmatter (single source of truth for
  `status`, `current_stage`, `route`, `priority`, `dependencies`, etc.). Fields and
  allowed values: `../_meta/work-item-schema.md`.
- Legal state changes, gates and skip records: `../_meta/state-machine.md`.
- Human decisions live only in `approval-log.md`; state history and skips live only
  in `stage-log.md`. Both are append-only.
- Approved deliverables are never overwritten. New facts go through
  `../_meta/approval-and-change.md`.
- `tasks/` holds one `TASK-###.md` per Task, created during stage 02 and copied from
  `../_templates/task.md`. Task fields: `../_meta/task-schema.md`.
- `tasks/.claims/TASK-###.lock` is a live lease owned only by
  `node _tools/claim_task.mjs`; never edit or delete a lock by hand.

## Folder map

| Path | Written by | Purpose |
|---|---|---|
| `ORCA-###/CONTEXT.md` | Intake; state fields by Coordinator/current stage | Record card, metadata, current blocker, reading map |
| `ORCA-###/requirement.md` | Intake | Problem, expected behavior, scope, constraints, `AC-n` |
| `ORCA-###/architecture.md` | Architect | Impact analysis, design, technical review (or LITE note) |
| `ORCA-###/plan.md` | Planner | Strategy, task map, AC coverage, test strategy |
| `ORCA-###/tasks/TASK-###.md` | Planner; Engineers/Reviewers per rules | Task contract, progress, result, review |
| `ORCA-###/development.md` | Engineers / Coordinator at stage close | Integration, files, checks, review results |
| `ORCA-###/validation.md` | QA | AC results, checks, defects `DEF-###`, recommendation |
| `ORCA-###/approval-log.md` | Receiving agent records exact human wording | Gate and change decisions |
| `ORCA-###/stage-log.md` | Intake, stage agents, Coordinator, claim tool | State, skip, gate and blocker history |
| `_index.md` | `node _tools/index.mjs work-items` | Generated listing of records; never edit |
| `../_index/work-items.md` | `node _tools/work_index.mjs` | Generated cross-item status table |
| `../_index/ready-tasks.md` | `node _tools/work_index.mjs` | Generated pickable Task list and stale claims |

## Lifecycle at a glance

`NEW` -> `TRIAGE` -> `READY` -> (stage work) -> `REVIEW` -> human gate -> next stage
-> `VALIDATING` -> `REVIEW` -> `G3-CLOSURE` -> `COMPLETED`. A `BUG` that meets every
`ROUTE-BUG-SIMPLE` condition skips `ARCHITECTURE` with a mandatory skip record; an
`IMPROVEMENT` may use `LITE` architecture. `BLOCKED` pauses any non-terminal state;
`CANCELLED` is terminal. Details: `../meta/state-machine.md` and
`../pipeline/CONTEXT.md`.

## Commands (run from `icm/`)

```
node _tools/work_index.mjs            # validate and rebuild _index/work-items.md + ready-tasks.md
node _tools/work_index.mjs --check    # validate only, exit 1 on invariant errors
node _tools/index.mjs work-items      # rebuild work-items/_index.md
node _tools/links.mjs                 # check links and contract inputs
node _tools/claim_task.mjs --help     # atomic Task claim / heartbeat / release
```

## How to start or resume

1. Read `../_index/work-items.md`, then the item's `CONTEXT.md`, `stage-log.md` and
   `approval-log.md`.
2. Open the role contract for the actor named in `../agents/CONTEXT.md`.
3. Follow that stage's contract in `../pipeline/`; load only the inputs it names.
4. A cold agent never relies on chat memory: the record, logs and Task files are the
   state.

## Adding a Work Item

1. Intake assigns the next unused `ORCA-###` and copies the Intake files from
   `../_templates/work-item/` into `work-items/ORCA-###/`.
2. Fill `CONTEXT.md`, `requirement.md`, triage fields, `route`, `architecture_mode`,
   and append `CREATE`, `ROUTE`, `TRIAGE -> READY` events as they occur.
3. Rebuild indexes with `node _tools/work_index.mjs` and `node _tools/index.mjs
   work-items`; run `node _tools/work_index.mjs --check` and `node _tools/links.mjs`.
4. Report the record path, route rule and open questions to the human owner.

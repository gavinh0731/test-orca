# State machine

Every transition below is normative. `work_index.mjs --check` enforces the invariants
it can read from disk; the rest is checked by the named actor and a person at the gate.
"Human" means the project owner; an agent records the owner's **exact wording**.

## Gates (human approval is mandatory)

| Gate | When | Named deliverable | Approving record |
|---|---|---|---|
| `G1-ARCHITECTURE` | Stage 01 `REVIEW` (only if `ARCHITECTURE` is in `route`; FULL or LITE) | `architecture.md` v1 | `approval-log.md` row `G1-ARCHITECTURE ... APPROVED` |
| `G2-PLAN` | Stage 02 `REVIEW` | `plan.md` v1 + its Tasks | `approval-log.md` row `G2-PLAN ... APPROVED` |
| `G3-CLOSURE` | Stage 04 `REVIEW` after QA recommends PASS | `validation.md` v1 | `approval-log.md` row `G3-CLOSURE ... APPROVED` |

`approval-log.md` decision lines use this pipe format so the validator can read them:

```
- YYYY-MM-DD | G1-ARCHITECTURE | architecture.md v1 | APPROVED | exact user wording | recorded by <agent>
```

Allowed decision words: `APPROVED`, `REJECTED`, `REVISION_REQUESTED`. A rejected or
revision-requested gate never counts as approved. Never invent wording; if the user has
not clearly approved the named Task/Work Item and named deliverable/version, stop and
ask. Route exceptions additionally use gate id `ROUTE-EXCEPTION` with the same format.

## Work Item transitions

| From -> To | Stage after | Actor | Guard / required evidence | Side effects |
|---|---|---|---|---|
| (create) -> `NEW` | `NONE` | Intake | Template copied to a new unused `ORCA-###`; `created`/`updated` set | `stage-log`: `CREATE` |
| `NEW` -> `TRIAGE` | `NONE` | Intake | Request clarified enough to classify | `stage-log` |
| `TRIAGE` -> `READY` | first stage in `route` | Intake | Type, priority, description set; `requirement.md` has >=1 testable `AC-n`; `route` + `architecture_mode` set; if `SKIPPED`, complete skip record (see below); no unmet Work Item dependency required to start | `stage-log`: `ROUTE`; if first stage is PLANNING, G2 still applies later |
| `TRIAGE` -> `BLOCKED` | `NONE` | Intake/Coordinator | Missing info recorded in `CONTEXT.md` blocker + `stage-log` | blocker, owner, needed action recorded |
| `READY` -> `IN_PROGRESS` | unchanged | Stage owner: Architect, Planner; for DEVELOPMENT an Engineer claim | Stage inputs exist; for DEVELOPMENT done only by `claim_task.mjs` on a Task | `assignee` set (except DEVELOPMENT); `stage-log`: `START` |
| `READY` -> `BLOCKED` | unchanged | Stage owner/Coordinator | Blocker recorded | `stage-log` |
| `IN_PROGRESS` -> `REVIEW` | `ARCHITECTURE` | Architect | `architecture.md` complete (FULL sections, or LITE impact + technical note) | Gate `G1` pending; `stage-log`: `DELIVERABLE` |
| `IN_PROGRESS` -> `REVIEW` | `PLANNING` | Planner | `plan.md` + >=1 `tasks/TASK-###.md` (all `TODO`), criteria present | Gate `G2` pending; `stage-log`: `DELIVERABLE` |
| `IN_PROGRESS` -> `VALIDATING` | `VALIDATION` | Coordinator (or Engineer handoff checked by Coordinator) | All Tasks `DONE`; `development.md` present with review outcomes; no Task `IN_PROGRESS`/`REVIEW`/`BLOCKED` | `stage-log`: `TO_VALIDATION` |
| `IN_PROGRESS` -> `VALIDATING` via QA? | - | - | Only through the row above; QA never validates an item with open Tasks | - |
| `IN_PROGRESS` -> `BLOCKED` | unchanged | Stage owner | Blocker recorded | `stage-log` |
| `REVIEW` -> `READY` | next stage | Coordinator | Valid `APPROVED` row for the stage's gate in `approval-log.md`, exact wording present | Architecture -> `PLANNING`; Planning -> `DEVELOPMENT` and dependency-free Tasks become `READY`; `stage-log`: `GATE_PASS` |
| `REVIEW` -> `IN_PROGRESS` | unchanged | Stage owner | Valid `REJECTED`/`REVISION_REQUESTED` row naming the revision ask | Gate document revised in place only while unapproved; `stage-log`: `REVISION` |
| `REVIEW` -> `BLOCKED` | unchanged | Coordinator | Blocker recorded | `stage-log` |
| `VALIDATING` -> `REVIEW` | `VALIDATION` | QA | `validation.md` complete: every AC has PASS/FAIL/BLOCKED/NOT TESTED, no unresolved FAIL, recommendation `PASS` or `CONDITIONAL PASS` with disclosed conditions | Gate `G3` pending; `stage-log`: `QA_PASS` |
| `VALIDATING` -> `READY` | `DEVELOPMENT` | QA | `validation.md` records >=1 `DEF-###` and recommendation `FAIL`; defects described with reproduction | Return to DEVELOPMENT only; architecture/plan stay; `stage-log`: `QA_FAIL` |
| `VALIDATING` -> `BLOCKED` | `VALIDATION` | QA | Blocker recorded in `validation.md` + `CONTEXT.md` | `stage-log` |
| `REVIEW` -> `COMPLETED` | `DONE` | Coordinator | `G3-CLOSURE ... APPROVED` row naming `validation.md` v1 and exact user wording | `stage-log`: `CLOSED`; `updated` set |
| `BLOCKED` -> prior status | unchanged | Coordinator/stage owner | Blocker resolved; resolution written in `stage-log`; guards for prior status hold again | `stage-log`: `UNBLOCKED` |
| any non-terminal -> `CANCELLED` | frozen | Coordinator on explicit human instruction | Exact human wording recorded; all `IN_PROGRESS` Tasks released to `BLOCKED` first; reason recorded | `stage-log`: `CANCELLED`; Tasks frozen |

`COMPLETED` and `CANCELLED` are terminal. Reopening a completed item requires a new
Work Item linked in `dependencies` or a human-approved change proposal.

## Task transitions

| From -> To | Actor | Guard / required evidence | Side effects |
|---|---|---|---|
| (create) -> `TODO` | Planner | Work Item in `IN_PROGRESS`, stage `PLANNING`, plan draft | Planner owns Task content; no claim fields set |
| `TODO` -> `READY` | Planner (after G2) / Coordinator | Plan approved (stage `DEVELOPMENT`); all `depends_on` `DONE`; item status `READY` or `IN_PROGRESS`; no blocker | `updated` set |
| `TODO` -> `BLOCKED` | Planner/Coordinator | Reason in `blocker` + Progress | `stage-log` or Progress note |
| `READY` -> `IN_PROGRESS` | Engineer via `claim_task.mjs claim` only | Task `READY`; deps `DONE`; item stage `DEVELOPMENT`, status `READY` or `IN_PROGRESS`; no live lock; if item READY, it becomes `IN_PROGRESS` | Exclusive lock; claim fields; `attempts += 1`; Progress line; `stage-log` |
| `IN_PROGRESS` -> `REVIEW` | Claiming Engineer via `claim_task.mjs release --status REVIEW` | `## Result` filled with files, checks actually run, limitations/deviation; lock released; implementer kept in `assignee` | Progress line; next reviewer can act |
| `IN_PROGRESS` -> `BLOCKED` | Claiming Engineer via `release --status BLOCKED --note ...` | `--note` explains blocker, owner, next action; `blocker` set; lock released, `assignee: null` | Progress line |
| `IN_PROGRESS` -> `READY` | Claiming Engineer via `release --status READY [--note ...]` | Voluntary handoff; optional note says state/progress; lock released, claim fields cleared | Progress line |
| `REVIEW` -> `DONE` | Reviewer (agent id different from `assignee`) | Code review passed; `reviewed_by`, `review_result: pass`, `## Review` filled; evidence matches changes | Coordinator then promotes newly unblocked Tasks to `READY` and, if no Task is `IN_PROGRESS`/`REVIEW`, sets the Work Item `READY` (or moves it to `VALIDATING` when all Tasks are `DONE` and `development.md` exists); `stage-log`: `STATUS` |
| `REVIEW` -> `READY` | Reviewer | `review_result: changes_requested`, findings appended to Progress; `assignee: null`, `reviewed_by` set | Engineer re-claims; another attempt |
| `BLOCKED` -> `READY` or `TODO` | Coordinator/Planner | Resolution recorded; deps guard checked again | `blocker: null` |
| any non-DONE -> `BLOCKED` on cancel | Coordinator via `claim_task.mjs release --status BLOCKED` | Only when Work Item is being cancelled | Frozen, no longer listed ready |

A `DONE` Task is never edited except appending clarifications to `## Progress`; reopen
by a new `FIX` Task referencing the defect or plan addendum. If a verified fix changes
approved scope, follow `approval-and-change.md`.

### State sync performed by `claim_task.mjs`

- `claim` accepts only a `READY` Task (or an expired `IN_PROGRESS` lease with
  `--reclaim-expired`) in a `DEVELOPMENT` Work Item whose status is `READY` or
  `IN_PROGRESS`. It creates the lock exclusively (`wx`), moves the Task to
  `IN_PROGRESS`, increments `attempts`, writes claim fields and a `CLAIM` Progress
  line. If the Work Item was `READY`, it also moves the item to `IN_PROGRESS` and
  appends `START` to `stage-log.md`; otherwise only `updated` changes.
- `heartbeat` extends the lease only for the current agent + token. An expired lease
  may be reclaimed only with `--reclaim-expired` by an Engineer; the old token and
  claim fields are replaced, so the old holder's `heartbeat`/`release` fails (fenced).
- `release` requires the current agent + token, removes the lock, clears claim fields
  and appends a `RELEASE` Progress line. For `READY`, `REVIEW` or `BLOCKED` while the
  Work Item is in `DEVELOPMENT` and currently `READY`/`IN_PROGRESS`, the tool
  re-derives the Work Item status from its Tasks and appends a `STATUS` line to
  `stage-log.md` when it changes:
  1. any Task `IN_PROGRESS` or `REVIEW` -> Work Item `IN_PROGRESS`;
  2. otherwise any Task `READY` -> Work Item `READY`;
  3. otherwise any Task `BLOCKED` -> Work Item `BLOCKED`;
  4. otherwise unchanged (Coordinator moves to validation or resolves blockers).
- The tool never changes `current_stage`, promotes `TODO` Tasks, writes
  `approval-log.md`, or closes an item.

## Skip record (mandatory in `stage-log.md`)

Required for `architecture_mode: SKIPPED`, and for `LITE` the shortened scope is noted
in `architecture.md` + `stage-log.md`:

```
- YYYY-MM-DD | SKIP ARCHITECTURE | rule=ROUTE-BUG-SIMPLE | reason=... | risk=LOW: ... | downstream=PLANNING gets <affected component, acceptance criteria, constraints> | decided_by=<Intake agent id> | human_approval=<n/a-rule | ROUTE-EXCEPTION row>
```

A skip is valid only if the rule in `pipeline/CONTEXT.md` is met in full. Missing
reason, risk, downstream confirmation or traceability = not a valid skip; set
`TRIAGE`/`BLOCKED` or use full route. Never skip `PLANNING`, `DEVELOPMENT` or
`VALIDATION`, and never skip a human gate that applies.

## Validator-enforced invariants (`work_index.mjs --check`)

1. IDs and enums match the schemas; `id`/`task_id` match folder/file names.
2. Work Item `status` is allowed for its `current_stage` (schema cheat sheet).
3. `route` contains `PLANNING, DEVELOPMENT, VALIDATION` in order, optionally prefixed
   by `ARCHITECTURE`; `architecture_mode` agrees with `route`.
4. G1 approval exists once an architecture-routed item is past `ARCHITECTURE`; G2
   approval exists once an item is in `DEVELOPMENT`; G3 approval exists when
   `COMPLETED`.
5. Skipped architecture has a valid `SKIP ARCHITECTURE` line in `stage-log.md`.
6. Task deps exist, are not self, and form no cycle; a `READY`/`IN_PROGRESS`/`REVIEW`/
   `DONE` Task has all deps `DONE` (except deps of a `BLOCKED` task).
7. `IN_PROGRESS` Task has `claimed_by`, claim token/timestamps and a matching lock
   file; no other status has a lock. `REVIEW`/`DONE` have evidence and valid
   `review_result`; `DONE` has `reviewed_by != assignee`.
8. In `DEVELOPMENT`: `READY` item has no Task `IN_PROGRESS`/`REVIEW`; `IN_PROGRESS`
   item has at least one Task `IN_PROGRESS`/`REVIEW`; all Tasks `DONE` requires stage
   `VALIDATION` or later.
9. `related_components` slugs exist in `system-map/COMPONENTS/`.
10. Work Items with `status` `READY`/`IN_PROGRESS`/`REVIEW`/`VALIDATING`/`COMPLETED`
    have every listed Work Item dependency `COMPLETED`; an expired lease is reported
    as a warning and a stale claim in `_index/ready-tasks.md`.
11. Generated `_index/` files match a fresh build.

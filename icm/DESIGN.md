# Orca ICM Workspace - Design Record

This is the design record for the `icm/` workspace: why it is shaped this way, what
each part owns, what was verified, and what is still open. It is a map of the design;
normative rules live in the linked files and are not duplicated here.

- Baseline product: `../index.html`, 838 content lines, commit `29049e7` (2026-12-18).
- Workspace root: `icm/`; entry point: [AGENTS.md](AGENTS.md).
- Design date: 2026-12-19.
- Status: all five forms/supporting tools built and walk-tested; Phase 1 boundaries and
  open questions listed in section 13.

## 1. Context and constraints

The repository is an existing one-file browser app, not a greenfield project. Phase A
inspection found:

| Item | Observed state |
|---|---|
| Product source | Tracked `index.html` only; static Pomodoro timer + daily todo list, inline CSS/JS, `localStorage` persistence, no build, no packages, no network calls |
| Pre-existing root workflow | Untracked `AGENTS.md`, `.opencode/`, `docs/tasks/` - outside `icm/`, left untouched |
| Runtime | Node.js `v26.14.0` present; no Python installed |
| Repository status | Untracked root workflow files plus new `icm/`; tracked `index.html` unmodified at `29049e7` |

Hard constraints accepted for this design:

1. Do not modify or break `index.html` or the pre-existing root workflow files.
2. Phase 1 uses exactly four ICM forms: **Pipeline**, **System Map**, **Record
   Library**, **Knowledge Bundle**. Umbrella and Context Map are intentionally excluded.
3. Only four stages: `01_architecture`, `02_planning`, `03_development`,
   `04_validation`. No initiation, release, deployment or maintenance stage.
4. Conditional routing only as approved: simple `BUG` may skip `ARCHITECTURE` with a
   mandatory skip record; low-risk `IMPROVEMENT` may use `LITE` architecture. Mandatory
   stages and human gates are never skipped.
5. IDs `ORCA-###` for Work Items; types `FEATURE | BUG | IMPROVEMENT`; Work Item
   statuses exactly `NEW, TRIAGE, READY, IN_PROGRESS, BLOCKED, REVIEW, VALIDATING,
   COMPLETED, CANCELLED`; Task statuses exactly `TODO, READY, IN_PROGRESS, BLOCKED,
   REVIEW, DONE`; Task execution role `engineer`.
6. claiming is concurrency-safe and work is resumable from disk with no chat memory.
7. The System Map describes only the real source; uncertain facts are marked
   `UNKNOWN` / `NEEDS_ANALYSIS`, never invented.

### Deliverables and their homes

| Requested deliverable | Home |
|---|---|
| ICM design | this file, [CONTEXT.md](CONTEXT.md), [AGENTS.md](AGENTS.md) |
| Directory structure | section 3 below; every folder has a `CONTEXT.md` |
| Pipeline specification | [pipeline/CONTEXT.md](pipeline/CONTEXT.md) and stage contracts |
| Work Item schema | [_meta/work-item-schema.md](_meta/work-item-schema.md) |
| Task schema | [_meta/task-schema.md](_meta/task-schema.md) |
| State transition rules | [_meta/state-machine.md](_meta/state-machine.md) |
| Agent protocol | [agents/CONTEXT.md](agents/CONTEXT.md) and role contracts |
| System Map specification | [system-map/CONTEXT.md](system-map/CONTEXT.md), [system-map/SYSTEM.md](system-map/SYSTEM.md) |
| Walk-test results | [verification/walk-test-results.md](verification/walk-test-results.md) |
| Unresolved design questions | section 13 below |

## 2. ICM design and layer mapping

### The four forms in use

| Form | Home | One job |
|---|---|---|
| Pipeline | `pipeline/` | the four stage contracts, routing rules and exit conditions |
| System Map | `system-map/` | what the real Orca system is today and what a change hits |
| Record Library | `work-items/` | one durable record folder per `ORCA-###` Work Item, with its Tasks |
| Knowledge Bundle | `knowledge/` | reusable standards and guidelines that are never copied per item |

**Why no Umbrella or Context Map in Phase 1:** there is one product, one pipeline and
one workspace root. An Umbrella would only be needed to route across several
pipelines/products, and a Context Map to route across several workspaces. Their
routing job is done by [AGENTS.md](AGENTS.md) plus the generated indexes. This is a
deliberate Phase 1 boundary, revisited in open question Q1.

### Layer mapping

| ICM layer | Files |
|---|---|
| Catalog (route only: "where do I go?") | [AGENTS.md](AGENTS.md), [CONTEXT.md](CONTEXT.md), every folder `CONTEXT.md`, [system-map/SYSTEM.md](system-map/SYSTEM.md), generated `_index.md` / `_index/` views |
| Contract (one job each) | stage contracts under `pipeline/`, role contracts under `agents/`, record contracts (`work-items/CONTEXT.md`, schemas) |
| Factory (stable across runs) | `_meta/`, `_templates/`, `_tools/`, `knowledge/`, pipeline rules, System Map cards |
| Product (one run) | one `work-items/ORCA-###/` folder and its artifacts; generated `_index/` views |

Two invariants shape everything:

- **Status lives on disk.** Work Item status is the `status:` field in
  `work-items/ORCA-###/CONTEXT.md`; Task status is the `status:` field in its Task
  file. Generated indexes and the System Map are derived or verified views, never
  hand-edited state.
- **One home per fact.** Requirement lives in `requirement.md`; decisions in
  `approval-log.md`; state history and skips in `stage-log.md`; system facts in
  `system-map/`; standards in `knowledge/`. A disagreeing copy is corrected, never
  kept as a third source. The full table is in
  [_meta/conventions.md](_meta/conventions.md).

## 3. Directory structure

```
icm/
  AGENTS.md                     entry point and router
  CONTEXT.md                    workspace in one screen: forms, layers, commands
  DESIGN.md                     this design record
  _meta/                        stable rules
    CONTEXT.md                  index of rules
    conventions.md              IDs, naming, dates, frontmatter subset, ownership, commands
    work-item-schema.md         Work Item fields, folder contents, statuses by stage
    task-schema.md              Task fields, body sections, claim/readiness rules
    state-machine.md            legal transitions, gates, skip record, validator invariants
    approval-and-change.md      human gates, change proposals, scope control, blockers
  _templates/                   blank starters; copied, never edited in place
    component.md                new System Map component card
    process.md                  new System Map process card
    task.md                     Task starter
    work-item/                  Intake-only record files: CONTEXT.md, requirement.md,
                                approval-log.md, stage-log.md
    records/                    deliverable starters written by later stages:
                                architecture.md, plan.md, development.md, validation.md
  pipeline/                     Pipeline form
    CONTEXT.md                  stage map, conditional routes, skip record rules
    01_architecture/CONTEXT.md  + references/architecture-checklist.md
    02_planning/CONTEXT.md      + references/planning-checklist.md
    03_development/CONTEXT.md   (no reference subfolder; uses knowledge/ + Task/Reviewer rules)
    04_validation/CONTEXT.md    + references/manual-test-checklist.md
  agents/                       agent protocol (cold-start contracts)
    CONTEXT.md                  cold start, role routing, boundaries, agent id format
    intake.md  architect.md  planner.md  engineer.md  qa.md  coordinator.md
  work-items/                   Record Library form
    CONTEXT.md                  record contract, folder map, commands
    _index.md                   generated listing
    ORCA-###/                   one folder per Work Item (created by Intake on demand)
      CONTEXT.md  requirement.md  approval-log.md  stage-log.md
      architecture.md  plan.md  development.md  validation.md   (as routed/needed)
      tasks/TASK-###.md  tasks/.claims/TASK-###.lock
  system-map/                   System Map form (verified against real index.html)
    CONTEXT.md                  walk order, universes, name collisions, update protocol
    SYSTEM.md                   map entry and status
    INTERFACES.md  DEPENDENCIES.md  CHANGE-IMPACT.md
    COMPONENTS/                 CONTEXT.md, _index.md, six component cards
    processes/                  CONTEXT.md, _index.md, three process cards
  knowledge/                    Knowledge Bundle form
    CONTEXT.md  coding-standards.md  architecture-rules.md
    development-guidelines.md  testing-standards.md
  _index/                       generated cross-record views (never edit)
    work-items.md  ready-tasks.md
  _tools/                       Node ESM workspace tools (see section 10)
    lib.mjs  work_index.mjs  claim_task.mjs  index.mjs  links.mjs
  verification/                 evidence, not specification
    CONTEXT.md  walk-test-results.md
```

Notes:

- **Template split:** `_templates/work-item/` contains only the files Intake copies
  when creating a Work Item (`CONTEXT.md`, `requirement.md`, `approval-log.md`,
  `stage-log.md`). Deliverable starters are in `_templates/records/` and are copied
  by the stage that produces them. This prevents a new Work Item from carrying blank
  `architecture.md` / `plan.md` files that would make a skipped stage look present.
- `_templates/` is excluded from link checking by design (its placeholders describe
  future files); every other folder, including `work-items/` and `verification/`, is
  checked.
- No placeholder Work Items are stored in the repository; `work-items/` holds only
  `CONTEXT.md` and the generated `_index.md` until real intake happens.

## 4. Pipeline design

Normative: [pipeline/CONTEXT.md](pipeline/CONTEXT.md) and each stage `CONTEXT.md`.

| Stage | Job | Deliverable in Work Item folder | Exit |
|---|---|---|---|
| `01_architecture` | understand impact, design smallest solution | `architecture.md` | human gate `G1-ARCHITECTURE` |
| `02_planning` | decompose approved scope into claimable Tasks | `plan.md` + `tasks/TASK-###.md` | human gate `G2-PLAN` |
| `03_development` | implement, integrate, independently review | code changes, Task evidence, `development.md` | all Tasks `DONE`, reviewed, evidence complete |
| `04_validation` | independently verify and prepare closure | `validation.md`, defects | QA `PASS`, then human gate `G3-CLOSURE` |

No stage exists for initiation, release, deployment, maintenance or product lifecycle.
Every feature request and bug report is a new Work Item; the pipeline is entered at the
first routed stage. Each stage agent loads only its contract and the named inputs, not
other Work Items or the whole workspace.

### Routing rules

The route is fixed at `TRIAGE` and written to Work Item frontmatter (`route`,
`architecture_mode`) and `stage-log.md`. `PLANNING -> DEVELOPMENT -> VALIDATION` is
mandatory for every Work Item.

| Case | Rule id | Route | `architecture_mode` | Gates |
|---|---|---|---|---|
| Any `FEATURE` | `ROUTE-FEATURE-FULL` | ARCHITECTURE -> PLANNING -> DEVELOPMENT -> VALIDATION | `FULL` | G1, G2, G3 |
| `BUG` meeting every simple-bug condition | `ROUTE-BUG-SIMPLE` | PLANNING -> DEVELOPMENT -> VALIDATION | `SKIPPED` | skip record, G2, G3 |
| Any other `BUG` | `ROUTE-BUG-FULL` | full | `FULL` | G1, G2, G3 |
| `IMPROVEMENT` meeting every low-risk condition | `ROUTE-IMPROVEMENT-LITE` | full | `LITE` | G1, G2, G3 |
| Any other `IMPROVEMENT` | `ROUTE-IMPROVEMENT-FULL` | full | `FULL` | G1, G2, G3 |
| Unclear / doubt / conditions not all true | default | full | `FULL` | G1, G2, G3 |

`ROUTE-BUG-SIMPLE` requires all of: reproducible bug with clear expected/actual; System
Map identifies affected components and no new component/interface/data model is needed;
no change to interfaces, storage key/schema, unrelated UI behavior, or dependencies; no
security/privacy/data-loss impact and no migration; localized fix (at most two Tasks in
one component) with testable criteria including a regression check. Any doubt means the
full route.

`ROUTE-IMPROVEMENT-LITE` requires all of: improves existing behavior (not a new
feature/component); changes no interface contract, storage schema, dependency or
security boundary and is easily reversible; affected components/interfaces/behavior are
confirmed from the map with no load-bearing `NEEDS_ANALYSIS`; `architecture.md` still
contains requirement analysis, existing behavior, cited impact analysis, technical note
and test strategy (only the long alternatives section may be shortened).

Anything outside these rules requires a `ROUTE-EXCEPTION ... APPROVED` record in
`approval-log.md` before triage can finish.

### Skip record (mandatory when `architecture_mode: SKIPPED`)

Appended to `stage-log.md`:

```
- YYYY-MM-DD | SKIP ARCHITECTURE | rule=ROUTE-BUG-SIMPLE | reason=... | risk=LOW: ... | downstream=PLANNING gets <affected components, acceptance criteria, constraints> | decided_by=<Intake agent id> | human_approval=<n/a-rule | ROUTE-EXCEPTION row>
```

Missing reason, risk judgment, downstream confirmation or traceability makes the skip
invalid; the validator rejects an incomplete record. `PLANNING`, `DEVELOPMENT`,
`VALIDATION` and all applicable human gates are never skipped - not even for simple
bugs or LITE improvements. `LITE` still requires `G1-ARCHITECTURE`.

## 5. Work Item schema and lifecycle

Normative: [_meta/work-item-schema.md](_meta/work-item-schema.md). Single source of
truth: frontmatter of `work-items/ORCA-###/CONTEXT.md` (flat YAML subset only).

Fields: `id`, `title`, `type` (`FEATURE|BUG|IMPROVEMENT`), `description`, `priority`
(`LOW|NORMAL|HIGH|URGENT`), `status`, `current_stage`, `route`, `architecture_mode`
(`FULL|LITE|SKIPPED|null`), `assignee`, `dependencies` (list of `ORCA-###` or `[]`),
`requester`, `created`, `updated`.

Status meanings and allowed stages (`work_index.mjs --check` enforces this):

| Status | Meaning | Allowed `current_stage` |
|---|---|---|
| `NEW` | Registered, not yet triaged | `NONE` |
| `TRIAGE` | Classifying, routing, writing testable AC | `NONE` |
| `READY` | Routed and waiting for the current stage's agent; in DEVELOPMENT, pickable work exists | `ARCHITECTURE`, `PLANNING`, `DEVELOPMENT` |
| `IN_PROGRESS` | Stage deliverable being produced, or at least one Task `IN_PROGRESS`/`REVIEW` | `ARCHITECTURE`, `PLANNING`, `DEVELOPMENT` |
| `BLOCKED` | Cannot proceed; blocker, impact, owner, needed action recorded | any non-`DONE` stage or `NONE` |
| `REVIEW` | Deliverable complete, waiting for a named human gate | `ARCHITECTURE`, `PLANNING`, `VALIDATION` |
| `VALIDATING` | QA is verifying in stage 04 | `VALIDATION` |
| `COMPLETED` | Human closure approval recorded | `DONE` |
| `CANCELLED` | Human cancelled; open Tasks frozen | frozen stage |

`COMPLETED` and `CANCELLED` are terminal. Reopening requires a new Work Item linked
by `dependencies` or a human-approved change proposal. Dependencies must be
`COMPLETED` before the dependent item may be `READY` or later (checked after all items
load, so ID order does not matter).

Work Item folder files: `CONTEXT.md`, `requirement.md` (with numbered `AC-n` criteria
- at least one testable criterion is required to leave `TRIAGE`), `architecture.md`,
`plan.md`, `tasks/TASK-###.md`, `development.md`, `validation.md`, `approval-log.md`
and `stage-log.md` (both append-only), and `tasks/.claims/TASK-###.lock` (tool-owned
lease, not a document). Absent file = not produced; placeholder text does not count as
evidence.

## 6. Task schema, claiming and resume

Normative: [_meta/task-schema.md](_meta/task-schema.md). A Task is one
`work-items/ORCA-###/tasks/TASK-###.md`, unique within its Work Item.

Frontmatter: `task_id`, `work_item`, `title`, `kind`
(`IMPLEMENTATION|TEST|REVIEW|FIX`), `status` (`TODO|READY|IN_PROGRESS|BLOCKED|REVIEW|DONE`),
`priority`, `role` (`engineer`), `assignee`, `depends_on`, `related_components`
(existing System Map slugs), `created`, `updated`, `blocker`, `claimed_by`,
`claim_token`, `claimed_at`, `last_heartbeat`, `attempts`, `reviewed_by`,
`review_result` (`pass|changes_requested|null`).

Body sections: `## Description`, `## Acceptance Criteria` (Task-level `AC-n`),
`## Progress` (append-only checkpoint/resume log), `## Result` (files changed, commands
and real outcomes, tests, limitations, deviations), `## Review` (reviewer, date,
decision, findings). Reviewer must be an agent instance other than the implementer.

### Concurrency-safe claim protocol (`_tools/claim_task.mjs`)

- **State:** `tasks/.claims/TASK-###.lock` JSON holds task, work item, agent, token,
  `claimed_at`, `heartbeat_at`, `expires_at`. Lock existence plus `IN_PROGRESS` status
  is the single active claim.
- **Claim:** exclusive file creation (`wx`, i.e. `O_CREAT|O_EXCL`) makes exactly one
  concurrent process the winner. Claim accepts only a `READY` Task (or an expired
  `IN_PROGRESS` lease with `--reclaim-expired`) in a `DEVELOPMENT` item whose status is
  `READY` or `IN_PROGRESS`, with all dependencies `DONE` and no live lock. It creates
  the lock, sets Task `IN_PROGRESS`, increments `attempts`, sets claim fields and
  token, appends a `CLAIM` Progress line, and if the item was `READY` moves it to
  `IN_PROGRESS` with a `START` stage-log entry.
- **Lease:** default TTL 30 minutes (`--ttl-minutes N`). The holder renews with
  `heartbeat` (requires agent + token). An expired lock is reported by
  `work_index.mjs --check` as a warning and appears in the stale-claims table of
  `_index/ready-tasks.md`.
- **Resume after interruption:** a new agent reads the Task's `## Progress`, its
  related System Map cards and `git diff`, then claims. An expired lease is taken over
  only with `claim --reclaim-expired`; the new agent/token replace the old fields and
  `attempts` increments. The old token is now invalid, so the old holder's
  `heartbeat`/`release` fails with exit 2 (fencing). The new `CLAIM` Progress line
  records the previous agent.
- **Release:** requires current agent + token; unlinks the lock, clears claim fields,
  appends `RELEASE`, and accepts `--status REVIEW | READY | BLOCKED` with optional
  `--note`. The Task is written before the lock is unlinked. When the Task is
  `REVIEW` with `## Result` evidence, the next actor is an independent reviewer; a
  `DONE` Task must have `reviewed_by != assignee`, `review_result: pass`, Result
  evidence and a Review note. On release while in `DEVELOPMENT`, the tool re-derives
  Work Item status from its Tasks (active Task -> `IN_PROGRESS`; READY Task ->
  `READY`; all blocked -> `BLOCKED`) and logs a `STATUS` line when it changes.
- **Tool limits:** `claim_task.mjs` never promotes `TODO` Tasks, never writes
  `approval-log.md`, never changes `current_stage`, and never closes an item. No agent
  edits a Task to claim it by hand, and lock files are never edited or deleted by
  hand.

## 7. State transition rules

Normative: [_meta/state-machine.md](_meta/state-machine.md) (transitions + invariants),
[_meta/approval-and-change.md](_meta/approval-and-change.md) (gates, change control).

### Human gates

The human owner is the sole approver. Approval is valid only when the user clearly
names the approval target (task + deliverable/version). "Continue", silence or general
encouragement is not approval.

| Gate | When | Named deliverable | Record |
|---|---|---|---|
| `G1-ARCHITECTURE` | Stage 01 `REVIEW`, only when `ARCHITECTURE` is in `route` | `architecture.md` v1 | `approval-log.md` row with `APPROVED` |
| `G2-PLAN` | Stage 02 `REVIEW` | `plan.md` v1 + Tasks | same |
| `G3-CLOSURE` | Stage 04 `REVIEW` after QA `PASS` | `validation.md` v1 | same |

Human decision rows use a pipe format parsed by the validator:

```
- YYYY-MM-DD | GATE-ID | <document> v<N> | APPROVED|REJECTED|REVISION_REQUESTED | exact user wording | recorded by <agent>
```

Only `APPROVED` counts; agents record exact wording, never invent it. `ROUTE-EXCEPTION`
and `SCOPE-CHANGE` rows use the same format. If the log cannot be written reliably, the
agent must say so and not claim the approval was recorded.

### Work Item flow summary

`NEW -> TRIAGE -> READY -> IN_PROGRESS -> REVIEW -> (gate) -> next stage ... ->
VALIDATING -> REVIEW -> (G3) -> COMPLETED`, with `BLOCKED` possible from any non-terminal
state and `CANCELLED` on explicit human instruction (active Tasks released to `BLOCKED`
first, then frozen). Specific rules:

- `TRIAGE -> READY` sets `route` + `architecture_mode`, requires testable AC and,
  for `SKIPPED`, a complete skip record.
- `REVIEW` after an approved gate either advances to the next stage (`ARCHITECTURE ->
  PLANNING`, `PLANNING -> DEVELOPMENT` with dependency-free Tasks promoted to `READY`)
  or, at validation, to `COMPLETED` / `DONE` only with `G3-CLOSURE APPROVED`.
- A gate rejection/`REVISION_REQUESTED` returns the item to that stage's
  `IN_PROGRESS`; the deliverable is revised before re-requesting the same gate.
- `IN_PROGRESS -> VALIDATING` requires all Tasks `DONE` and `development.md` present;
  only the Coordinator makes that move, and QA never validates an item with open Tasks.
- QA `PASS`/`CONDITIONAL PASS` (conditions disclosed) sets `VALIDATION`/`REVIEW`;
  QA `FAIL` records at least one `DEF-###` with reproduction and returns the item to
  `DEVELOPMENT`/`READY` without restarting architecture. Defects go back to Engineers
  as `FIX` Tasks; QA never edits product code.
- After a reviewer marks a Task `DONE` or `changes_requested`, the Coordinator
  re-derives the Work Item status and promotes newly unblocked Tasks; the validator
  rejects an `IN_PROGRESS` item with no active Task, a `READY` item with no pickable
  Task, and all-DONE Tasks still in `DEVELOPMENT`.

### Task transitions

`TODO -> READY` (promotion after G2 / dependency completion), `READY ->
IN_PROGRESS` (only via `claim_task.mjs claim`), `IN_PROGRESS -> REVIEW | BLOCKED |
READY` (via `claim_task.mjs release`), `REVIEW -> DONE` (independent reviewer, pass)
or `REVIEW -> READY` (`changes_requested`, assignee cleared), `BLOCKED -> READY|TODO`
once resolved. `DONE` Tasks are never rewritten; reopen with a new `FIX` Task.

### Change control

After approval, a document is not overwritten. If new facts invalidate an approved
requirement, architecture, interface, data schema, security boundary, test strategy or
route, the affected work stops, `stage-log.md` gets a `CHANGE` proposal, `approval-log.md`
records `SCOPE-CHANGE ... PENDING`, and the item is blocked if needed. After explicit
approval a new version is created (for example `architecture-v2.md`) while the
approved version remains intact, and affected work plus downstream gates are re-run.

## 8. Agent protocol

Normative: [agents/CONTEXT.md](agents/CONTEXT.md) and one contract per role.

| Role | Contract | Starts when | Produces |
|---|---|---|---|
| Intake | [agents/intake.md](agents/intake.md) | a new request/bug arrives | new `ORCA-###` record, triage, route, `requirement.md` |
| Architect | [agents/architect.md](agents/architect.md) | item `READY` at `ARCHITECTURE` | `architecture.md`, `REVIEW`, G1 pending |
| Planner | [agents/planner.md](agents/planner.md) | G1 passed or architecture skipped; item `READY` at `PLANNING` | `plan.md` + `TASK-###.md`, `REVIEW`, G2 pending |
| Engineer | [agents/engineer.md](agents/engineer.md) | Tasks are `READY` or in `REVIEW` | implementation, Task evidence, independent review, `development.md` at close |
| QA | [agents/qa.md](agents/qa.md) | item `VALIDATING` | `validation.md`, PASS or FAIL with defects |
| Coordinator | [agents/coordinator.md](agents/coordinator.md) | any time state is stale or a gate passes | consistent state fields, promotions, generated indexes rebuilt; never authors deliverables |

**Cold start / resume from disk (no prior chat):**

1. Read [AGENTS.md](AGENTS.md), [CONTEXT.md](CONTEXT.md), then
   [agents/CONTEXT.md](agents/CONTEXT.md) and the role contract.
2. Query disk state: `_index/work-items.md` for all items, `_index/ready-tasks.md` for
   pickable Tasks, then the item's `CONTEXT.md`, `stage-log.md`, `approval-log.md`.
3. Do only what the contract and state machine allow; if disk state contradicts chat,
   disk wins and the contradiction is reported.
4. After any state change run `node _tools/work_index.mjs`; claim fields are touched
   only by `claim_task.mjs`.
5. If blocked, record the blocker (what, impact, owner, needed decision) and stop;
   never guess or expand scope.

**Boundaries:**

- No agent approves a human gate, cancels a Work Item, or changes approved scope.
- Only Engineer edits product code, and only within an approved Task.
- Reviewer is not a separate agent type: an Engineer instance other than the
  implementer performs Task review; a single agent never claims and approves its own
  Task, and QA is not the implementer.
- Agent ids are `<role>-<short-instance-id>` (e.g. `engineer-a123`, `intake-01`), fresh
  per running instance; claim tokens are never reused or shared.
- Each agent loads its contract and named inputs only (~8k tokens target); other Work
  Items are always off-limits.

## 9. System Map specification

Normative: [system-map/CONTEXT.md](system-map/CONTEXT.md) and
[system-map/SYSTEM.md](system-map/SYSTEM.md).

- **Source of truth:** the real `index.html`. Cards cite exact lines
  (`index.html:NN` / `index.html:NN-MM`); if code and card disagree, the code wins and
  the card is corrected.
- **Verified baseline:** commit `29049e7`, 2026-12-19, 838 content lines. Map check:
  188 `index.html` citations across 12 map files, 102 distinct ranges, maximum cited
  line 835.
- **Structure:** map entry (`SYSTEM.md`), component cards under `COMPONENTS/` (six:
  `timer-engine`, `todo-list`, `persistence`, `audio-cue`, `toast`, `ui-shell`),
  process cards under `processes/` (three: `focus-session`, `task-lifecycle`,
  `state-persistence`), `INTERFACES.md` (storage schema/key, DOM contracts, browser
  surfaces, events/actions), `DEPENDENCIES.md` (internal edges + external surfaces),
  and `CHANGE-IMPACT.md` (change-scenario -> cards, checks, map updates).
- **Careful distinctions:** components are logical responsibilities inside one IIFE,
  not enforced modules; universes are `live`, `leftover` (none found), `ghost` (none
  claimed); name collisions are recorded once (e.g. Task record vs todo item,
  "Orca" vs `index.html`).
- **Honesty rules:** card frontmatter `status: verified` requires a verification date,
  commit and citations; uncertain content is labelled `UNKNOWN` or `NEEDS_ANALYSIS`.
  If `CHANGE-IMPACT.md` has no matching scenario or ownership is unclear, the stage
  agent stops and records `NEEDS_ANALYSIS` rather than guessing. A card goes
  `needs-recheck` while its citations may be stale.
- **Update protocol after code changes:** check `CHANGE-IMPACT.md` before editing,
  re-verify every affected citation/behavior/interface afterward, update the affected
  cards and `INTERFACES.md`/`DEPENDENCIES.md`, add a card from `_templates/` only for a
  genuinely new area, rebuild component/process indexes with
  `node _tools/index.mjs system-map/COMPONENTS system-map/processes`, and run
  `node _tools/links.mjs`.
- **Not covered:** the pre-existing root workflow files are not product runtime
  components; they are mentioned only as external context.

## 10. Tools and validation

The ICM skill's default helpers are Python; this environment has Node.js `v26.14.0`
and no Python, so the helpers are ported as dependency-free Node ESM scripts in
`_tools/` using only the standard library. All commands run from the `icm/` root.

| Tool | Role |
|---|---|
| `_tools/lib.mjs` | shared frontmatter parsing/writing and record helpers |
| `_tools/work_index.mjs [--check]` | validate Work Items, Tasks, routes, gates, deps, claims, run state; rebuild `_index/work-items.md` and `_index/ready-tasks.md` |
| `_tools/claim_task.mjs` | `claim`, `heartbeat`, `release`, `status` for atomic Task leases |
| `_tools/index.mjs <folder> ...` | generate per-folder `_index.md` from frontmatter |
| `_tools/links.mjs` | check every local Markdown link and every contract input path |

Validator-enforced invariants (`work_index.mjs --check`): ID/enum/schema checks and
filename matching; status allowed for stage; route shape and `architecture_mode`
agreement (`null` before routing); G1/G2/G3 gates present where required; complete
`SKIP ARCHITECTURE` record when skipped and no skip/LITE where not allowed; Task
dependency existence, acyclicity and `DONE` prerequisites; claim fields + matching lock
for `IN_PROGRESS` and no lock elsewhere; Task evidence and independent review for
`REVIEW`/`DONE`; DEVELOPMENT stage state consistency; existing `related_components`
slugs; Work Item dependencies `COMPLETED` for active/completed states; generated
indexes match a fresh build. Expired leases produce a warning and stale-claim listing
rather than a hard error, so a crashed agent does not block the workspace forever.

Generated files (`_index/work-items.md`, `_index/ready-tasks.md`,
`work-items/_index.md`, `system-map/COMPONENTS/_index.md`,
`system-map/processes/_index.md`) are rebuilt by tools and never hand-edited.

## 11. Verification summary

Full evidence: [verification/walk-test-results.md](verification/walk-test-results.md).
Tests ran in a disposable sandbox (`R:/Temp/opencode/orca-icm-walktest-20261219`) on a
copy of `icm/` plus a copy of the real `index.html`; repository files stayed untouched
and no deployment or destructive action was performed.

- **Result:** 136 assertions passed, 0 failed, across all required walk tests:
  1. New `FEATURE` (`ORCA-001`) - full route with G1, G2, G3, two dependent Tasks,
     claim/review per Task, `development.md`, QA pass, `COMPLETED / DONE`.
  2. Simple `BUG` (`ORCA-002`) - `ROUTE-BUG-SIMPLE`, mandatory skip record,
     `architecture.md` absent, no G1, G2/G3 still enforced, `COMPLETED / DONE`.
  3. `IMPROVEMENT` `LITE` + interrupted agent resume (`ORCA-003`) - G1/G2 still
     required; expired lease rejected while still active; reclaim with
     `--reclaim-expired` (`attempts: 2`); old holder's heartbeat/release fenced
     (exit 2); new agent resumed and completed the item.
  4. Concurrent Task claims (`ORCA-004..008`) - 12 claim processes across 5 Tasks;
     exactly one winner per Task, 7 losing processes rejected with exit 2 and no
     writes, no double claim or stale claim; active-lock refusal tested separately.
  5. System Map impact scenarios against the real `index.html` - citations all within
     bounds; "shorten focus duration" opens `timer-engine`, `focus-session`, `ui-shell`
     hint and named checks; "add saved item field" opens persistence/persistence
     process/todo-list/timer-engine/`INTERFACES.md` and states compatibility; "cloud
     sync backend" matches no scenario and is routed to `NEEDS_ANALYSIS`.
- **Negative guards rejected:** FEATURE in PLANNING without G1 / missing
  `architecture.md`; FEATURE with skipped architecture; FEATURE with LITE; Task `DONE`
  reviewed by implementer; claim against an active lock.
- **Workspace fixes discovered by the walk tests:** template split (Intake record files
  vs deliverable starters); documented post-review Work Item state derivation; validator
  hardening for dependencies, pre-routing cancellation, skip record fields and
  pre-routing `architecture_mode`; release ordering; contract input path corrections.

## 12. Key decisions recorded

1. **Workspace root `icm/`**, self-contained; existing root workflow files and product
   code untouched in this phase.
2. **Four forms only**, with Umbrella/Context Map deferred; routing handled by
   `AGENTS.md` + generated indexes because there is one product and one pipeline.
3. **Node ESM tool port** instead of Python, matching the available runtime.
4. **Record vs deliverable templates split** so skipped stages cannot appear as blank
   files, and so early link checks pass on the Intake record.
5. **Append-only `approval-log.md` and `stage-log.md`** with parseable pipe rows and
   verbatim human wording; gates are validated from disk.
6. **Filesystem lease claim tool** instead of advisory "I'll take this" edits: one
   exclusive lock file, TTL, fencing token, explicit expired reclaim and release
   validation.
7. **Skip validity is data, not prose:** rule id, reason, risk, downstream confirmation,
   decider and human approval reference are required fields checked by the validator.
8. **Conditional route conditions are strict and fail-safe:** any unmet condition,
   ambiguity or doubt defaults to the full route.
9. **Review is independent but not a separate agent type:** an Engineer instance other
   than the implementer reviews; QA is separate and cannot edit code.
10. **System Map verified at a commit with line citations**, including "does not hit"
    boundaries and explicit `NEEDS_ANALYSIS` for unknown areas.
11. **Generated indexes are disposable views**, rebuilt by tools after every state
    change; disk records remain the only source of truth.
12. **No placeholder Work Items** in the repository; verification uses only disposable
    sandbox items.

## 13. Open questions and unresolved risks

Status legend: **Open** = needs an owner decision before relying on it; **Residual**
= accepted limitation with a stated mitigation.

| # | Question / risk | Status | Current handling / needed decision |
|---|---|---|---|
| Q1 | Root workflow (`AGENTS.md`, `.opencode/`, `docs/tasks/`) and `icm/` coexist; root `AGENTS.md` currently describes a different five-agent workflow. | **Open** | `icm/` is self-contained and untouched; owner must decide whether root `AGENTS.md` should point to `icm/`, replace the old workflow, or keep them separate. |
| Q2 | No automated browser/UI test harness exists for `index.html`. | **Open** | Validation is manual browser evidence via `manual-test-checklist.md`; owner may later add a browser test tool, which would also become a new System Map dependency. |
| Q3 | Logical components are not enforced code modules; a single IIFE can cross boundaries. | **Residual** | Cards cite exact lines and "does not hit" boundaries; impact checks rely on line citations, not imports. |
| Q4 | Filesystem lease is not a transactional database. Lock JSON and Task/Work Item files are written sequentially; a crash between writes, or a heartbeat racing an expired reclaim, can need manual repair. | **Residual** | Lock creation is exclusive (`wx`); Task is updated before lock removal on release; old tokens are fenced; `work_index --check` surfaces mismatches. Simultaneous heartbeat/reclaim interleavings were not stress-tested. |
| Q5 | Concurrent Intake could allocate the same next `ORCA-###` (no atomic ID allocator). | **Residual** | Convention says Intake assigns the next unused ID; in practice intake is serialized through the human owner. An ID-lock tool would be needed for parallel intakes. |
| Q6 | Validator checks structure, presence and gate records, not the quality/truthfulness of written evidence or whether placeholder headings were filled. | **Residual** | Independent reviewer, QA and human gates review content; walk tests explicitly mark fixture evidence as synthetic. |
| Q7 | `approval-log.md` is plain text: no signature or verified identity, and timestamps come from the recording agent's clock. | **Residual** | Exact wording is required; a human can inspect the log. A stricter audit mechanism would need an external identity/signature system. |
| Q8 | Phase 1 excludes Umbrella and Context Map. | **Open (scope)** | Revisit if the workspace expands to multiple products/pipelines or multiple contexts; today one product/pipeline does not justify them. |
| Q9 | Static hint text `index.html:347` duplicates the 25/5 minute constants; changing durations requires editing both. | **Open (product)** | Map and checklist flag the coupling; whether to derive the hint at runtime is a product decision for a future Work Item. |
| Q10 | Lease expiry was verified by rewriting `expires_at` in the sandbox, not by waiting 30 real minutes; EEXIST branch was not forced deterministically (losers saw Task status change first). | **Residual / test limitation** | Active-lock refusal was tested with a seeded lock; expiry comparison is a direct `expires_at <= now` check. A wall-clock test or clock injection switch would close the gap. |
| Q11 | Parallel QA of multiple `VALIDATING` items and multi-engineer collaborative tasks (more than one active engineer per Task) are not modeled. | **Open (scope)** | One Task = one active claim at a time; multiple engineers work by claiming different Tasks. Revisit if team parallelism needs more. |

## 14. Requirement traceability

| Requirement | Where satisfied |
|---|---|
| Existing repo respected, no edits to `index.html` or root workflow | All artifacts under `icm/`; baseline `29049e7`; `git status` shows only new `icm/` alongside pre-existing untracked files |
| Four ICM forms only | Section 2; `pipeline/`, `system-map/`, `work-items/`, `knowledge/` |
| Only four stages, no lifecycle extras | Section 4; `pipeline/CONTEXT.md` |
| Conditional routing, mandatory skip record, no skipped gates | Section 4; `pipeline/CONTEXT.md`; `_meta/state-machine.md` skip record; validator checks |
| Exact Work Item/Task enums and role | Sections 5-6; `_meta/work-item-schema.md`; `_meta/task-schema.md` |
| Concurrency-safe, resumable claims | Section 6; `_tools/claim_task.mjs`; Scenario 3-4 results |
| Agents recover from disk; System Map true to source | Sections 8-9; `agents/CONTEXT.md`; `system-map/` with citations and `NEEDS_ANALYSIS` rule |
| Design, structure, specs and unresolved questions delivered | This file plus linked normative docs; sections 12-13 |

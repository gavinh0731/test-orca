# Work Item schema

A Work Item is one folder `work-items/ORCA-###/`. Intake copies its core record files
from `../_templates/work-item/`; later stages copy their deliverable starter from
`../_templates/records/` when they produce it. Its `CONTEXT.md` frontmatter is the
single source of truth for the fields below. Do not add nested YAML; the tools parse
this flat subset.

## Fields

| Field | Type | Required | Meaning / home |
|---|---|---|---|
| `id` | `ORCA-###` | yes | Must match folder name |
| `title` | string | yes | One line, outcome-oriented |
| `type` | `FEATURE \| BUG \| IMPROVEMENT` | yes | Set at triage |
| `description` | string | yes | One-line summary; detail lives in `requirement.md` |
| `priority` | `LOW \| NORMAL \| HIGH \| URGENT` | yes | Set by Intake from requester input; never lowered silently |
| `status` | see status table | yes | Lifecycle state; rules in `state-machine.md` |
| `current_stage` | `NONE \| ARCHITECTURE \| PLANNING \| DEVELOPMENT \| VALIDATION \| DONE` | yes | Where the item currently is |
| `route` | ordered list of stages | yes (after triage) | The stages this item actually runs; always ends with `PLANNING, DEVELOPMENT, VALIDATION` |
| `architecture_mode` | `FULL \| LITE \| SKIPPED \| null` | yes | Required when routed; `SKIPPED` only for rule-eligible simple bugs |
| `assignee` | agent id or `null` | yes | Accountable agent for the current single-agent state; Task `assignee` is authoritative in DEVELOPMENT |
| `dependencies` | list of `ORCA-###` or `[]` | yes | Other Work Items that must be `COMPLETED` before this one can be `READY` or `IN_PROGRESS`; empty if none |
| `requester` | string | yes | Who reported it; role/name, no secrets |
| `created` | `YYYY-MM-DD` | yes | Record creation date from system clock |
| `updated` | `YYYY-MM-DD` | yes | Last state/metadata change date |

**Acceptance Criteria** are a required part of the Work Item record but their single
home is `requirement.md` under `## Acceptance Criteria`, numbered `AC-1`, `AC-2`, ...
The Work Item `CONTEXT.md` links to that section. A Work Item cannot leave `TRIAGE`
without at least one testable criterion.

**Description** detail belongs in `requirement.md` (`Problem / Background`,
`Expected Behavior`); the frontmatter `description` is only a one-line summary.

## Folder contents (created as needed, never deleted)

| Path | Written by | Purpose |
|---|---|---|
| `CONTEXT.md` | Intake creates; Coordinator/current stage updates state fields | Record card, metadata, current blocker, reading map |
| `requirement.md` | Intake (requester wording + criteria) | Problem, expected behavior, scope, constraints, AC |
| `architecture.md` | Architect | Requirement analysis, system impact, design, technical review (or LITE impact note) |
| `plan.md` | Planner | Execution plan, task map, dependency order, test strategy |
| `tasks/TASK-###.md` | Planner creates; Engineer/Reviewer update per rules | One file per Task |
| `development.md` | Engineers / Coordinator at stage close | Integration summary, files changed, review outcomes, links to task evidence |
| `validation.md` | QA | AC-by-AC results, checks run, defects `DEF-###`, risks, recommendation |
| `approval-log.md` | Intake/Coordinator records human words only | Append-only gate decisions and change approvals |
| `stage-log.md` | Intake, stage agents, Coordinator, claim tool | Append-only state changes, skips, blockers, revisions |
| `tasks/.claims/TASK-###.lock` | `claim_task.mjs` only | Active claim lock; not a document |

Absent file = stage deliverable not produced. Placeholder text does not count as done.

## Work Item status meanings

| Status | Meaning | Allowed `current_stage` |
|---|---|---|
| `NEW` | Registered by Intake; not yet triaged | `NONE` |
| `TRIAGE` | Type, priority, scope, route and acceptance criteria are being fixed | `NONE` |
| `READY` | Routed and waiting for the current stage's agent; in DEVELOPMENT, no Task is active and at least one Task is pickable | `ARCHITECTURE`, `PLANNING`, `DEVELOPMENT` |
| `IN_PROGRESS` | A stage worker is producing that stage's deliverables, or at least one Task is `IN_PROGRESS`/`REVIEW` | `ARCHITECTURE`, `PLANNING`, `DEVELOPMENT` |
| `BLOCKED` | Cannot proceed; blocker, owner and needed action recorded in `CONTEXT.md` + `stage-log.md` | any non-`DONE` stage, or `NONE` |
| `REVIEW` | Deliverable complete and waiting for a named human gate decision | `ARCHITECTURE`, `PLANNING`, `VALIDATION` |
| `VALIDATING` | QA is verifying the item in stage 04 | `VALIDATION` |
| `COMPLETED` | Human closure approval recorded; item closed | `DONE` |
| `CANCELLED` | Human cancelled; reason recorded; open Tasks frozen and never queried | frozen stage |

Status-by-stage cheat sheet (the validator enforces this):

```
NONE:         NEW, TRIAGE, BLOCKED, CANCELLED
ARCHITECTURE: READY, IN_PROGRESS, REVIEW, BLOCKED, CANCELLED
PLANNING:     READY, IN_PROGRESS, REVIEW, BLOCKED, CANCELLED
DEVELOPMENT:  READY, IN_PROGRESS, BLOCKED, CANCELLED
VALIDATION:   VALIDATING, REVIEW, BLOCKED, CANCELLED
DONE:         COMPLETED
```

`REVIEW` in `VALIDATION` means QA recommended pass and closure approval is pending.
A QA failure returns the item to `DEVELOPMENT` (`READY`) without restarting the pipeline.

## Routing fields

- `route` is the ordered subset of
  `[ARCHITECTURE?, PLANNING, DEVELOPMENT, VALIDATION]`. `PLANNING`, `DEVELOPMENT` and
  `VALIDATION` can never be skipped.
- `architecture_mode`:
  - `FULL` - full `architecture.md` (feature, risky change, non-simple bug).
  - `LITE` - simplified architecture: System Map impact analysis + short technical
    note are still mandatory; no long alternatives section. Allowed only for
    `IMPROVEMENT` meeting every low-risk rule in `../pipeline/CONTEXT.md`.
  - `SKIPPED` - architecture stage is absent from `route`. Allowed only for `BUG`
    meeting every simple-bug rule in `../pipeline/CONTEXT.md`; a skip record is
    mandatory in `stage-log.md`.
  - `null` - before triage, or when architecture is skipped? Use `SKIPPED`, not `null`.
- A route change after triage is a change proposal (see `approval-and-change.md`).

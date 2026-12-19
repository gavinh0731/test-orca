# Task schema

A Task is one file `work-items/ORCA-###/tasks/TASK-###.md`, copied from
`../_templates/task.md`. Tasks exist only inside a Work Item. A Task is the unit an
Engineer claims.

## Desktop fields (frontmatter)

| Field | Type | Required | Meaning |
|---|---|---|---|
| `task_id` | `TASK-###` | yes | Must match file name; unique inside the Work Item |
| `work_item` | `ORCA-###` | yes | Must match parent Work Item |
| `title` | string | yes | One line, imperative |
| `kind` | `IMPLEMENTATION \| TEST \| REVIEW \| FIX` | yes | Default `IMPLEMENTATION`; QA-returned repair work uses `FIX` |
| `status` | `TODO \| READY \| IN_PROGRESS \| BLOCKED \| REVIEW \| DONE` | yes | Lifecycle; rules in `state-machine.md` |
| `priority` | `LOW \| NORMAL \| HIGH \| URGENT` | yes | Drives pick order in `_index/ready-tasks.md` |
| `role` | `engineer` (current) | yes | Execution role the Planner assigns; other roles need a schema update first |
| `assignee` | agent id or `null` | yes | Implementer while `IN_PROGRESS`/`REVIEW`/`DONE`; `null` in `TODO`/`READY`/`BLOCKED` |
| `depends_on` | list of `TASK-###` (same item) or `[]` | yes | All listed Tasks must be `DONE` before this Task is `READY` |
| `related_components` | list of System Map component slugs or `[]` | yes | e.g. `[persistence, todo-list]`; each slug must exist in `system-map/COMPONENTS/<slug>.md` |
| `created` | `YYYY-MM-DD` | yes | Set by Planner |
| `updated` | `YYYY-MM-DD` | yes | Updated on every change |
| `blocker` | string or `null` | yes | Required when `BLOCKED` |
| `claimed_by` | agent id or `null` | yes | Only non-null in `IN_PROGRESS`; written by `claim_task.mjs` |
| `claim_token` | string or `null` | yes | Fencing token; tool-written; keep private to the claimer |
| `claimed_at` | ISO timestamp or `null` | yes | Tool-written |
| `last_heartbeat` | ISO timestamp or `null` | yes | Tool-written; renew before lease expires |
| `attempts` | integer | yes | Incremented by each claim |
| `reviewed_by` | agent id or `null` | yes | Independent reviewer; must differ from `assignee` |
| `review_result` | `pass \| changes_requested \| null` | yes | Required for `REVIEW` decision; `pass` required for `DONE` |

## Body sections (the template)

- `## Description` - what to change and why, bounded to the approved plan.
- `## Acceptance Criteria` - testable checks `AC-1`, `AC-2`, ... This is the Task's
  own completion criteria; the Work Item criteria stay in `requirement.md`.
- `## Progress` - append-only checkpoint/resume log. Every claim, block, review
  finding and handoff is appended here, so a cold agent can resume.
- `## Result` - implementation evidence: files changed, commands run with actual
  outcomes, tests/checks added or run, known limitations, deviations.
- `## Review` - reviewer, date, decision, findings. Written by the reviewer.

## Task status meanings

| Status | Meaning | Exit |
|---|---|---|
| `TODO` | Defined, not yet eligible (plan not approved, dependencies unmet, or item paused) | Planner/Coordinator -> `READY` |
| `READY` | Pickable: plan approved, all `depends_on` are `DONE`, item is in DEVELOPMENT and not blocked | Engineer claims -> `IN_PROGRESS` |
| `IN_PROGRESS` | One Engineer holds a valid lease/lock | -> `REVIEW` with evidence, or `BLOCKED` |
| `BLOCKED` | Cannot proceed; `blocker` filled and claim released | Coordinator/Planner -> `READY` or `TODO` |
| `REVIEW` | Implementation complete; independent code review pending | Reviewer -> `DONE` or back to `READY` |
| `DONE` | Reviewed and complete; evidence retained | terminal |

## Readiness and claiming

- **The query is generated, never remembered:** `_index/ready-tasks.md` is rebuilt by
  `node _tools/work_index.mjs`; it lists every `READY` Task whose item is in
  `DEVELOPMENT`, whose dependencies are all `DONE`, and which has no live lock.
- **Never edit a Task to claim it by hand.** Use:
  - `node _tools/claim_task.mjs claim ORCA-001 TASK-003 --agent <agent-id>`
  - `node _tools/claim_task.mjs heartbeat ORCA-001 TASK-003 --agent <id> --token <token>`
  - `node _tools/claim_task.mjs release ORCA-001 TASK-003 --agent <id> --token <token> --status REVIEW`
- **One winner:** claim creates `tasks/.claims/TASK-###.lock` with exclusive create
  (`O_CREAT|O_EXCL`). A second concurrent claim fails without writing anything.
- **Lease:** default 30 minutes (`--ttl-minutes N` to override). Renew with `heartbeat`.
  An expired lock may be taken over only with `claim --reclaim-expired`; the old token
  becomes invalid, so the old agent's heartbeat/release fails (fenced).
- **Interruption recovery:** a new agent reads the Task's `## Progress` and
  `related_components` cards, inspects `git diff`, then resumes or reclaims. It never
  needs the previous chat.
- **Reviewer rule:** the implementer cannot set `DONE`. A different agent (or a human)
  reviews, writes `reviewed_by`, `review_result`, and `## Review`.
- **Cancellation edge:** Task status has no `CANCELLED`. When a Work Item is cancelled,
  Coordinator releases any active claim to `BLOCKED` (note: item cancelled); all
  non-DONE Tasks are frozen and excluded from `_index/ready-tasks.md` because the item
  is no longer in DEVELOPMENT.

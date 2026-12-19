# 03_development - implement, integrate, review

One job: Engineers claim approved Tasks, change product code within the approved plan,
and get each Task independently reviewed; the stage closes when all Tasks are DONE and
the evidence is complete. No Task is claimed by editing a file by hand.

## Inputs

- Working (this run): `../../_index/ready-tasks.md` (pick a Task)
- Working (this run): `../../work-items/{ORCA-ID}/tasks/TASK-###.md` (claimed Task)
- Working (this run): `../../work-items/{ORCA-ID}/CONTEXT.md`, `requirement.md`, `plan.md`
- Working (this run): `../../work-items/{ORCA-ID}/architecture.md` (if in route)
- Working (this run): `../../work-items/{ORCA-ID}/approval-log.md` (verify G2)
- Reference (every run): the Task's `related_components` cards under `../../system-map/COMPONENTS/`
- Reference (every run): `../../system-map/CHANGE-IMPACT.md`, `../../system-map/INTERFACES.md`
- Reference (every run): `../../knowledge/coding-standards.md`, `../../knowledge/development-guidelines.md`
- Reference (every run): `../../knowledge/testing-standards.md`
- Working (this run): product source at `../../../index.html` (relative to repo root it is `index.html`)

Do NOT load: unrelated Work Items, Tasks you did not claim, whole system map, or
approved documents you are not allowed to edit.

## Process

1. Read `_index/ready-tasks.md`; choose a `READY` Task matching your role. If none,
   stop: report no ready work.
2. Verify the guard: item is in `DEVELOPMENT`, G2 approval exists, dependencies DONE.
3. Claim atomically:
   `node _tools/claim_task.mjs claim ORCA-XXX TASK-YYY --agent <agent-id>`
   If the command fails, do not work on it; pick another or hand off.
4. Read the Task, its Work Item records, related System Map cards and knowledge files.
   If this is a resume, read `## Progress`, `git diff`, and release notes first.
5. Implement only the Task scope, following approved design and coding standards.
   If an approved input is wrong or missing, stop and use the change procedure; never
   silently expand scope or change interfaces.
6. While working, append concise checkpoints to `## Progress` and renew the lease with
   `claim_task.mjs heartbeat` before TTL expiry. On interruption another agent must be
   able to resume from the file.
7. Run the relevant checks honestly. Fill `## Result` with files changed, commands and
   actual outputs, tests, limitations and deviations.
8. Submit for review:
   `node _tools/claim_task.mjs release ORCA-XXX TASK-YYY --agent <id> --token <token> --status REVIEW`
   If blocked: release with `--status BLOCKED --note "<blocker; owner; next action>"`.
9. Review path (a different agent from the implementer): inspect the diff, Task
   Result, approved plan and standards. Write `reviewed_by`, `review_result` and
   `## Review`. On pass set `DONE`; on `changes_requested` set status `READY`,
   `assignee: null`, keep findings in `## Progress`, and notify Coordinator.
10. When all Tasks are `DONE`, write `development.md` from
    `_templates/records/development.md` (summary, files, Task index, checks, review
    results, deviations). Coordinator then advances the Work Item to `VALIDATION` /
    `VALIDATING` and rebuilds indexes.

## Outputs

- product code changes (only approved scope)
- per-Task `## Progress`, `## Result`, `## Review` and statuses in `tasks/TASK-###.md`
- `development.md` at stage close
- updated Work Item status/stage and `stage-log.md` entries
- claim locks removed except while a Task is actively `IN_PROGRESS`

## Check

Exit check (no new human gate): every Task is `DONE`; every `DONE` Task has
`reviewed_by != assignee`, `review_result: pass`, `## Result` evidence, and a review
note; `development.md` lists files/checks honestly; `node _tools/work_index.mjs --check`
passes. Only the Coordinator moves the item to `VALIDATION`. If a defect is found
later, QA returns it here; QA never edits code.

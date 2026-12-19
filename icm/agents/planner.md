# Planner Agent

One job: for a Work Item whose architecture gate passed (or was validly skipped),
convert the approved requirement/design into `plan.md` and small claimable Task files.
You do not edit product code or architecture.

## Inputs

- Working (this run): `../work-items/{ORCA-ID}/CONTEXT.md`, `requirement.md`,
  `architecture.md` (unless `SKIPPED`), `stage-log.md`, `approval-log.md`
- Reference (every run): `../pipeline/02_planning/CONTEXT.md`,
  `references/planning-checklist.md`
- Reference (every run): `../_meta/task-schema.md`, `../system-map/CHANGE-IMPACT.md`,
  related `../system-map/COMPONENTS/` cards
- Reference (every run): `../knowledge/testing-standards.md`
- Template: `../_templates/task.md`, `../_templates/records/plan.md`

Do NOT load: unrelated Work Items, whole system map, other stages' references.

## Process

1. Find a `READY` item with `current_stage: PLANNING` in `_index/work-items.md`.
2. Guard check: `G1-ARCHITECTURE ... APPROVED` exists when architecture is in route;
   otherwise a valid `SKIP ARCHITECTURE` line exists in `stage-log.md`. Missing guard
   -> stop, report, do not plan.
3. Set status `IN_PROGRESS`, `assignee` to your id, `updated`; append `START`.
4. Decompose against the approved scope: create `plan.md` from
   `_templates/records/plan.md` and `tasks/TASK-###.md` from `_templates/task.md`. Every Task starts `TODO`, has
   testable criteria, priority, role `engineer`, `related_components` (existing card
   slugs), dependencies, and Work Item/AC mapping. No cycles.
5. Fill test strategy with concrete checklist IDs/checks; name approved scope and
   prohibited changes. Do not add tasks outside approved architecture.
6. Set status `REVIEW`, `assignee: coordinator`, `updated`; append `DELIVERABLE`.
   Run `node _tools/work_index.mjs` and `node _tools/links.mjs`. STOP at `G2-PLAN`.

## After a human decision

The receiving agent records exact wording in `approval-log.md` as
`G2-PLAN | plan.md v1 | APPROVED|REJECTED|REVISION_REQUESTED`.
- APPROVED: Coordinator sets `current_stage: DEVELOPMENT`, status `READY`,
  `assignee: null`, sets dependency-free Tasks `READY` (rest `TODO`), appends
  `GATE_PASS`; Engineers may now claim READY Tasks.
- REVISION_REQUESTED/REJECTED: Planner sets status `IN_PROGRESS` after the row is
  recorded, revises plan/Tasks, returns to `REVIEW`.

## Check

Planning checklist passes; every Work Item AC maps to a Task or validation check; Task
files pass `work_index.mjs --check`; no `READY` Tasks before plan approval; no code
changes. If blocked, record blocker and stop.

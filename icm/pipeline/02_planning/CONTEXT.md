# 02_planning - decompose into executable Tasks

One job: convert the approved requirement and architecture (or the recorded skip) into
an ordered set of small, claimable Tasks with clear dependencies and acceptance
criteria. This stage writes no product code.

## Inputs

- Working (this run): `../../work-items/{ORCA-ID}/CONTEXT.md`
- Working (this run): `../../work-items/{ORCA-ID}/requirement.md`
- Working (this run): `../../work-items/{ORCA-ID}/architecture.md` (absent only when `architecture_mode: SKIPPED`)
- Working (this run): `../../work-items/{ORCA-ID}/stage-log.md`
- Working (this run): `../../work-items/{ORCA-ID}/approval-log.md`
- Reference (every run): `../../system-map/CHANGE-IMPACT.md`
- Reference (every run): `../../system-map/COMPONENTS/` cards for related components
- Reference (every run): `../../knowledge/testing-standards.md`
- Reference (every run): `../../_meta/task-schema.md`
- Reference (every run): `references/planning-checklist.md`

Do NOT load: unrelated Work Items, whole system map, other stages' references.

Before starting, verify the gate before planning: if `ARCHITECTURE` is in `route`, a
valid `G1-ARCHITECTURE ... APPROVED` row must exist; if architecture is `SKIPPED`, a
valid `SKIP ARCHITECTURE` record must exist in `stage-log.md`. If not, stop and report.

## Process

1. Confirm status `READY` / `current_stage: PLANNING`; set `IN_PROGRESS`; append
   `START` to `stage-log.md`.
2. Map every Work Item `AC-n` to one or more Task-level criteria; no AC may be left
   without an owner Task.
3. Create `plan.md` from `_templates/records/plan.md` and one `tasks/TASK-###.md` per Task from `_templates/task.md`.
   Tasks default to `TODO`; all Task fields must be filled (schema in
   `../../_meta/task-schema.md`).
4. Choose the smallest number of Tasks that separates concerns and can be reviewed
   independently. Record dependencies in `depends_on`; no cycles.
5. Assign execution `role: engineer`, priority, `related_components` (existing slugs
   only) and test strategy.
6. Set Work Item status `REVIEW`, `updated`; append `DELIVERABLE` to `stage-log.md`.
7. Run `node _tools/work_index.mjs` and `node _tools/links.mjs`; stop at gate `G2-PLAN`.

## Outputs

- `../../work-items/{ORCA-ID}/plan.md`
- `../../work-items/{ORCA-ID}/tasks/TASK-###.md` (all `TODO` until approval)
- updated Work Item frontmatter/status and `stage-log.md`

## Check

The owner approves the named `plan.md` version and its Task list at `G2-PLAN`; exact
wording is written in `approval-log.md`. The agent also checks the planning checklist:
every AC covered, dependencies acyclic, components exist, Task criteria testable.

After approval, the Coordinator advances the Work Item to `DEVELOPMENT`, sets Tasks
with no unmet dependencies to `READY`, leaves the rest `TODO`, and rebuilds the indexes.
Approval of the plan is required before any Task may be claimed.

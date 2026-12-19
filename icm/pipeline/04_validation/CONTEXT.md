# 04_validation - independently verify and close

One job: independently prove the completed development satisfies the approved
requirement and did not break existing behavior, record defects, and prepare the
closure evidence. QA never modifies product code to make a check pass.

## Inputs

- Working (this run): `../../_index/work-items.md` (find items in `VALIDATING`)
- Working (this run): `../../work-items/{ORCA-ID}/CONTEXT.md`
- Working (this run): `../../work-items/{ORCA-ID}/requirement.md`
- Working (this run): `../../work-items/{ORCA-ID}/architecture.md` (when in route)
- Working (this run): `../../work-items/{ORCA-ID}/plan.md`
- Working (this run): `../../work-items/{ORCA-ID}/tasks/` (all Task results/reviews)
- Working (this run): `../../work-items/{ORCA-ID}/development.md`
- Working (this run): git diff of the implementation, and `../../../index.html`
- Reference (every run): `references/manual-test-checklist.md`
- Reference (every run): `../../knowledge/testing-standards.md`
- Reference (every run): `../../system-map/CHANGE-IMPACT.md` for regression scope

Do NOT load: unrelated Work Items, whole system map, other stages' references.

Precondition: item `status: VALIDATING`, `current_stage: VALIDATION`, all Tasks
`DONE`, `development.md` present. If not, stop and report; do not validate a partial
item.

## Process

1. Read the approved requirement and plan; list every Work Item `AC-n`.
2. Inspect the actual diff; confirm files match approved scope and interfaces.
3. Choose checks from `manual-test-checklist.md` and Task-level criteria; run safe,
   relevant checks and record exact steps and observed results. Never claim an unrun
   check passed; use `NOT TESTED` and explain.
4. Map every AC to PASS / FAIL / BLOCKED / NOT TESTED with evidence.
5. Record defects as `DEF-001`, ... with severity, reproduction, expected/actual,
   related AC. Do not fix code yourself.
6. Write `validation.md` from `_templates/records/validation.md` with a recommendation.
7. If `FAIL`: set Work Item `current_stage: DEVELOPMENT`, `status: READY`,
   `assignee: null`, append `QA_FAIL` to `stage-log.md`; Coordinator/Planner adds fix
   Tasks (`kind: FIX`) referencing defect IDs. Validation does not restart architecture.
   If `PASS` (or `CONDITIONAL PASS` with disclosed conditions): set `status: REVIEW`
   (stage remains `VALIDATION`) and append `QA_PASS`; closure awaits human gate.
8. Run `node _tools/work_index.mjs` and `node _tools/links.mjs`.

## Outputs

- `../../work-items/{ORCA-ID}/validation.md`
- defect records inside it
- Work Item status/stage changes per above; `stage-log.md` entries

## Check

QA's own check: every AC has a result with evidence; every FAIL has a defect; the
recommendation matches the results. Final check is human: `G3-CLOSURE ... APPROVED`
naming `validation.md` v1 is recorded in `approval-log.md`; only then does Coordinator
set `COMPLETED` / stage `DONE`. QA never closes the item or deploys anything.

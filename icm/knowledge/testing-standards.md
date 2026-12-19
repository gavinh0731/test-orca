# Testing standards

Orca has no automated test harness, package manager or test command. Validation is
independent manual verification plus safe repository checks; evidence must be honest
and reproducible. Do not claim a check was run if it was not.

## Test levels for this project

| Level | How it is done here | Evidence recorded |
|---|---|---|
| Unit | No unit runner; exercise the smallest behavior in a browser console or through focused UI steps | browser/OS, steps, observed result |
| Integration | Exercise cross-component flows from `system-map/processes/` (e.g. finish -> persistence) | steps crossing components, observed state/localStorage |
| Regression | Run the baseline checks from `manual-test-checklist.md` matching `CHANGE-IMPACT.md` | each check ID with PASS/FAIL/NOT TESTED |
| Acceptance | Map every `AC-n` in `requirement.md` to a result and evidence | AC table in `validation.md` |

## Required practice

- Start from `../pipeline/04_validation/references/manual-test-checklist.md`; always
  include `REG-01` and the affected checks named in `system-map/CHANGE-IMPACT.md`.
- Run checks in a real browser (current Chrome/Edge/Firefox as available), record
  browser/OS and how the page was opened (`file://` or local static server). Works
  offline; any network request is a regression.
- For destructive/finish flows that need minutes, waiting is acceptable; a temporary
  local instrumentation must never be committed or represented as product code. If a
  check cannot be run, mark `NOT TESTED`/`BLOCKED` with the reason.
- Evidence: exact manual steps, observed values (e.g. time text, toast message,
  localStorage JSON), console/network observations. No invented command output.
- Use safe repository checks when relevant:
  `git status --porcelain`, `git diff -- index.html`,
  `node _tools/work_index.mjs --check`, `node _tools/links.mjs`.
- Task-level checks live in the Task `## Result`; final item evidence is aggregated in
  `validation.md`. Reviewer code review is not a substitute for QA validation.

## QA independence and decision

- QA is not the implementer and does not edit product code or the implementation
  evidence to make a check pass.
- A defect is reproduced, recorded `DEF-###` with severity, expected vs actual, and
  linked to the AC it breaks. Any unresolved FAIL => recommendation `FAIL` => return to
  DEVELOPMENT (`READY`), not a pipeline restart.
- Every AC gets PASS / FAIL / BLOCKED / NOT TESTED. `CONDITIONAL PASS` is allowed only
  with explicitly disclosed residual conditions and still requires `G3-CLOSURE` human
  approval.
- QA never closes the item; closure requires human approval recorded in
  `approval-log.md`.

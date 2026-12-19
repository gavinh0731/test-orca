---
description: Resume or request independent ICM validation and closure prep (04_validation)
agent: intake
---

Use this only as a manual recovery/entry point in `04_validation`.

Verify all tasks are `DONE`, `development.md` exists with review results, and the
work item is in `VALIDATION` per `icm/work-items/ORCA-###/CONTEXT.md` and the
generated index. Invoke `qa-closure` per `icm/agents/qa.md` to produce
`validation.md` with per-criterion results (`PASS` / `FAIL` / `BLOCKED` /
`NOT TESTED`) and evidence. QA must not edit product code; defects return to
`03_development`.

If verification passes, stop and request explicit human `G3-CLOSURE` approval of
`validation.md` (named version). Never mark the work item `COMPLETED` yourself.
Rebuild and validate indexes from `icm/` with the provided tools.

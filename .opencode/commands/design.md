---
description: Resume or request the ICM architecture and planning stages
agent: intake
---

Use this only as a manual recovery/entry point. Verify the work item's recorded
route and approvals in `icm/work-items/ORCA-###/approval-log.md` and the generated
indexes before proceeding.

- `01_architecture`: invoke `architect` per `icm/agents/architect.md` to produce
  `architecture.md`; stop at `G1-ARCHITECTURE` (unless validly skipped by route).
- `02_planning`: after G1 approval (or valid skip record), invoke planner duties per
  `icm/agents/planner.md` to produce `plan.md` and `tasks/TASK-###.md`; stop at
  `G2-PLAN`.

Rebuild and validate from `icm/` with `node _tools/work_index.mjs` and
`node _tools/links.mjs`. Never self-approve a human gate or write product code.

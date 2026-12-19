---
description: Resume or request approved ICM implementation (03_development)
agent: intake
---

Use this only as a manual recovery/entry point in `03_development`.

Verify `G2-PLAN` is recorded as `APPROVED` in
`icm/work-items/ORCA-###/approval-log.md` and that the task appears in
`icm/_index/ready-tasks.md`. Invoke `engineer` per `icm/agents/engineer.md` for
the approved scope only. Engineers must claim/release tasks atomically with
`node _tools/claim_task.mjs`, record evidence in the task's `## Progress` and
`## Result`, and never mark tests as passed without executed evidence. A reviewer
distinct from the implementer records the review result.

After implementation, ensure `development.md` is complete, rebuild/validate from
`icm/`, and hand off to `qa-closure` for independent validation. Do not deploy
or self-close the work item.

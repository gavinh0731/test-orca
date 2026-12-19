---
description: Start a new Orca ICM work item through Intake
agent: intake
---

Follow `AGENTS.md`, `icm/AGENTS.md`, `icm/CONTEXT.md`, and the Intake contract in
`icm/agents/intake.md`.

Receive the request, assign the next unused `ORCA-###` in `icm/work-items/` by
copying `icm/_templates/work-item/`, write `requirement.md`, triage and route per
`icm/pipeline/CONTEXT.md`, and update `stage-log.md`. Never invent approvals,
facts, or test evidence. Rebuild and validate the workspace from `icm/` with
`node _tools/work_index.mjs`, `node _tools/links.mjs`, and
`node _tools/work_index.mjs --check`.

Stop at the required human gate with the exact documents/versions awaiting
explicit human approval. Do not write product code.

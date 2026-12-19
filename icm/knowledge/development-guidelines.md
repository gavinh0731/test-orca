# Development guidelines

How an Engineer executes an approved Orca Task and leaves recoverable evidence.

## Before editing

1. Pick a `READY` Task from `_index/ready-tasks.md`; never work from chat memory.
2. Confirm the Work Item is in `DEVELOPMENT` and `approval-log.md` has
   `G2-PLAN ... APPROVED` (plus `G1-ARCHITECTURE` when architecture is in route).
3. Claim atomically: `node _tools/claim_task.mjs claim ORCA-### TASK-### --agent <id>`.
   If it fails (held/not ready), pick another Task; never hand-edit a claim.
4. Read Task, plan, approved `architecture.md`, the Task's `related_components` cards,
   `CHANGE-IMPACT.md`, and the relevant knowledge files. Do not load unrelated Work
   Items or the whole map.
5. If resuming after interruption: read `## Progress`, `git diff`, and the lock state.
   Reclaim only if expired (`--reclaim-expired`); never assume the old agent's context.

## While editing

- Change only approved scope and files/components named in the plan. A new field,
  DOM id, storage change, or dependency is a scope change: stop and request change
  approval (`_meta/approval-and-change.md`).
- Follow `coding-standards.md`; keep the single-file static app runnable from
  `file://`.
- Append checkpoints to Task `## Progress` (what changed, how verified, next step) and
  renew with `claim_task.mjs heartbeat` before lease expiry. The lease is the only
  concurrency guard; never share a claim id across agents.
- Run the checks the Task/plan names. Record actual commands and observed outcomes;
  never fabricate output. No destructive or production-impacting commands (none should
  be needed for this app).
- If an approved input is wrong, or the Task cannot be completed safely: release as
  `BLOCKED` with `--note "<blocker; owner; next action>"` and stop.

## Submitting and reviewing

- Fill `## Result` (files, checks/results, limitations, deviations) before
  `claim_task.mjs release ... --status REVIEW`; the claim token is cleared and the
  implementer stays in `assignee`.
- A different agent (or human) reviews diff against Task criteria, plan and standards;
  writes `reviewed_by`, `review_result`, `## Review`; pass -> `DONE`, changes ->
  `READY` with findings in `## Progress`. The implementer cannot mark own Task DONE.
- When all Tasks are DONE, fill `development.md` (summary, files, task index, checks,
  review results, deviations) so Coordinator can move the item to `VALIDATION`.

## After code changes: keep the map true

- Update affected System Map cards' behavior and `index.html:NN` citations; set
  `verified` with date and commit. Follow `../system-map/CONTEXT.md` update protocol.
- Update `INTERFACES.md`, `DEPENDENCIES.md`, process cards, and `CHANGE-IMPACT.md` when
  a contract/edge/flow reversed; add missing validation checks to the checklist.
- Rebuild indexes: `node _tools/index.mjs system-map/COMPONENTS system-map/processes`
  and `node _tools/work_index.mjs`, then `node _tools/links.mjs`.
- No release/deploy step exists; do not invent one or push to production.

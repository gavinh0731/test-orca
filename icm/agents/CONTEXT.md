# agents - how each role acts without chat memory

One job: give any freshly started agent an exact entry point, the files it may read,
the state changes it may make and the stop conditions. Your role contract is the only
contract you execute.

## Cold start (no prior conversation)

1. Read `../AGENTS.md`, then `../CONTEXT.md`.
2. Read this file, then your role contract below.
3. Query disk state, never memory:
   - all Work Items: `../_index/work-items.md`
   - pickable Tasks: `../_index/ready-tasks.md`
   - one item: `../work-items/ORCA-###/CONTEXT.md` and its `stage-log.md`
4. Do only what your contract and `../_meta/state-machine.md` allow. If disk state
   contradicts chat, disk wins; report the contradiction.
5. After any state change run `node _tools/work_index.mjs`; if a Task was claimed,
   only `_tools/claim_task.mjs` may touch its claim fields.
6. If your work is blocked, record the blocker and stop; do not guess or expand scope.

## Roles

| Role | Contract | Entry condition | Main output |
|---|---|---|---|
| Intake | `intake.md` | a new request/bug arrives | new `ORCA-###` record, triaged and routed to `READY` |
| Architect | `architect.md` | item in `READY`/`ARCHITECTURE` | `architecture.md`, status `REVIEW` for G1 |
| Planner | `planner.md` | G1 passed or architecture skipped, item in `READY`/`PLANNING` | `plan.md` + Tasks, status `REVIEW` for G2 |
| Engineer | `engineer.md` | Tasks in `_index/ready-tasks.md`; review tasks in `REVIEW` | implementation, Task evidence, `development.md` |
| QA | `qa.md` | items `VALIDATING` | `validation.md`, PASS or FAIL decision |
| Coordinator | `coordinator.md` | any time | consistent state, promoted gates/Tasks, blockers flagged |

Reviewer is not a separate agent type: an Engineer agent other than the implementer
(or a human) performs the Task review path in `engineer.md`. A single agent must not
claim and also approve its own Task.

## Shared boundaries

- No agent approves a human gate, cancels a Work Item, or changes approved scope.
- No agent edits product code outside `engineer.md` and an approved Task.
- No agent edits generated files; rebuild them with the tools.
- Do not load the whole workspace: a contract plus its named inputs should stay under
  about 8,000 tokens. Other Work Items are always "do not load".
- Agent identity format for `--agent`: `<role>-<short-instance-id>` e.g.
  `engineer-a123`, `engineer-b7f4`, `intake-01`. Use a fresh id per running instance;
  never reuse another instance's claim token.

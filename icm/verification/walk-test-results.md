# Walk-Test Results - 2026-12-19

Scope: verify the `icm/` workspace rules, validator, generated indexes and claim tool
by running complete, cold-start scenarios in a disposable sandbox. The real
`index.html`, root `AGENTS.md`, `.opencode/` and `docs/tasks/` were not modified.

## Environment and method

- Repository: `D:\project\test-project` at commit `29049e7` (tracked file: `index.html`).
- Runtime: Node.js `v26.14.0`; no Python available, so all tools are dependency-free
  Node ESM scripts under `icm/_tools/`.
- Sandbox: `R:\Temp\opencode\orca-icm-walktest-20261219\` (copy of `icm/` plus a copy
  of `index.html`). Work Items and locks below exist only in that sandbox.
- Harness: `walktest.mjs` in the sandbox root copied core templates, filled fixture
  records, and spawned the real CLI tools (`work_index.mjs`, `claim_task.mjs`,
  `links.mjs`, `index.mjs`) as child processes. `verify-map.mjs` read the real
  `index.html` copy and checked every System Map citation.
- Result (final workspace re-run): **136 assertions passed, 0 failed**; final sandbox
  indexes matched a fresh build (`0 errors, 0 warnings`), final sandbox `links.mjs`:
  `110 files, 250 links and inputs checked, 0 broken`.
- Fixture note: all implementation/validation evidence text in the sandbox is clearly
  labelled as walk-test simulation; no product code was edited and no deployment or
  destructive repository action was performed. Human gate approval rows in the sandbox
  are fixture strings used to test state transitions, not real approvals.

## Scenario 1 - New FEATURE (full route, all three gates): ORCA-001

Request: "Add keyboard shortcut to start or pause the timer" (`FEATURE`, `NORMAL`).

| Step | Observed result |
|---|---|
| Intake `NEW` -> `TRIAGE` -> `READY` at `ARCHITECTURE` (`ROUTE-FEATURE-FULL`, mode `FULL`) | `work_index.mjs --check` exit 0 at each state; `_index/work-items.md` lists ORCA-001 |
| Architect starts (`IN_PROGRESS`), writes `architecture.md`, submits `REVIEW` | Validator passes; no Task or plan exists yet; G1 pending |
| Fixture human row `G1-ARCHITECTURE ... APPROVED` recorded; Coordinator moves to `PLANNING` | Validator passes; planning is blocked before the row exists |
| Planner writes `plan.md` + `TASK-001` (depends none), `TASK-002` (depends `TASK-001`), submits `REVIEW` | Validator passes; `_index/ready-tasks.md` still `_No ready tasks._` before G2 |
| Fixture `G2-PLAN ... APPROVED`; item `DEVELOPMENT/READY`, `TASK-001` READY | Ready index lists only `TASK-001`; `TASK-002` stays TODO |
| `engineer-impl-a` runs `claim ORCA-001 TASK-001`, heartbeat, fills `## Result`, releases `--status REVIEW` | `CLAIMED ... attempts=1; token=...`; Work Item `READY -> IN_PROGRESS`; lock exists only while `IN_PROGRESS`; release removes lock |
| Reviewer `engineer-rev-b` (different id) sets `TASK-001` `DONE`, Coordinator promotes `TASK-002` READY and item `READY` | Validator passes; ready index moves to `TASK-002` |
| `engineer-impl-b` claims/completes `TASK-002`; reviewer `engineer-rev-a` passes it | After both Tasks are DONE but before stage move, validator exits 1 with `all Tasks are DONE; item must move to VALIDATION/VALIDATING` - expected guard |
| `development.md` written; item `VALIDATION/VALIDATING`; QA writes `validation.md` (`PASS`) and sets `REVIEW`; fixture `G3-CLOSURE ... APPROVED`; item `COMPLETED/DONE` | Validator passes at every valid state; final index row shows `COMPLETED | DONE` |

## Scenario 2 - Simple BUG skips ARCHITECTURE: ORCA-002

Request: "Pause button label stays on Pause after timer finishes" (`BUG`, `HIGH`).

- Routed by `ROUTE-BUG-SIMPLE`: `route: [PLANNING, DEVELOPMENT, VALIDATION]`,
  `architecture_mode: SKIPPED`.
- `stage-log.md` contains one skip line with all required fields:
  `rule=ROUTE-BUG-SIMPLE | reason=... | risk=LOW: ... | downstream=... |
  decided_by=intake-01 | human_approval=n/a-rule`.
- Validator accepted the route; `architecture.md` was absent throughout; no
  `G1-ARCHITECTURE` row exists; G2/G3 gates and all mandatory stages still ran.
- Planner created one `FIX` Task, Engineer claimed/released it, independent reviewer
  passed it, QA recommended PASS, fixture G3 approved, final state `COMPLETED/DONE`.
- Result: skip path works only with the recorded rule data; `PLANNING`, `DEVELOPMENT`,
  `VALIDATION` and G2/G3 were not skipped.

## Scenario 3 - IMPROVEMENT LITE + interrupted agent resume: ORCA-003

Request: "Include completed count in the task stats line" (`IMPROVEMENT`, `LOW`,
`architecture_mode: LITE`).

| Step | Observed result |
|---|---|
| Route `ROUTE-IMPROVEMENT-LITE` | Accepted with LITE; full route retained; G1/G2 still required |
| G1/G2 fixture approvals; `TASK-001` READY | Item in `DEVELOPMENT`, `engineer-resume-a` claims with `--ttl-minutes 1` |
| `engineer-resume-b` tries `claim --reclaim-expired` while lease active | Exit 2: `task TASK-001 claim by engineer-resume-a is still active until ...` |
| Sandbox time simulation: lock `expires_at` rewritten to a past timestamp (tool has no clock-injection switch) | `work_index.mjs` exits 0 with `WARN ... claim lease expired ... (agent engineer-resume-a); reclaim with --reclaim-expired`; `_index/ready-tasks.md` stale-claim table names old agent |
| Claim by `engineer-resume-b` without flag | Exit 2: `task TASK-001 status is IN_PROGRESS, not READY` |
| Claim by `engineer-resume-b` with `--reclaim-expired` | Exit 0: `CLAIMED ... attempts=2`; Task Progress records `reclaimed expired claim from engineer-resume-a`; Task `claimed_by` updated |
| Old agent heartbeat and release with old token | Exit 2 both: `lease lost ... token/agent mismatch (fenced)` and `release rejected (fenced)`; Task still belongs to new agent |
| New agent heartbeat succeeds; resumes from `## Progress`, fills Result, releases REVIEW; reviewer `engineer-resume-c` passes; normal QA/G3 closure | All validator checks pass; item ends `COMPLETED/DONE` with `architecture.md` present in LITE mode |

## Scenario 4 - Concurrent Task claims: ORCA-004..ORCA-008

Five DEVELOPMENT/READY fixture items each had one READY Task. Twelve claim processes
were spawned concurrently across them: two each for ORCA-004..ORCA-007 and four for
ORCA-008.

| Item | Claim processes | Winner | Losers |
|---|---|---|---|
| ORCA-004 | 2 | `engineer-race-004a` | 1 exit 2 (`status is IN_PROGRESS, not READY`) |
| ORCA-005 | 2 | `engineer-race-005a` | 1 exit 2 (same) |
| ORCA-006 | 2 | `engineer-race-006a` | 1 exit 2 (same) |
| ORCA-007 | 2 | `engineer-race-007a` | 1 exit 2 (same) |
| ORCA-008 | 4 | `engineer-race-008a` | 3 exit 2 (same) |

After races: every item was `IN_PROGRESS`, each Task had `attempts: 1`, exactly one
`CLAIM` Progress line, one lock whose `agent` equals the winner, and no task remained
in `_index/ready-tasks.md`; `work_index.mjs --check` returned 0 errors. In this run
the losing processes observed the winner's Task state change before they reached the
exclusive lock creation (`wx`), so the failure message was `status is IN_PROGRESS`
rather than `claim race lost`; both paths reject without writing. A separate seeded
active-lock fixture (ORCA-095, Task still `READY`) confirmed claim is also blocked by
lock presence alone: exit 2 `task TASK-001 is already claimed by engineer-holder until ...`,
Task unchanged.

## Scenario 5 - System Map impact analysis on real `index.html`

`verify-map.mjs` verified the sandbox copy hash matches the repository `index.html`
(838 content lines, unchanged). Results:

- **Citations:** 188 `index.html:NN` / range citations across 12 System Map files,
  102 distinct ranges; every cited line/range is within 1..838; maximum cited line is
  835.
- **Impact A - shorten focus duration (25 -> 20 min):** `CHANGE-IMPACT.md` section 1
  opens `timer-engine`, `focus-session`, and `ui-shell` (static hint citation
  `index.html:347`), lists checks `SMOKE-01`, `SMOKE-02`, `SMOKE-03`, `FINISH-01`,
  `FINISH-02`, `THEME-01`, `TITLE-01`, and explicitly excludes storage shape, audio
  synth internals and task add/delete. Source checks: line 347 is the static 25/5
  hint; lines 414-418 define `FOCUS_MS = 25 * 60 * 1000`, `BREAK_MS = 5 * 60 * 1000`,
  `DEFAULT_TITLE`, `RING_R = 104`, `RING_C`.
- **Impact B - add a saved task field:** section 3 opens `persistence`,
  `state-persistence`, `todo-list`, `timer-engine` and `INTERFACES.md` section 1, and
  states old saved items may lack a new field; normalize in `loadState` or tolerate
  missing values (changing the storage key needs migration/fallback). Source checks:
  `loadState()` at lines 455-470 checks `Array.isArray(parsed.tasks)` and defaults
  missing `currentId`/`focusCount`; line 747 tolerates missing per-task `tomatoes`
  with `task.tomatoes > 0`.
- **Impact C - cloud sync/backend (no matching scenario):** no scenario matches;
  `CHANGE-IMPACT.md` says to stop and record `NEEDS_ANALYSIS` rather than guess;
  `INTERFACES.md` states there is no `fetch`/`XMLHttpRequest`, cookies, iframe/postMessage
  or server API; `DEPENDENCIES.md` states no third-party package, CDN, build tool, CI
  or test harness exists. A full-route architecture stage must analyze it before any
  map extension.

## Negative guard checks

All scratch fixtures were removed after each check; final rebuild: `0 errors, 0 warnings`.

| Invalid state | Validator / tool result |
|---|---|
| FEATURE placed in `PLANNING` without G1 approval (and missing `architecture.md`) | Exit 1: `architecture stage output architecture.md is missing` and `past ARCHITECTURE without G1-ARCHITECTURE APPROVED in approval-log.md` |
| FEATURE routed with SKIPPED architecture and a skip record | Exit 1: `architecture skip is only allowed for BUG unless ROUTE-EXCEPTION approved` |
| FEATURE using LITE architecture | Exit 1: `LITE architecture is only allowed for IMPROVEMENT unless ROUTE-EXCEPTION approved` |
| Task `DONE` with `reviewed_by == assignee` | Exit 1: `DONE reviewer must differ from implementer` (plus expected stage-state errors) |
| Claim against a Task with an active lock file | Claim process exit 2, message `already claimed by engineer-holder`; Task remained `READY` |

Expected error from Scenario 1: all Tasks DONE while still in `DEVELOPMENT` -> exit 1
`all Tasks are DONE; item must move to VALIDATION/VALIDATING` and
`IN_PROGRESS item in DEVELOPMENT needs at least one IN_PROGRESS/REVIEW Task`.

Final sandbox state: 8 Work Items (ORCA-001..003 COMPLETED/DONE, ORCA-004..008
IN_PROGRESS/DEVELOPMENT), 9 Tasks, 0 ready tasks, 0 stale claims, 0 errors.

## Workspace fixes discovered by the walk tests

1. **Record templates were split from deliverable starters.** Copying
   `_templates/work-item/` wholesale previously put blank `architecture.md`,
   `plan.md`, `development.md` and `validation.md` into every new item, so a skipped
   route looked as if it had an architecture deliverable and blank headings could count
   as present. Intake now copies only `_templates/work-item/` (CONTEXT, requirement,
   approval-log, stage-log); stage agents copy starters from `_templates/records/`.
2. **Work Item state after review decisions.** `work_index.mjs` enforces that a
   `DEVELOPMENT` item in `IN_PROGRESS` has an active Task and a `READY` item has at
   least one READY Task. Coordinator/Engineer/state-machine docs now require
   re-deriving Work Item `READY`/`BLOCKED` after reviewer `DONE`/`changes_requested`,
   with a `STATUS` stage-log entry.
3. **Validator hardening added during implementation and re-tested:** Work Item
   dependencies are checked after all items load (works regardless of ID order);
   cancellation before routing with empty `route` is accepted; skipped-route records
   must include `decided_by=` and `human_approval=`; `architecture_mode` must be null
   before routing.
4. **Tool/doc alignment:** `release` updates the Task before unlinking the lock;
   `stage-log` template lists the `STATUS` event; `claim_task.mjs` behavior is
   documented in `_meta/state-machine.md`; `links.mjs` input paths were corrected so
   the workspace checks cleanly.
5. **`links.mjs` clean baseline:** the repository workspace ends at
   `53 files, 242 links and inputs checked, 0 broken` after `DESIGN.md` and the
   verification docs were added.

## Residual risks and untested edges

- Fixtures are synthetic state/evidence tests; they do not exercise the browser UI,
  audio, or real product behavior. Validation of actual Orca code changes still needs
  human/browser checks per `pipeline/04_validation/references/manual-test-checklist.md`.
- Lease expiry was simulated by rewriting `expires_at` in the sandbox lock instead of
  waiting for wall-clock TTL. Real wall-clock expiry is the same comparison
  (`expires_at <= Date.now()`), but timing was not waited out.
- Filesystem leases are not a multi-writer database transaction: `claim`, `heartbeat`
  and `release` touch lock JSON plus Task/Work Item Markdown files sequentially. A
  crash between writes, or a heartbeat racing the exact instant of an expired reclaim,
  can leave a mismatched lock/record that an operator or Coordinator must repair from
  disk. Single-winner claiming and post-reclaim fencing are tested; simultaneous
  heartbeat/reclaim interleavings are not.
- The concurrent claim run rejected losers on Task status rather than observing the
  low-level `wx` EEXIST branch; exclusive-create is implemented and active-lock refusal
  is tested separately, but no deterministic process barrier was inserted to force
  both to reach `wx` at the same microsecond.
- `work_index.mjs` enforces structural invariants and gate/evidence presence, not the
  semantic quality of written evidence; checklists and human gates remain responsible
  for judging content. Placeholder headings copied without filling could still pass
  structural checks unless the reviewer notices.
- Root workflow (`AGENTS.md`, `.opencode/`, `docs/tasks/`) was intentionally left
  untouched; its interaction with `icm/` remains an open decision in `DESIGN.md`.

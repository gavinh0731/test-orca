# Pipeline - how a Work Item moves

One job: decide which stages a Work Item runs, in what order, and what each stage must
deliver before the next one starts. Status values and every legal transition live in
`../_meta/state-machine.md`; this file owns the routing rules and the stage map.

## Stages

| Stage | Folder | Job | Deliverable (in the Work Item folder) | Exit check |
|---|---|---|---|---|
| 01 | `01_architecture/` | understand impact and design | `architecture.md` | `G1-ARCHITECTURE` human approval |
| 02 | `02_planning/` | decompose into executable Tasks | `plan.md` + `tasks/TASK-###.md` | `G2-PLAN` human approval |
| 03 | `03_development/` | implement, integrate, review | source changes, Task evidence, `development.md` | all Tasks `DONE`, reviewed, evidence complete |
| 04 | `04_validation/` | independently verify, regress, close | `validation.md`, defects | QA PASS then `G3-CLOSURE` human approval |

There is no initiation, release, deployment, maintenance or product-lifecycle stage.
New features and bug fixes are new Work Items, never new pipelines.

## Conditional routes

The route is decided at `TRIAGE` and written to the Work Item frontmatter
(`route`, `architecture_mode`) and `stage-log.md`. When in doubt, use the safer
fuller route. Mandatory: `PLANNING → DEVELOPMENT → VALIDATION` for every Work Item.

| Case | Rule id | Route | `architecture_mode` | Gate |
|---|---|---|---|---|
| Any `FEATURE` | `ROUTE-FEATURE-FULL` | ARCHITECTURE → PLANNING → DEVELOPMENT → VALIDATION | `FULL` | G1, G2, G3 |
| `BUG`, every simple-bug condition below | `ROUTE-BUG-SIMPLE` | PLANNING → DEVELOPMENT → VALIDATION | `SKIPPED` | skip record, G2, G3 |
| Any other `BUG` | `ROUTE-BUG-FULL` | ARCHITECTURE → PLANNING → DEVELOPMENT → VALIDATION | `FULL` | G1, G2, G3 |
| `IMPROVEMENT`, every low-risk condition below | `ROUTE-IMPROVEMENT-LITE` | ARCHITECTURE → PLANNING → DEVELOPMENT → VALIDATION | `LITE` | G1, G2, G3 |
| Any other `IMPROVEMENT` | `ROUTE-IMPROVEMENT-FULL` | ARCHITECTURE → PLANNING → DEVELOPMENT → VALIDATION | `FULL` | G1, G2, G3 |
| Anything else, unclear, or rule conditions not all true | default | ARCHITECTURE → PLANNING → DEVELOPMENT → VALIDATION | `FULL` | G1, G2, G3 |

### `ROUTE-BUG-SIMPLE` - all conditions must hold

1. The BUG is reproducible with concrete steps; expected and actual behavior are clear.
2. Existing System Map identifies the affected component(s); no component, interface or
   data-model addition is required.
3. The fix changes no entry in `system-map/INTERFACES.md`, no localStorage schema/key,
   no public UI behavior outside the defect, and adds no dependency.
4. No security, privacy, or data-loss impact; no migration needed.
5. The fix is localized (route rule: expected to need at most two Tasks, all in one
   component) and has testable acceptance criteria including a regression check.
6. Any doubt or unknown means **full route**, not a skip.

### `ROUTE-IMPROVEMENT-LITE` - all conditions must hold

1. It improves existing behavior; it is not a new feature or new component.
2. It changes no interface contract, localStorage schema, external dependency, or
   security/permission boundary; it is easily reversible.
3. Affected components, interfaces and existing behavior are confirmed from the
   current System Map; no `NEEDS_ANALYSIS` unknown is load-bearing.
4. The `architecture.md` may be short but must contain requirement analysis, existing
   behavior, impact analysis with map citations, a technical note and test strategy.
   No long alternatives section is required.

A route that is not strictly produced by these rules needs a `ROUTE-EXCEPTION`
approval in `approval-log.md` before triage can finish.

## Skip record requirements

Every skipped or shortened stage records, in `stage-log.md`: rule id, reason, risk
judgment, confirmation that downstream stages have what they need, deciding agent and
human approval reference when applicable. Format is normative in
`../_meta/state-machine.md`. `PLANNING`, `DEVELOPMENT`, `VALIDATION`, and the gates
listed in `../_meta/approval-and-change.md` are never skipped.

## Reading order for a stage agent

1. `../../AGENTS.md` and `../../CONTEXT.md` if you just arrived.
2. Your role contract in `../../agents/`.
3. This pipeline map, then your stage's `CONTEXT.md`.
4. The Work Item's `CONTEXT.md`, `stage-log.md`, `approval-log.md`, and inputs named
   by the stage contract. Never load other Work Items' files.

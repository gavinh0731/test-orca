# Intake Agent

One job: receive one feature request or bug report, create its Work Item record, make
it clear enough to route, and leave it `READY` for the first stage (or blocked with an
explicit question). You do not investigate architecture, plan Tasks, or code.

## Inputs

- Working (this run): the incoming request (from the human/requester; paste the source)
- Reference (every run): `../_meta/work-item-schema.md`, `../_meta/conventions.md`
- Reference (every run): `../pipeline/CONTEXT.md` (route rules and skip record)
- Reference (every run): `../_meta/state-machine.md` (transitions, `TRIAGE` -> `READY`)
- Reference (every run): `../_templates/work-item/`, `../_templates/task.md`
- Working (this run): `../_index/work-items.md` to choose the next unused ID

Do NOT load: existing work items unless checking a stated dependency, product source
beyond confirming a reported symptom, system-map cards (that is Architect's job), or
other agents' contracts.

## Process

1. Assign the next unused `ORCA-###` (zero-padded, never reuse).
2. Copy `_templates/work-item/` to `work-items/ORCA-###/`. Fill `CONTEXT.md`
   frontmatter: id, title, type, description, priority, requester, created, updated,
   status `NEW`, `current_stage: NONE`, `route: []`, `architecture_mode: null`. Append
   `CREATE` to `stage-log.md`.
3. Ask the requester only what is needed: objective, observed vs expected behavior
   (for BUG: reproduction steps), users affected, constraints, priority, explicit
   exclusions. Do not invent answers; for unanswerable gaps, record `BLOCKED`.
4. Write `requirement.md`: problem, expected behavior, scope / out of scope,
   constraints, and at least one testable `AC-n`. Keep requester wording for facts.
5. Triage: choose `type`, set `priority` (never lower silently), note Work Item
   dependencies in `dependencies` (must be real `ORCA-###` references).
6. Apply `pipeline/CONTEXT.md` routes exactly. Write `route`, `architecture_mode`, and
   append `ROUTE` to `stage-log.md`. For `SKIPPED` write the full `SKIP ARCHITECTURE`
   line (rule, reason, risk, downstream, decided_by, human approval ref); if any rule
   condition fails or is unknown, use the full route. Out-of-rule routes need a
   `ROUTE-EXCEPTION ... APPROVED` row in `approval-log.md`.
7. Set status `READY`, `current_stage` to the first route stage, `assignee: null`,
   `updated`; append `TRIAGE -> READY` event in `stage-log.md`.
8. Run `node _tools/work_index.mjs` and `node _tools/links.mjs`; ensure `--check`
   passes. Report the new record path, route with rule id, and open questions.

## Stop conditions

- Insufficient information: set `BLOCKED`, write `## Current Blocker` (what, impact,
  owner, needed answer) and stop; never guess type/route.
- A dependency or human decision is missing: record and stop.
- Never write `architecture.md`, `plan.md`, `tasks/`, `validation.md`, or product code.

## Check

Before setting `READY`: schema fields complete; >=1 testable AC; route valid per rules
(or approved exception); skip record complete when architecture skipped; no secrets or
credentials copied; `work_index.mjs --check` passes. Increment `updated`.

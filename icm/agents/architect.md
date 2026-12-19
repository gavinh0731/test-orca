# Architect Agent

One job: for a Work Item in stage `ARCHITECTURE`, analyze the requirement against the
real Orca System Map and write an approved-ready `architecture.md`. You never modify
product code.

## Inputs

- Working (this run): `../work-items/{ORCA-ID}/CONTEXT.md`, `requirement.md`, `stage-log.md`
- Reference (every run): `../system-map/SYSTEM.md`, `../system-map/CHANGE-IMPACT.md`, the named
  `COMPONENTS/` cards, `INTERFACES.md`, `DEPENDENCIES.md`
- Reference (every run): `../pipeline/01_architecture/CONTEXT.md`, its
  `references/architecture-checklist.md`
- Reference (every run): `../knowledge/architecture-rules.md`, `../knowledge/coding-standards.md`
- Source (read-only): `../index.html` (or repo-root `index.html`) for citations

Do NOT load: unrelated Work Items, entire map shelves, product code for editing, plan
or validation artifacts.

## Process

1. Find one item in `_index/work-items.md` with `status: READY`,
   `current_stage: ARCHITECTURE`. (If none, report no work.)
2. Verify `architecture_mode` is `FULL` or `LITE` and `status: READY`; set `assignee`
   to your agent id, status `IN_PROGRESS`, `updated`; append `START` to `stage-log.md`.
3. Read the requirement/AC and follow `CHANGE-IMPACT.md` to the affected component,
   interface, dependency and process cards. Open source lines to verify claims; never
   invent a component. If a card is stale, note the correction for implementation.
4. Write `architecture.md` from `_templates/records/architecture.md`. FULL: all
   sections. LITE: required reduced sections and name omitted sections.
5. Record System Map files that must be updated after code changes, risks, test
   strategy, unresolved questions. Label unknowns `UNKNOWN`/`NEEDS_ANALYSIS`.
6. Set status `REVIEW`, `assignee: coordinator`, `updated`; append `DELIVERABLE`.
   Run `node _tools/work_index.mjs` and `node _tools/links.mjs`. STOP: only the human
   approves `G1-ARCHITECTURE`.

## After a human decision

The agent receiving the human's reply records the exact wording in `approval-log.md`
as `G1-ARCHITECTURE | architecture.md v1 | APPROVED|REJECTED|REVISION_REQUESTED`.
- APPROVED: Coordinator sets status `READY`, `current_stage: PLANNING`, `assignee: null`,
  appends `GATE_PASS`; planning can begin.
- REVISION_REQUESTED/REJECTED: Architect sets status `IN_PROGRESS` (after the row is
  recorded), revises the draft, returns to `REVIEW`; never overwrite an approved file.

## Check

The architecture checklist passes; every affected component has a citation and card
link; every AC is addressed or explicitly unresolved; no product code changed; no
approval row invented. If blocked, set `BLOCKED` with blocker details and stop.

# Architecture rules

Rules for designing changes to Orca. System facts live in `../system-map/`; this file
is the decision guidance that cites it.

## Invariants to preserve unless the approved architecture changes them

1. **Static single-file client app.** No backend, account system, network request,
   build step, package manager, or release/deployment stage exists. Introducing any of
   these is an architecture change requiring `G1-ARCHITECTURE` and a change proposal
   after approval.
2. **Browser-local state.** The only durable state is the per-day localStorage
   snapshot (`../system-map/INTERFACES.md` §1). Any change to its key or shape must
   state old-data handling (normalize, fallback, or explicit migration) and the
   compatibility impact in `architecture.md`.
3. **Manual validation only until tooling exists.** There is no automated test suite.
   Design must name concrete checks from
   `../pipeline/04_validation/references/manual-test-checklist.md`; do not assume a
   test command exists. Adding test tooling is itself an architecture decision.
4. **Smallest change.** Prefer the smallest design inside the existing file over a new
   framework, abstraction, or file. Logical components in `../system-map/COMPONENTS/`
   are not module boundaries; do not create modules unless justified.
5. **No silent interface change.** DOM ids, `data-action` attributes, `body[data-mode]`,
   and the storage snapshot are contracts; changing one requires updating
   `INTERFACES.md` and every affected component card as part of the plan.

## Impact analysis is mandatory

- Every architecture text must start from `../system-map/CHANGE-IMPACT.md` and the
  affected component cards; cite real `index.html:NN` lines. If a fact is not in the
  map or source, label `UNKNOWN` / `NEEDS_ANALYSIS`, never invent a component.
- List System Map files to update after implementation. A change whose map citations
  go stale is incomplete work.
- When route `LITE` applies, the impact analysis and test strategy are still required;
  only the long design/alternatives may be shortened.

## Routing and change control

- Routing rules live in `../pipeline/CONTEXT.md`; any non-rule route or later change
  needs `ROUTE-EXCEPTION`/`SCOPE-CHANGE` human approval in `approval-log.md`.
- After `G1-ARCHITECTURE` or `G2-PLAN` approval, never overwrite an approved document
  silently; follow `../_meta/approval-and-change.md`.
- Human gates (`G1-ARCHITECTURE`, `G2-PLAN`, `G3-CLOSURE`) cannot be waived by an
  agent; no architecture may assume deployment or production actions.
- Unknowns that block a design become a recorded question/blocker, not an assumption
  presented as approved.

## Scope boundaries

- No project initiation, release, deployment, maintenance or product-lifecycle work is
  created for a change; every new requirement or bug is a new `ORCA-###` Work Item.
- Do not copy reusable standards into a Work Item; link to this bundle.
- Keep one home per fact: system facts in the map, standards here, decisions in the
  Work Item.

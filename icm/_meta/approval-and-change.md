# Approval and change control

## Human gates

The human owner is the sole approver. An approval is valid only when the user clearly
approves the **named Work Item and named deliverable/version**. Silence, "continue",
general encouragement, or a request to explain is not approval. If wording is
ambiguous, ask one short clarification.

Every decision is recorded in `work-items/ORCA-###/approval-log.md` with this format:

```
- YYYY-MM-DD | <GATE-ID> | <document> v<N> | <DECISION> | <exact user wording> | recorded by <agent id>
```

`DECISION` is `APPROVED`, `REJECTED`, or `REVISION_REQUESTED`. Never paraphrase
"exact user wording"; quote it (use a quote if the original was another language). If
the log cannot be written reliably, say so and do not claim it was recorded.

Gate IDs: `G1-ARCHITECTURE`, `G2-PLAN`, `G3-CLOSURE`, `ROUTE-EXCEPTION`, `SCOPE-CHANGE`.

Who records: Intake or Coordinator receives the human reply and writes the row; any
other agent who receives an explicit approval may write the row and perform the
transition only if the row is valid. No agent may mark `APPROVED` on its own.

## No silent scope or design change

After a deliverable is approved, it is not overwritten. If new facts invalidate it:

1. Stop affected work; do not implement past the mismatch.
2. Write a short change proposal in the Work Item `stage-log.md` with a `CHANGE` line:
   affected approved documents, what changes, impact, options, and status `PROPOSED`.
3. Record the request in `approval-log.md` as `PENDING` (use a `SCOPE-CHANGE` row with
   decision `PENDING` until the human answers; exact wording only after the answer).
4. Set the item `BLOCKED` if work cannot safely continue.
5. After explicit human approval, record `SCOPE-CHANGE ... APPROVED | exact wording`;
   create a revised document version (e.g. `architecture.md` v2 as
   `architecture-v2.md` or an appendix; keep v1 intact) and update links/stage-log.
6. Resume only the affected work; re-run its check and any downstream gate
   whose input changed.

A change covered by the approved plan needs no new gate. A change to requirement,
architecture, public interface, data/storage schema, security boundary or test
strategy needs one. Route changes also need `ROUTE-EXCEPTION ... APPROVED` unless they
strictly match the routing rules in `pipeline/CONTEXT.md` at triage.

## Conditional pipeline skips

- Only stage `ARCHITECTURE` can ever be skipped, and only for a `BUG` meeting every
  simple-bug rule in `pipeline/CONTEXT.md`, or by explicit `ROUTE-EXCEPTION` approval.
- `IMPROVEMENT` may use `LITE` architecture by rule; the impact analysis and testing
  are never skipped.
- Every skip records reason, risk assessment, downstream-input confirmation and the
  deciding actor in `stage-log.md` (format in `state-machine.md`).
- `PLANNING`, `DEVELOPMENT`, `VALIDATION` and all applicable human gates are never
  skipped.

## Blocked / rejection handling

- A specialist who finds a material ambiguity stops, writes a blocker in the Work Item
  `CONTEXT.md` (`## Current Blocker`: what, impact, owner, needed decision) and appends
  `stage-log.md`; status becomes `BLOCKED` (from non-review states) rather than
  guessing.
- A gate rejection records the exact wording and sends the item back to the same
  stage's `IN_PROGRESS`; the deliverable is revised before re-requesting the same gate.
- A QA failure returns to `DEVELOPMENT` (`READY`); fix Tasks reference the defect IDs.
  The pipeline does not restart from Architecture.
- Only the human can cancel a Work Item or approve a scope exception.

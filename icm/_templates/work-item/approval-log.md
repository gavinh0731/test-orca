# Approval Log - ORCA-XXX

Append-only. Never rewrite an earlier decision. Format:

`- YYYY-MM-DD | GATE-ID | document vN | DECISION | exact user wording | recorded by <agent>`

Gates: `G1-ARCHITECTURE`, `G2-PLAN`, `G3-CLOSURE`, `ROUTE-EXCEPTION`, `SCOPE-CHANGE`.
Decisions: `APPROVED`, `REJECTED`, `REVISION_REQUESTED`, `PENDING` (proposal only).
Record the user's exact wording; never infer approval from silence or vague replies.

## Decisions

- YYYY-MM-DD | GATE-ID | document v1 | PENDING | | waiting for explicit human approval

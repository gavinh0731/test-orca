# Stage Log - ORCA-XXX

Append-only, oldest first. One bullet per event. Events:
`CREATE`, `ROUTE`, `SKIP ARCHITECTURE`, `START`, `STATUS`, `DELIVERABLE`, `GATE_PASS`,
`REVISION`, `BLOCKED`, `UNBLOCKED`, `TO_VALIDATION`, `QA_PASS`, `QA_FAIL`,
`CHANGE`, `CLOSED`, `CANCELLED`.

```
- YYYY-MM-DD | EVENT | detail | actor=<agent id>
```

Skip record format (required when `architecture_mode: SKIPPED`):

```
- YYYY-MM-DD | SKIP ARCHITECTURE | rule=<rule id> | reason=<why> | risk=LOW: <risk judgment> | downstream=<what stage 02 receives> | decided_by=<agent id> | human_approval=<n/a-rule | ROUTE-EXCEPTION ref>
```

## Events

- YYYY-MM-DD | CREATE | record created from template | actor=intake

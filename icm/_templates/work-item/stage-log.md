# 階段紀錄 - ORCA-XXX

僅附加，最舊者在前。每個事件一行項目。事件：
`CREATE`、`ROUTE`、`SKIP ARCHITECTURE`、`START`、`STATUS`、`DELIVERABLE`、`GATE_PASS`、
`REVISION`、`BLOCKED`、`UNBLOCKED`、`TO_VALIDATION`、`QA_PASS`、`QA_FAIL`、
`CHANGE`、`CLOSED`、`CANCELLED`。

```
- YYYY-MM-DD | EVENT | detail | actor=<agent id>
```

略過紀錄格式（當 `architecture_mode: SKIPPED` 時必須）：

```
- YYYY-MM-DD | SKIP ARCHITECTURE | rule=<rule id> | reason=<why> | risk=LOW: <risk judgment> | downstream=<what stage 02 receives> | decided_by=<agent id> | human_approval=<n/a-rule | ROUTE-EXCEPTION ref>
```

## 事件

- YYYY-MM-DD | CREATE | record created from template | actor=intake

---
id: ORCA-XXX
title: ""
type: FEATURE
priority: NORMAL
description: ""
status: NEW
current_stage: NONE
route: []
architecture_mode: null
assignee: null
dependencies: []
requester: ""
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# ORCA-XXX - {title}

One-line outcome: {what changes for the user of Orca}.

## Records

| File | Content | State |
|---|---|---|
| `requirement.md` | problem, expected behavior, scope, constraints, acceptance criteria | written at intake |
| `architecture.md` | requirement analysis, system impact, design, technical review | absent until stage 01 |
| `plan.md` | execution plan, task map, test strategy | absent until stage 02 |
| `tasks/` | one `TASK-###.md` per Task | created by Planner |
| `development.md` | integration summary and review outcomes | absent until stage 03 closes |
| `validation.md` | AC results, checks, defects, recommendation | absent until stage 04 |
| `approval-log.md` | append-only human gate decisions | always present |
| `stage-log.md` | append-only state and skip history | always present |

## Current State

- Status: see frontmatter.
- Next action: {what the next agent or human must do}
- Blocker: none

## Reading Order for a Cold Agent

1. This file's frontmatter.
2. Your role contract in `../../agents/CONTEXT.md`.
3. The stage contract for `current_stage` in `../../pipeline/`.
4. Only the records your stage needs (named in that contract).

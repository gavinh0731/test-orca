# Orca ICM Workspace

Orca's execution system. Work enters as a feature request or bug report and leaves as
an approved, validated Work Item. Rules, records, system map and knowledge live here;
nothing depends on an earlier chat.

## Where things live

| Path | What it holds |
|---|---|
| `CONTEXT.md` | the four ICM forms and how they connect |
| `pipeline/` | `01_architecture` → `02_planning` → `03_development` → `04_validation` |
| `work-items/` | Record Library: one record per `ORCA-###` Work Item |
| `system-map/` | map of the real Orca system (`index.html`), not a design wish |
| `knowledge/` | reusable standards, rules and guidelines |
| `agents/` | execution contracts for each agent role |
| `_meta/` | schemas, state machine, conventions |
| `_templates/` | blank starters; a new record is a copy, never a blank page |
| `_index/` | generated cross-record views; never edit by hand |
| `_tools/` | link check, index builders, state validation, atomic task claim |
| `verification/` | walk-test evidence |
| `DESIGN.md` | design record, decisions and open questions |

## Route by what just happened

| If | Go to |
|---|---|
| starting or resuming any work | `agents/CONTEXT.md`, then your role contract |
| a new feature request or bug arrived | `agents/intake.md` |
| unsure where a task stands | `_index/work-items.md`, then its work item |
| an Engineer needs a pickable task | `_index/ready-tasks.md` |
| a change will touch product code | `system-map/SYSTEM.md` |
| a field, state or rule is unclear | `_meta/CONTEXT.md` |

## The one rule

Status is what is on disk. No stage advances, no task is claimed, and no gate passes
without the record and check named in `_meta/state-machine.md`.

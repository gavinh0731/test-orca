# Orca ICM - the workspace in one screen

Orca is an existing, single-file browser app (`../index.html`). This workspace manages
changes to it. It is **not** a project-initiation, release, deployment or maintenance
system: every new feature request and bug report is one Work Item that moves through
only the stages it needs.

## The four forms in use

| Form | Home | Job |
|---|---|---|
| Pipeline | `pipeline/` | the four stage contracts, routing and exit conditions |
| System map | `system-map/` | what the real Orca system is and what a change hits |
| Record library | `work-items/` | one accumulating record per `ORCA-###` Work Item, with its Tasks |
| Knowledge bundle | `knowledge/` | reusable standards and guidelines, never copied per item |

Umbrella and Context map are intentionally not built in this phase.

## How the layers map

| Layer | Here |
|---|---|
| Catalog (route only) | `AGENTS.md`, this file, every folder `CONTEXT.md`, `system-map/SYSTEM.md`, generated `_index*` |
| Contract (one job each) | `pipeline/*/CONTEXT.md`, `agents/*.md`, record `CONTEXT.md` files |
| Factory (stable across runs) | `_meta/`, `_templates/`, `_tools/`, `knowledge/`, pipeline rules, system-map cards |
| Product (one run) | one `work-items/ORCA-###/` folder and its artifacts; generated `_index/` views |

## Status lives on disk

- A Work Item's status is the `status:` line in its `work-items/ORCA-###/CONTEXT.md`.
- A Task's status is the `status:` line in its `work-items/ORCA-###/tasks/TASK-###.md`.
- Generated indexes (`_index/`, `_index.md`) are rebuilt by `node _tools/work_index.mjs`
  and `node _tools/index.mjs <folder>`; never edit them by hand.
- A stage deliverable exists when its file exists in the Work Item folder; a human gate
  exists only after its approval entry in `approval-log.md`.

## Two different workflows in this repository

The repository root has its own pre-existing `AGENTS.md` / `.opencode/` / `docs/tasks/`
workflow. This `icm/` workspace is separate and self-contained; nothing in it changes
those files. Agents working on a Work Item here follow `icm/AGENTS.md` and
`icm/agents/CONTEXT.md`. Integration is an open decision in `DESIGN.md`.

## Commands (run from `icm/`)

- `node _tools/work_index.mjs` - validate state and rebuild `_index/`
- `node _tools/work_index.mjs --check` - validate only; exit 1 on a broken invariant
- `node _tools/index.mjs work-items` - rebuild `work-items/_index.md`
- `node _tools/links.mjs` - check every local link and contract input path
- `node _tools/claim_task.mjs --help` - atomic Task claim, heartbeat, release

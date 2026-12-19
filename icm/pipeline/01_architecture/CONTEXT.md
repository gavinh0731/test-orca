# 01_architecture - understand impact and design

One job: turn a routed requirement into an approved technical understanding - what the
existing Orca system does today, what the change touches, and the smallest design that
satisfies it. This stage never edits product code.

## Inputs

- Working (this run): `../../work-items/{ORCA-ID}/CONTEXT.md`
- Working (this run): `../../work-items/{ORCA-ID}/requirement.md`
- Working (this run): `../../work-items/{ORCA-ID}/stage-log.md`
- Reference (every run): `../../system-map/SYSTEM.md`
- Reference (every run): `../../system-map/CHANGE-IMPACT.md`
- Reference (every run): `../../system-map/COMPONENTS/` cards named by the impact lookup
- Reference (every run): `../../system-map/INTERFACES.md`
- Reference (every run): `../../system-map/DEPENDENCIES.md`
- Reference (every run): `references/architecture-checklist.md`
- Reference (every run): `../../knowledge/architecture-rules.md`
- Reference (every run): `../../knowledge/coding-standards.md`

Do NOT load: unrelated Work Items, the whole system map, `knowledge/` files not named
above, other stages' references, prior conversation transcripts.

If `architecture_mode` is `SKIPPED`, stop: this stage is not in the route; hand off to
PLANNING and verify the skip record exists. If an input is missing or the route is
unclear, stop and report it.

## Process

1. Confirm `status: READY`, `current_stage: ARCHITECTURE`, and the approved route.
   Set status `IN_PROGRESS`, append `START` to `stage-log.md`.
2. Read the requirement and its acceptance criteria. Record ambiguities before design.
3. Use `CHANGE-IMPACT.md` to find affected components; open only those cards, related
   interfaces/dependencies, and process cards. Cite real `index.html:NN` lines.
4. Mark unknown facts `NEEDS_ANALYSIS` or `UNKNOWN`; never invent system structure. If
   the code and a map card disagree, the code wins; note the map correction needed.
5. Write `architecture.md` from `_templates/records/architecture.md`. `FULL`: all sections. `LITE`: sections
   1-3, a short solution note, technical review and test strategy; name what was
   shortened in the file.
6. Update the Work Item: `updated`, status `REVIEW`, `assignee: coordinator`; append
   `DELIVERABLE` to `stage-log.md`.
7. Run `node _tools/work_index.mjs` and `node _tools/links.mjs`. Then stop at the gate.

## Outputs

- `../../work-items/{ORCA-ID}/architecture.md` (versioned draft v1)
- Work Item frontmatter/status, `stage-log.md` entries
- List of System Map files that implementation must update

## Check

A person (the owner) approves the named `architecture.md` version at gate
`G1-ARCHITECTURE`; the exact wording is written in `approval-log.md` by the receiving
agent. The agent also checks the architecture checklist and that every affected
component has a citation. No approval row = no planning. LITE still gets G1.

If the owner requests revision, record `REVISION_REQUESTED`/`REJECTED` with exact
wording and set status `IN_PROGRESS`; revise before asking again.

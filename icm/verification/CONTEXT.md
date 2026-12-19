# verification - walk-test evidence

One job: keep dated evidence that the workspace rules and tools actually hold when an
agent follows them cold. This folder is evidence, not a second specification; if a
walk test exposes a rule gap, fix the owning rule/tool and note it here.

- [`walk-test-results.md`](walk-test-results.md) - Phase D evidence: five scenarios,
  negative guard checks, System Map citation audit, residual risks, and workspace
  fixes made in response.

Tests run against a disposable copy of `icm/`; real Work Items stay under
`../work-items/`. Rebuild generated indexes and run `node _tools/links.mjs` after
editing these files.

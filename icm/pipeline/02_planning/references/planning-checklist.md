# Planning checklist

Used by Planner before requesting `G2-PLAN`.

- [ ] Every Work Item `AC-n` maps to at least one Task criterion or validation check.
- [ ] Each Task is small, independently reviewable, and bounded to approved scope.
- [ ] `depends_on` references exist, are acyclic, and reflect real data/code order.
- [ ] `related_components` slugs exist in `system-map/COMPONENTS/`.
- [ ] Every Task has testable Task-level acceptance criteria, role `engineer`, and a
      priority.
- [ ] Validation activities are planned (manual checklist IDs or concrete checks); no
      Task asks an Engineer to fake a test result.
- [ ] Files/components expected to change are named from the System Map; no new
      component or interface appears without approved architecture.
- [ ] All Tasks start as `TODO`; none are `READY` before the plan is approved.
- [ ] No product code was changed in this stage.

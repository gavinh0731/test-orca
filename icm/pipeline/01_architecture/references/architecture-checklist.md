# Architecture checklist

Used by Architect at stage 01 and by the owner at `G1-ARCHITECTURE`. Short and concrete.

- [ ] Requirement and every `AC-n` are addressed or explicitly marked unresolved.
- [ ] Existing behavior cites real `index.html:NN` lines; no invented components.
- [ ] `system-map/CHANGE-IMPACT.md` was consulted; every affected component card,
      interface and dependency is named.
- [ ] Data/storage compatibility is addressed when `localStorage` or task shape changes.
- [ ] Unknowns are labelled `UNKNOWN` or `NEEDS_ANALYSIS`, not guessed.
- [ ] Chosen design is the smallest that satisfies the criteria; alternatives are
      recorded when a meaningful trade-off exists (may be omitted in LITE with a note).
- [ ] Test strategy names concrete checks from the validation checklist.
- [ ] System Map files needing update after implementation are listed.
- [ ] Architecture fits the approved single-file static app constraints unless the
      design explicitly justifies a different structure.
- [ ] No product code was changed in this stage.

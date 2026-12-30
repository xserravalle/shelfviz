---
name: shelfviz-adr
description: >-
  Use this skill when creating or updating an Architecture Decision Record (ADR)
  in ShelfViz (`docs/adr/`). Ensures consistent numbering, explicit tradeoff
  analysis, rejected alternatives, and interview-ready rationale.
---

# ShelfViz ADR Authoring Skill

When recording a significant architectural, security, data-model, or library decision in `shelfviz`:

## Steps

1. **List existing ADRs** in `docs/adr/` to determine the next sequential number (`ADR-XXX`).
2. **Create `docs/adr/ADR-XXX-<short-kebab-title>.md`** using this exact template:
   ```markdown
   # ADR-XXX: <Concise Decision Title>

   - **Status:** Accepted | Proposed | Superseded by ADR-YYY
   - **Date:** YYYY-MM-DD
   - **Deciders:** Peyton Holland

   ## Context
   What operational, technical, cost ($0 target), or security problem forces this decision?

   ## Decision
   What exact approach are we committing to?

   ## Alternatives Considered & Rejected
   - **Option B:** Why rejected (concrete tradeoff, cost, platform, or risk reason).
   - **Option C:** Why rejected.

   ## Consequences
   - **Positive:** What becomes simpler, safer, or faster.
   - **Negative / Tradeoffs Owned:** What limitation we knowingly accept.

   ## Interview Summary (30-Second Pitch)
   One crisp paragraph explaining the decision and tradeoff out loud.
   ```
3. **Update the ADR index table** in `README.md`.
4. **Verify:** Check all internal relative markdown links resolve cleanly and no secrets or employer-specific details appear.

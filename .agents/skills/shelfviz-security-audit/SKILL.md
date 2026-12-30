---
name: shelfviz-security-audit
description: >-
  Use this skill before completing a milestone or pull request in ShelfViz to
  verify OWASP API protections, field-level RBAC redaction, opaque QR payloads,
  ephemeral media hygiene, and secret safety.
---

# ShelfViz Pre-Merge Security Audit Skill

Run this targeted security review before declaring any feature milestone complete:

## Checklist

1. **Secrets & config hygiene:**
   - Confirm no `.env`, API keys, tokens, or real employer data are tracked in Git (`git status` + search staged diff).
   - Confirm `.env.example` contains only placeholder names and dummy values.
2. **Input validation & SQL safety:**
   - Confirm every API route validates request params, query, and JSON body with a `packages/shared` Zod schema.
   - Confirm all DB queries use parameterized Drizzle builders (zero raw string concatenation).
3. **Authentication & authorization:**
   - Confirm cookies are `HttpOnly`, `Secure`, `SameSite=Lax` (no tokens in `localStorage`).
   - Confirm every mutation verifies CSRF origin and actor role permissions (`Admin`, `Manager`, `Associate`, `Auditor`).
   - Confirm `Associate` API responses strip `unit_cost_cents`, margins, and total valuations **server-side**.
4. **Physical AR & ephemeral media:**
   - Confirm generated QR payloads encode **only** the opaque random token (`rk_...`).
   - Confirm uploaded AI/cycle-count photos validate magic bytes + file size, strip EXIF metadata, store under `tmp/` in private R2, and trigger hard-delete + `media.deleted` audit log post-review.
5. **Verify:** Run `pnpm typecheck && pnpm lint && pnpm test && pnpm build` and report any skipped checks or residual risks honestly.

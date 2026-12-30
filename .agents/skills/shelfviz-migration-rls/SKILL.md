---
name: shelfviz-migration-rls
description: >-
  Use this skill when creating or modifying PostgreSQL tables, Drizzle schemas,
  or SQL migrations in ShelfViz. Enforces tenant isolation, RLS policies,
  integer-cents money math, and append-only ledger invariants.
---

# ShelfViz Database Migration & RLS Skill

Follow these checks every time a table or column is added or changed:

## Checklist

1. **Tenant keys:** Include `organization_id UUID NOT NULL` (and `site_id UUID NOT NULL` for site-scoped tables) with composite indexes starting on `organization_id`.
2. **PostgreSQL Row-Level Security (RLS):**
   - Enable RLS on every tenant table: `ALTER TABLE <table> ENABLE ROW LEVEL SECURITY;`
   - Force RLS for safety: `ALTER TABLE <table> FORCE ROW LEVEL SECURITY;`
   - Add explicit `SELECT` / `INSERT` / `UPDATE` / `DELETE` policies tied to `current_setting('app.current_org_id', true)::uuid`.
3. **Money & quantity precision:**
   - Currency uses `INTEGER` cents (or `NUMERIC(14,4)` where fractional unit costs occur)—never `REAL` / `DOUBLE PRECISION`.
   - Quantities that allow partial units (rolls, spools, reels) use `NUMERIC(14,4)`.
4. **Ledger immutability:**
   - Never add `UPDATE` or `DELETE` grants/routes against `stock_movements` or `audit_logs`.
   - Corrections always insert an offsetting `stock_movements` row.
5. **Delete guards:**
   - Use `ON DELETE RESTRICT` on foreign keys referencing fixtures, bins, or items that appear in `stock_movements` or `bin_stock_balances`. Use `archived_at TIMESTAMPTZ` for soft-archiving.
6. **Verify:** Run `pnpm typecheck && pnpm test` and confirm tenant-isolation tests prove Org A cannot read or mutate Org B rows.

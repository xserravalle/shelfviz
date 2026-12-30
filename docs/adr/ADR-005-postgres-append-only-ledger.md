# ADR-005: PostgreSQL with Append-Only Double-Entry Inventory Ledger

- **Status:** Accepted
- **Date:** 2026-12-30
- **Deciders:** Peyton Holland

## Context
Mutable `quantity` columns break under concurrent updates, erase audit history, and make historical variance/shrink reporting unreliable.

## Decision
Use **PostgreSQL** with an immutable append-only `stock_movements` ledger (`receipt`, `transfer`, `pack_break`, `issue`, `cycle_count_adjustment`). Update `bin_stock_balances` atomically inside the same ACID transaction with `SELECT ... FOR UPDATE`. Store currency strictly in integer cents (or `NUMERIC(14,4)` for fractional unit costs). Enforce `ON DELETE RESTRICT` + soft-archive (`archived_at`) so stock-bearing locations or SKUs cannot be orphaned.

## Alternatives Considered & Rejected
- **Mutable `qty` column + separate `audit_log`:** Two sources of truth that can drift out of sync under errors or concurrency.
- **NoSQL document store:** Poor fit for multi-table relational hierarchies, transactional balance math, and SQL analytics.

## Consequences
- **Positive:** Full financial/audit traceability, concurrency safety, point-in-time historical reporting for BA dashboards, zero floating-point rounding bugs.
- **Negative / Tradeoffs Owned:** Requires explicit transactions and offsetting entries instead of quick ad-hoc edits.

## Interview Summary (30-Second Pitch)
"Inventory is accounting for physical goods, so I picked PostgreSQL with an append-only `stock_movements` ledger and transactional row locking rather than mutating a quantity column. Every change is auditable, money stays in exact integer cents, and historical variance trends come straight from reliable data."

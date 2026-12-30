# ShelfViz — Data Model & Accounting Invariants

## 1. Entity Relationship Overview

```mermaid
erDiagram
    ORGANIZATIONS ||--o{ SITES : owns
    ORGANIZATIONS ||--o{ USERS : has
    SITES ||--o{ SITE_LAYOUTS : versions
    SITES ||--o{ STORAGE_FIXTURES : contains
    STORAGE_FIXTURES ||--o{ SHELVES : tiers
    SHELVES ||--o{ BINS : subdivides
    ORGANIZATIONS ||--o{ ITEMS : catalogs
    ITEMS ||--o{ ITEM_UOMS : converts
    ITEMS ||--o{ SERIAL_UNITS : tracks
    BINS ||--o{ STOCK_MOVEMENTS : records
    ITEMS ||--o{ STOCK_MOVEMENTS : tracks
    BINS ||--o{ BIN_STOCK_BALANCES : summarizes
    ITEMS ||--o{ BIN_STOCK_BALANCES : summarizes
    SITES ||--o{ CYCLE_COUNTS : schedules
    CYCLE_COUNTS ||--o{ CYCLE_COUNT_LINES : captures
    ORGANIZATIONS ||--o{ AUDIT_LOGS : logs
    ORGANIZATIONS ||--o{ MEDIA_ASSETS : governs
```

## 2. Hard Invariants
1. **Append-Only Ledger:** Every stock change inserts into `stock_movements` (`receipt`, `transfer`, `pack_break`, `issue`, `cycle_count_adjustment`). `bin_stock_balances` is updated atomically inside the same DB transaction using `SELECT ... FOR UPDATE`.
2. **Exact Currency Math:** Store `unit_cost_cents` and `reference_price_cents` as `INTEGER` cents (or `NUMERIC(14,4)` when fractional unit costs apply). Never use IEEE-754 floats for currency.
3. **Flexible Quantities:** Use `NUMERIC(14,4)` for stock quantities so bulk consumables (rolls, spools, reels) support decimals cleanly while discrete items validate whole integers.
4. **Top-Down Shelf Numbering:** `shelves.level_index = 1` is always **`S1` (top level)**, incrementing downward to `SN` (bottom level). Custom human labels live in `shelves.custom_label` without breaking canonical codes.
5. **7 Canonical Fixture Types:** Enum `fixture_type`: `stand_alone_rack`, `stacked_rack`, `container`, `bay`, `pegboard`, `cabinet`, `custom_fixture` (plus `allow_multi_level BOOLEAN`). Architectural boundaries (`wall`, `interior_wall`, `corner`, `column`, `door`, `bay_zone`) live inside `site_layouts.layout_json` as structures excluded from bins, utilization, and QR stickers.
6. **Opaque AR Tokens:** `storage_fixtures.qr_token` stores a unique random opaque ID (`rk_<random>`)—zero SKU or pricing info.
7. **Delete Safety:** `ON DELETE RESTRICT` on foreign keys referenced by `stock_movements` or `bin_stock_balances`; soft-archive via `archived_at TIMESTAMPTZ`.
8. **PostgreSQL RLS:** Every tenant table sets `ENABLE ROW LEVEL SECURITY` and `FORCE ROW LEVEL SECURITY` keyed on `current_setting('app.current_org_id', true)::uuid`.

## 3. Core Seed Preset (Generic Warehouse)
Strictly fictional, industry-generic **Northgate Distribution Warehouse (`Site #104`)** with 5 fixtures (`Cabinet`, 2 `Stacked Rack`s, `Pegboard`, `Bay`) and 8 generic warehouse SKUs (*Barcode Scanner Pro, Thermal Label Printer, Corrugated Shipping Box, Safety Gear Starter Kit, Packing Tape Roll 2in, Stretch Wrap Film, Tie-Down Strap 6ft, Thermal Labels 4×6*).

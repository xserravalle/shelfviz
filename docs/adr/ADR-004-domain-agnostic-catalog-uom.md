# ADR-004: Domain-Agnostic Fixture & UOM Catalog Model

- **Status:** Accepted
- **Date:** 2026-12-30
- **Deciders:** Peyton Holland

## Context
Operations vary widely: discrete parts, multi-pack boxes, cases, pallets, bales, barrels, spools, and high-value serialized equipment. Hardcoding one vertical narrows usability and weakens data-modeling credibility.

## Decision
Implement a domain-agnostic core with:
- **7 fixture types:** `Stand-Alone Rack`, `Stacked Rack`, `Container`, `Bay`, `Pegboard`, `Cabinet`, and `Custom Fixture` (optional `multiLevel` toggle).
- **Extensible UOMs** (`piece`, `each`, `pack`, `bundle`, `box`, `case`, `carton`, `pallet`, `bale`, `barrel`, `drum`, `reel`, `spool`, `roll`, `bag`, `bottle`, `tray`, plus user-defined custom units) with exact pack conversion ratios.
- **Optional serialization** (`is_serialized`) and **fractional quantities** (`NUMERIC(14,4)`).
- Generic **Northgate Distribution Warehouse (`Site #104`)** synthetic seed preset.

## Alternatives Considered & Rejected
- **Single-industry retail schema:** Limits appeal and risks overlapping prior-employer domain terminology.
- **Flat SKU table with string-only labels:** Cannot do pack-conversion math or track unique serial numbers.

## Consequences
- **Positive:** Broad applicability across warehouses, backrooms, and supply rooms with clean relational extensibility.
- **Negative / Tradeoffs Owned:** Slightly richer validation rules (integer vs. decimal quantity checks per UOM).

## Interview Summary (30-Second Pitch)
"Instead of hardcoding one niche, I modeled 7 industry-agnostic storage fixtures and extensible units of measure with pack-conversion math, optional serialization, and decimal support for bulk consumables. Then I seeded it with clean, generic warehouse data so any hiring manager can immediately grasp it."

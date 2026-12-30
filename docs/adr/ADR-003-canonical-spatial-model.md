# ADR-003: Canonical Spatial Model & 360° Skybox Calibration

- **Status:** Accepted
- **Date:** 2026-12-30
- **Deciders:** Peyton Holland

## Context
Users want both entry-level 2D floorplan construction (without mandatory measurements) and rich Isometric 3D, printable elevation schematics, and 360° empty-warehouse previews. Maintaining separate geometry models creates inconsistency.

## Decision
Use one canonical room blueprint (`room_w_ft`, `room_d_ft`, `snap_ft`, fixtures, and architectural boundaries) to deterministically render Construct Layout, 2D Blueprint, Isometric 3D, Schematics & Opaque QR Labels, and the 360° Warehouse Planner. Standardize shelf numbering top-down (`S1 = top` → `SN = bottom`). Render 360° panoramas as an interactive equirectangular skybox with explicit 1-tap scale calibration (eye height + floor rotation).

## Alternatives Considered & Rejected
- **3D-first editor:** Flashier, but frustrating UX for exact aisle dimensions, snapping, and clean printable schematics.
- **Claiming automatic LiDAR-like measurement from a single JPEG:** Physically unreliable; single 360° photos carry no absolute depth.

## Consequences
- **Positive:** Zero drift across all 5 views; fast 2D sketching; honest scale assumptions across desktop, iOS, and Android at \$0 cost.
- **Negative / Tradeoffs Owned:** Users calibrate eye height and grid rotation manually inside a 360° photo.

## Interview Summary (30-Second Pitch)
"One canonical 2D spatial schema deterministically drives every visual output—blueprint editor, isometric 3D, printable `S1`-top schematics, and the 360° planner. Because a single 360° JPEG has no depth sensor, we render it as a calibrated skybox where the user sets eye height and rotation once—honest engineering that works on any device at zero cost."

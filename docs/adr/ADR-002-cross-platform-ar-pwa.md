# ADR-002: Cross-Platform PWA + Fiducial Marker AR + `.glb`/`.usdz` Export

- **Status:** Accepted
- **Date:** 2026-12-30
- **Deciders:** Peyton Holland

## Context
ShelfViz must deliver parity on both Android and iPhone with **\$0 budget**, developed from Windows (no local macOS/Xcode), and easy for hiring managers to open without installing an app. iOS Safari does not expose native WebXR AR hit-testing.

## Decision
Build a single React PWA using `getUserMedia` + **QR/ArUco fiducial marker tracking** for identical rack waypoint AR on iOS Safari and Android Chrome, paired with `.glb` (Android WebXR) and `.usdz` (iOS AR Quick Look) export for empty-room scale previews.

## Alternatives Considered & Rejected
- **React Native / Expo companion app:** Requires maintaining two UIs, custom native ARKit builds (incompatible with free Expo Go), and \$99/year Apple Developer fees for TestFlight distribution.
- **Pure WebXR only:** Breaks iOS parity because Safari lacks full WebXR AR hit-testing.
- **Commercial WebAR SDK (e.g., 8th Wall / Zappar):** Adds vendor lock-in, paid cost risk, and obscures the underlying tracking design.

## Consequences
- **Positive:** \$0 overhead, zero app install, identical iOS/Android waypoint UX, and printed markers eliminate indoor aisle SLAM drift.
- **Negative / Tradeoffs Owned:** iOS Quick Look is static rather than supporting custom interactive React overlays inside Apple's viewer.

## Interview Summary (30-Second Pitch)
"Because iOS Safari lacks native WebXR AR and native ARKit distribution costs \$99/year plus a separate mobile codebase, we chose a single React PWA using printed fiducial markers (QR/ArUco). It works identically on iOS and Android with zero app install, avoids indoor SLAM drift down long aisles, and pairs with `.glb`/`.usdz` exports for walk-around previews."

# Changelog

## V2.0.1 — 2026-11-24

### Added
- Unified machine spatial metadata: walking clearance, ray picking bounds, and camera avoidance bounds are derived from a shared machine-local coordinate contract.
- Camera obstacle candidates now include nearby machines; fallback camera search samples a wider set of oblique positions.
- Treadmill target speed control with a 4–14 km/h clamp and gradual speed convergence.
- Treadmill belt travel and virtual step accumulation tied to the running speed state; existing safety-clip and dismount flow retained.
- Bench press virtual training parameters: load, target sets, target reps, and rest duration.
- Bench rack/release/rest/grip/unrack phases and weight-dependent plate rendering.
- Actual completed repetition accounting for the current simulated phase cycle and cancellation path.
- Expanded Node regression assertions for spatial samples, treadmill lifecycle, bench sets/rest/load, and cancellation.

### Preserved
- V1 city districts, venues, map/navigation, NPCs, transit, group classes, stretching, reading/seats, and existing equipment entry/exit flows.
- Existing single-file HTML architecture and debug interface compatibility.

### Known limitations
- Spatial boxes are broad-phase bounds, not exact per-part collision meshes.
- Browser visual acceptance is blocked in the current environment; see `tests/browser-test-log-v2.0.1.txt`.
- No claim of physically accurate biomechanics, real resistance simulation, or sensor-derived workout data.
- Remaining 48 machines have not received this level of training-state adaptation.

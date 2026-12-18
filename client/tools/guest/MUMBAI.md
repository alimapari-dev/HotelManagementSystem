# Grand Hyatt Mumbai arrival

Run `npm run dev:arrival` from the repository root with local MongoDB running. [HANDOFF.md](../../../HANDOFF.md) includes the three demo logins and verification notes. [Research](../../../MUMBAI-RESEARCH.md) separates documented features from the proposed geometry. [Arrival art](ARRIVAL-ART.md) records the environment assets.

The live guest route is `/guest`. Its geometry, camera and interaction logic live in [guest/arrival](../../src/components/guest/arrival). Previous Mumbai and Riviera preview assets are retired.

## Rendering and asset updates

The camera follows scroll input at the browser's display cadence. Each refresh integrates motion in steps of at most 2 ms, drawing one final pose. Scrolling, keyboard navigation and touch share this follower. The renderer adapts the moving resolution to sustained frame pressure. It can reuse a nearby floor reflection for up to 48 ms during motion. When the camera settles it refreshes reflections and restores the still resolution, subject to the device's pixel and texture limits.

Keep the original Blender exports. Run `node client/tools/guest/pack.mjs` after replacing the courtyard lantern, oasis or salon assets. It writes compressed GLBs under `client/public/assets/arrival/packed` and verifies each encoded buffer by decoding it. The same script makes `lounge.glb` for distant lobby chairs. The full salon model loads for the suite. Regenerate the small-screen texture variants with `node client/tools/guest/compact.mjs`.

The lobby chandelier in `chandelier.js` builds on the four descending tiers in `arrival-details.py`. The original canopy GLB is retained as a source asset. The live fixture uses one indexed draw on camera layer 1. The floor mirror sees a reduced index buffer on layer 2. The portico, lobby and corridor batches in `interiorView.js` use static world transforms. Keep moving objects such as the sliding doors outside those batches.

## Verification

Add `--interior` to either performance command to measure a continuous gesture from the entry doors through the lobby and corridor to the room sign. Use `--suite` separately for the journey from the unlocked door through the suite to the overhead view. The timings exclude credential entry.

Add `--descent` to either performance command to measure the opening from the first cloud frame through the approach. It reports the reveal, trees and glass separately and checks for camera reversals.

Run `node client/tests/arrival.startup.js` to check scrolling while a mesh is still loading and the reduced-motion shortcut. Run `node client/tests/arrival.perf.js` and `node client/tests/arrival.perf.js --phone` separately on an idle machine. They count distinct camera updates from the aerial view through the corridor. The phone preset uses the host GPU. The tests up to 540 Hz exercise camera interpolation and timing logic only.

Run `npm --prefix client run test:arrival` against the running local preview using Chrome. It sends wheel and touch events to the centre of the scene, checks that login extends the route without moving through the door, and tests scrolling back from the room. Directly writing scroll positions bypasses the browser hit testing this regression test is designed to cover.

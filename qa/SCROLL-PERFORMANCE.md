# Guest walkthrough performance

## Final production check

The latest build passed all three guest walkthroughs. Repeat trips had a 17 ms p95 camera-update gap on desktop and in phone emulation. First entry still has a noticeable wait. The paired measurements below show a reduction in rendering work and initial downloads, with mixed loading and pacing results.

| Latest scene, one run | Desktop | Emulated phone |
| --- | ---: | ---: |
| First camera update | 5.63 s | 8.16 s |
| First camera update, throttled | 19.90 s | 15.88 s |
| Lab LCP, normal / throttled | 0.88 / 1.72 s | 1.03 / 1.74 s |
| Layout shifts excluding recent input, normal / throttled | 0.0046 / 0.0046 | 0 / 0.0014 |
| Startup resource bytes | 8,045,822 | 4,840,472 |
| Longest startup task | 834 ms | 1,354 ms |
| First approach gap, p50 / p95 | 17 / 33 ms | 17 / 33 ms |
| First room entry gap, p50 / p95 | 17 / 18 ms | 17 / 36 ms |
| Scroll request to first camera change at the door | 732 ms | 166 ms |
| Late gaps over the full run | 19 | 32 |
| Late gaps on two repeat round trips | 3 | 2 |
| Largest recorded sign-in event | 24 ms | 120 ms |
| Post-GC JS heap across room visits, KiB | 16,354 / 17,036 / 17,213 | 16,385 / 17,088 / 17,279 |

The room stays closed until its assets are ready. The profiler now measures the wait before the first changed pose separately from gaps during movement. DOM nodes and event listeners stayed at 484 / 244 on desktop and 491 / 244 in phone emulation across visits. The heap rose by about 0.85 MiB. Three visits cannot establish long-term memory stability. Each sign-in triggered three guest GET requests.

## Paired comparisons

The workspace already contained performance edits. Separate scene edits arrived during profiling. To isolate the changes, two local builds used the same trees and road artwork, with the reference painting the road on the main thread. These comparisons predate additional vehicles, roof and tree detail, increased desktop still resolution and the final furniture prefetch. The latest figures above include those changes and should be read separately.

| Paired build measurement | Before | After |
| --- | ---: | ---: |
| Initial guest resources, desktop, bytes | 7,981,747 | 7,863,889 |
| Initial guest resources, emulated phone, bytes | 4,776,397 | 4,658,539 |
| Initial guest JS and CSS, encoded bytes | 460,123 | 439,203 |
| Initial sign-in JS and CSS, encoded bytes | 128,396 | 106,044 |
| All emitted JS and CSS, bytes | 4,395,793 | 4,399,646 |
| All emitted JS and CSS, gzip bytes | 1,349,927 | 1,353,394 |
| Client source JS, JSX and CSS, lines | 32,248 | 32,210 |
| Client source bytes with LF endings | 1,240,448 | 1,242,972 |
| Entrance draw calls at 38.5% progress | 148 | 143 |
| Entrance triangles at 38.5% progress | 162,914 | 118,694 |
| Triangles at 33.4% progress | 186,514 | 147,734 |
| Triangles at the door / final room | 4,254 / 45,510 | 4,254 / 45,510 |

Resource timing excludes HTML. Splitting the HTTP client out of startup reduced initial downloads. Total output grew slightly with the worker and fallback. The entrance redraw submitted 27.1% fewer triangles at the same 2,049-pixel buffer width. Across 15 desktop walkthrough captures, differences were confined to animated controls and progress indicators. The door, final room and two aerial samples matched exactly. The separate sign-in screenshots showed small differences during animation. These samples cannot establish identical pixels throughout every transition.

| Before → after | Desktop, first pair | Phone, first pair | Desktop, repeat | Phone, repeat |
| --- | ---: | ---: | ---: | ---: |
| First camera update, s | 6.12 → 8.76 | 8.87 → 7.88 | 7.92 → 10.78 | 11.76 → 7.93 |
| Lab LCP, s | 0.84 → 1.20 | 1.19 → 1.06 | 1.11 → 1.71 | 4.29 → 1.13 |
| First camera update, throttled, s | 34.12 → 39.91 | 18.90 → 31.83 | 23.35 → 25.85 | 21.30 → 18.03 |
| Startup tasks of at least 50 ms | 21 → 23 | 23 → 21 | 19 → 27 | 16 → 25 |
| Longest startup task, ms | 505 → 2,474 | 2,553 → 839 | 1,756 → 1,269 | 2,549 → 1,547 |
| Approach p50 / p95 gap, ms | 17 / 17 → 17 / 17 | 17 / 17 → 17 / 17 | 17 / 17 → 17 / 33 | 17 / 33 → 17 / 33 |
| Late gaps, full run | 48 → 63 | 13 → 18 | 27 → 166 | 15 → 53 |
| Worst gap, ms | 83 → 83 | 67 → 83 | 83 → 2,282 | 83 → 267 |
| Final JS heap, KiB | 16,621 → 16,627 | 16,636 → 16,637 | 16,604 → 16,682 | 16,635 → 16,721 |

The first pair ran alongside other work. The repeat ran sequentially in reverse build order. Machine load varied substantially. Desktop startup and late-gap counts regressed in both pairs. Unthrottled phone startup improved. The 2.28 s first-entry stall prompted the final change to fetch shared furniture while the authenticated stay details load. The data does not establish an overall speedup.

## Changes and cleanup

- A worker paints road and paving textures from the same seeded routines and decoded tree image. A regular canvas provides the fallback. Main and mirror shader setup runs in cancellable batches.
- The renderer shares a camera frustum across groups and skips hidden instances. Detailed rows restore their full membership for shadow updates. The sky and progress styles update only the relevant elements. The optimization preserves camera positions, motion timing, shadows, reflections and quality settings.
- Sign-in defers the HTTP client until focus or submission. The guest page overlaps image downloads with scene loading and skips an unused frangipani card.
- A spatial grid replaces repeated full scans for label collisions. In a synthetic Node benchmark of 120 passes, median placement time over 11 runs was 0.76 → 1.14 ms for 50 labels, 11.03 → 2.37 ms for 250 and 39.89 → 8.82 ms for 1,000.

Nine tracked public files totaling 2,269,594 bytes were removed. These unused assets were already absent from page requests, so the reduction applies to packaged files.

- Retired arrival artwork and finishes under `client/public/assets/arrival` included `aerial.webp`, `sky.webp`, `art.webp` and `silk.webp`.
- The procedural chandelier superseded `assets/arrival/packed/canopy.glb`. The packer no longer emits it. The original source model remains.
- The former sign-in design used `assets/sign-in/court.webp`, `lounge.webp` and `suite.webp`.
- The active brand mark and favicon superseded `innsight-lotus-hotel.svg`.

Obsolete guest styles were removed. No dependencies were removed. The font package is used in CSS and Konva is a React Konva peer. Source artwork and uncertain assets including frangipani, evening and window textures were retained.

## Method and verification

Production Vite preview, disposable local hotel, Windows, headless Chrome, Intel UHD graphics. Desktop was 1366 × 768 at DPR 1. Phone was 390 × 844 at DPR 2 with touch emulation on the same GPU. Slow startup used 4× CPU throttling, 80 ms latency, 1 MB/s down and 0.3 MB/s up. Each case launched fresh Chrome. Slow cases ended after startup.

The full profile travels to the door, unlocks room 203, enters and makes two additional round trips. A late gap exceeds 1.5 times the measured idle callback interval of about 16.7 ms. This measures changing camera poses. Actual GPU presentations and dropped display frames were not measured.

- `node --test client/tests/*.test.js` passed 69 tests. `npm --prefix server test` passed 21.
- `node qa/browser.mjs arrival startup room workflows --production` passed in two groups. Coverage included rooms 201–203, wheel and touch, reversal, resizing, reduced motion, delayed assets, blocked worker, WebGL context loss, sign-out, room orbit, guest corrections, tickets, dining, map and editor. The separate room viewer recorded 300 changing frames at 59.9 updates/s.
- `node qa/presentation.mjs` passed role, layout, check-in, dispatch, dispute, editing and checkout checks.
- `node qa/browser.mjs profile` produced the latest figures. Vite still warns about the React Three Fiber and PDF chunks. The project has no dedicated lint or type-check script.

Lighthouse, field INP, physical phones, other browser engines and high-refresh hardware remain unverified. Tests through 540 Hz cover motion math only. Displaying 500 unique frames per second requires a 2 ms frame budget and compatible hardware and browser support.

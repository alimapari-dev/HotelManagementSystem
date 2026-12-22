# Hotel performance verification

The comparison starts from the working tree as received, including local scene and artwork edits. Builds ran in separate directories. The tracked `client/dist` and live deployments were left alone.

## What changed

- The login and guest entry routes load shared theme rules first. Operations styles load with the portal. Socket.IO and the 2D plan are deferred until needed. The poster and the WebGL texture reuse the same image request.
- The original sunrise lighting is filtered once during asset preparation. The bake verifies every decoded half-float against Three.js output. Rebuild it with `node client/tools/guest/bake-environment.mjs` after changing Three.js or the compact HDR. The bake needs local Chrome and WebGL.
- The renderer queues the main and reflected shaders, stages texture uploads and reuses camera and label buffers. Garden instances outside the view are culled together with their colors. The adaptive resolution budgets, camera path, easing, reflections and shadow stages remain in place.
- A pending scroll waits at the closed door if the room is late. The suite can submit its first draw there before the camera moves. Maps and cleaning indicators stop requesting unnecessary offscreen frames. Stale map requests are cancelled.
- The first guest snapshot normally follows socket subscription. A 150 ms REST fallback and reconnect refresh protect slower or unavailable sockets. Delayed subscriptions can still require a second snapshot.
- The client container enables gzip and distinguishes immutable Vite filenames from stable artwork and HTML. These headers need verification on a running container.

## Method

Local Windows, Chrome 159 headless, Intel UHD integrated graphics, approximately 60 Hz callbacks, production Vite preview, isolated local API and MongoDB. Each case uses a fresh Chrome process. Desktop was 1366 × 768 at DPR 1. Phone was 390 × 844 at DPR 2 with mobile and touch emulation on the same GPU. Throttling applied to startup only with 4× CPU slowdown, 80 ms latency, 1 MB/s download and 0.3 MB/s upload. Values are individual lab observations and vary between runs.

`node qa/browser.mjs profile` runs the production camera and startup samples using a temporary build and demo hotel. It requires local MongoDB, Chrome and installed client and server packages. The script reports the first canvas progress update separately from largest contentful paint (LCP). Neither timestamp measures a completed GPU presentation. The slow scenarios end before scrolling.

## Results

| Arrival measurement | Desktop original → updated | Emulated phone original → updated |
| --- | ---: | ---: |
| First 3D camera update | 8.76 → 5.88 s | 7.29 → 4.89 s |
| First 3D camera update, throttled | 21.22 → 16.14 s | 17.52 → 12.07 s |
| Lab LCP | 0.77 → 1.04 s | 0.84 → 0.94 s |
| Lab LCP, throttled | 2.06 → 1.82 s | 1.96 → 1.40 s |
| Longest startup task | 4,143 → 1,664 ms | 2,717 → 975 ms |
| Startup tasks of at least 50 ms | 7 → 16 | 8 → 10 |
| Sum of startup task time above 50 ms per task | 6,543 → 3,171 ms | 4,830 → 2,975 ms |
| Initial approach p50 / p95 gap | 17 / 33 → 17 / 17 ms | 17 / 17 → 17 / 17 ms |
| Worst gap, first suite entry | 333 → 300 ms | 183 → 333 ms |
| Gaps over 25 ms, entire sample | 41 → 6 | 2 → 2 |
| Gaps over 25 ms, two repeat round trips | 30 → 0 | 0 → 0 |
| Largest captured login interaction event | 56 → 40 ms | 40 → 48 ms |
| JS heap after first entry and two round trips, KiB | 15,084 / 15,623 / 15,885 → 15,341 / 15,978 / 16,163 | 15,370 / 15,943 / 16,180 → 15,366 / 16,007 / 16,194 |

The unthrottled rows use the first completed desktop and phone samples on each build. A clock jump interrupted the first updated throttled test. Both throttled rows use the successful rerun. The sample scrolls to the door, unlocks room 203, waits 1.9 s, then enters and makes two full reverse and forward trips. Gaps measure successive changed camera poses observed by requestAnimationFrame. A gap over 25 ms is a proxy for missed refreshes at 60 Hz. It can cover multiple refreshes. Neither the gap count nor its reciprocal is measured display FPS. All repeat trips had 17 ms p95 in this run. The first suite entry remains the main hitch and regressed on emulated mobile. Breaking up startup work increased long-task counts but reduced time spent above 50 ms.

Heap snapshots follow forced garbage collection. DOM nodes and listener counts stayed constant within each updated run (477 / 240 desktop, 484 / 240 phone). JS heap rose by about 0.8 MiB across trips in both versions. No memory reduction or long-term leak guarantee is claimed. The event samples cover the automated login only. Layout shifts excluding recent input were below 0.01 in the measured cases.

## Repeatability

| Additional run | First pose, original → updated | Initial p95 gap | First entry worst gap | Total gaps over 25 ms |
| --- | ---: | ---: | ---: | ---: |
| Desktop 2 | 8.18 → 7.67 s | 17 → 50 ms | 250 → 250 ms | 3 → 81 |
| Desktop 3 | 7.91 → 4.90 s | 17 → 17 ms | 250 → 250 ms | 9 → 5 |
| Emulated phone 2 | 7.07 → 5.34 s | 33 → 17 ms | 217 → 250 ms | 9 → 1 |

The second pair ran after a system clock interruption, with the updated build tested first. The desktop repeat had 43 long gaps on the return trips alone. The cause was not isolated. Its longest startup task still fell from 4,026 to 1,873 ms. The longest startup task on the emulated phone fell from 3,144 to 1,147 ms. Across the three desktop runs the median time to first camera update fell from 8.18 to 5.88 s. The median count of gaps over 25 ms was 9 before and 6 after. These runs support shorter startup blocking. They do not establish a consistent frame pacing improvement. The observed worst automated login event across these additional samples was 104 ms.

For a release decision, prioritize a trace of the first suite draw on a physical low-end phone and a desktop run with controlled GPU power and background activity.

## Payload and rendering

| Metric | Original | Updated |
| --- | ---: | ---: |
| Login JS + CSS, decoded | 504,064 B | 381,990 B |
| Login JS + CSS, encoded | 149,144 B | 128,382 B |
| Guest startup JS, decoded | 1,574,962 B | 1,466,079 B |
| Guest startup CSS, decoded | 160,827 B | 38,617 B |
| Guest startup JS + CSS, encoded | 509,812 B | 452,846 B |
| All guest startup resource entries, desktop | 6,713,818 B | 6,713,830 B |
| All emitted JS, MJS and CSS, raw | 4,366,261 B | 4,375,571 B |
| All emitted JS, MJS and CSS, gzip per file | 1,337,264 B | 1,341,927 B |
| Guest GETs observed through local unlock | 6 | 3 |
| Submitted triangles at progress 0.289 | 57,132 | 42,500 |
| Draws at progress 0.385 | 144 | 134 |

Resource totals sum Chrome Resource Timing body sizes, which can include cache hits and exclude headers. Guest startup JS and CSS fell 13.3% decoded and 11.2% encoded. The 481,356 B baked map replaces a 310,204 B encoded HDR request, while the second 114,174 B daybreak entry disappeared. Overall guest startup bytes were essentially unchanged. All-route code grew by 9,310 B raw as work moved behind lazy imports and the shader and lighting optimizations added code. The source HDR remains available to the baker. Login LCP varied from 1.36 to 1.70 s across updated builds versus the original 1.57 s.

The separate visual pass compared a 1366 × 768 login capture and 15 desktop camera checkpoints. The door and final room matched exactly. Across the other walk frames, at most 628 of 1,049,088 pixels per frame differed by more than 8 in any RGB channel. Login had 1,463 such pixels. Animated elements were live, so these comparisons do not establish universal pixel identity. Draws and triangle counts use WebGL call instrumentation during the settled resolution restore, separate from timing tests. The camera buffer width was 2,049 pixels.

## Cleanup

Removed four unreferenced implementations after checking routes, lazy imports and live alternatives. The files contained 1,221 lines in total.

| Removed file under client/src | Active implementation |
| --- | --- |
| pages/Dining.jsx | Guest dining component and routed operations dining pages |
| pages/GuestView.jsx | GuestPanel and its guest services |
| pages/Tasks.jsx | Current staff and ticket workflows |
| components/OwnerWorkflow.jsx | Routed owner dashboard and portal navigation |

Also removed the obsolete owner workflow styles and one unused server import. The net client source change across JS, JSX and CSS was **953 fewer lines** and **34,650 fewer bytes** after normalizing line endings. This excludes the binary lighting map, tests, QA tooling and the offline baker. No dependencies were added or removed. The Cormorant Garamond package is referenced through CSS. Konva remains a React Konva peer and runtime requirement. Historic handoff notes, public artwork with uncertain runtime use, dashboard and sign-in assets, presentation exports, source HDR and model sources were retained. The initial source snapshot, working diff and raw comparison data remain local under the ignored `tmp/` directory.

## Verification and limits

- The standard production build succeeded. Vite still warns about the roughly 900 kB Three.js/Fiber chunk and the 501 kB PDF chunk. The PDF worker is also large and loads with document features.
- 59 client tests and 21 server tests passed. A syntax, import and reference scan of 225 modules found no unreferenced modules or imports. There are no configured lint or typecheck scripts. The import scan does not establish type safety.
- Chrome covered rooms 201 to 203, wheel and emulated touch, repeated forward and reverse movement, resize and direction changes, reduced motion, blocked model delivery, WebGL context loss, room orbit and guest services. The panel audit covered 39 route visits and permission checks. The workflow and presentation tests covered authoring, hotel operations, dining, dispatch, guest requests, room changes and checkout at multiple sizes. These are sampled workflows. They cannot establish full coverage of all interactions.
- Reproduce with `node --test client/tests/*.test.js`, `npm --prefix server test`, `node qa/browser.mjs --production arrival startup`, `node qa/browser.mjs room workflows`, `node qa/presentation.mjs audit` and `node qa/presentation.mjs`. The presentation and workflow checks used development servers.
- Lighthouse, field INP, OS compositor drops, native and GPU memory, power consumption, actual mobile devices, dedicated GPUs, high-refresh panels, other operating systems, Safari, Firefox, Edge and deployed Nginx behavior remain unverified.

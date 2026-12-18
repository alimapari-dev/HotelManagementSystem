# Hotel Management System · Implementation and retest

This follows the [original audit](REPORT.md) of the project report and two-speaker pitch. The earlier failure evidence is retained for comparison. R refers to the project report and P to the pitch.

## Retest results · 18 December 2026

| Check | Outcome |
|---|---|
| [Node results](evidence/retest-node.txt) | **102 passed, 0 failed, 0 skipped**. All 70 existing checks, the original 22 PDF checks and 10 additional regression cases passed. Every one of the 14 earlier failures now passes. |
| [Chrome results](evidence/retest-browser.txt) | The original arrival and room workflows passed. Room 202 used emulated touch. Every sampled frame in the 300-frame orbit moved the marker. |
| [Five new browser workflows](../client/tests/workflows.browser.js) | Passed mobile reporting through owner reply and staff acceptance, manager publishing with synthetic 360° media and linked viewpoints, facility dispatch, linked dining estimates, 50-room floor switching without the earlier React unmount warning, and dragging a corner on a 30-point outline. |
| [Production build](evidence/retest-browser.txt) | Passed. Vite reported two bundles over 500 kB after minification, the PDF and React Three Fiber libraries. The existing client build was left untouched. |

The automated tests and browser runs are counted separately. The new reminder test advances timestamps in the disposable database and checks event recipients and duplicate suppression. It does not simulate phone push delivery. The API startup allowance in the integration harness was increased from five to fifteen seconds. The workflow assertions remain in place.

## Where to find the changes

| Requirement | Implemented behavior | How to verify |
|---|---|---|
| Stay access · R4, R8, P3 | A room number can accompany a stay code. A mismatched pair fails. Code-only and credential sign-in still work. A successful door sign-in stays at the door. | Try Guest sign in → Use a stay code. The browser checks traverse 201, 202 and 203, including emulated touch and sign-out. |
| Permission changes and check-in · R8–9, R14–15 | Stay reads and changes, room and amenity updates, catalog edits and map reads enforce permissions at the server. Kitchen staff cannot read the private room map. Room status changes check occupancy and concurrent check-in. Builder saves preserve current occupancy. | Revoke the relevant manager permissions in an isolated property. The acceptance suite checks denials and restores the grants. Check out before marking a room ready. |
| Guest routing and timing · R4, R6, R10–11 | Report an issue offers catalog choices and free text. Electrical faults, leaks and broken wardrobes route to the relevant team. My requests shows the service target, deadline, time left or lateness, assignment and acknowledgement. | Submit a Wi-Fi request, assign it in Tickets and accept on the employee’s task board. Assignment alone leaves the acknowledgement pending. |
| Staff and management · R6–8, R17 | Staff see the priority, live deadline, new assignments and an internal progress field. Managers can filter by employee. Near-deadline reminders go to management and the relevant staff queue. Overdue escalation remains separate. | Open Tasks and Tickets under different accounts. The scanner checks every 30 seconds. A reminder is eligible within five minutes of the deadline or half the target, whichever is shorter. |
| Private complaints · R4, R9, R11, R15–16, P4 | Guests can escalate an active or resolved request privately. The owner can acknowledge and reply in Ticket command center. The original ticket links to history and owner reopening. Both the guest record and the notification inbox update. | Use My requests → Escalate privately to the owner. Open Owner tools → Ticket command center. Replies are stay-scoped. The service timer, assignment and status remain unchanged. |
| Room geometry and publication · R9, R12, R19 | Room and floor saves share checks for crossings, area, complete walls, fixture containment and 0.5 m spacing. Floor publication validates all items first. Wall lengths can be hidden and default to hidden on dense plans. | Drag a corner on a 30-point outline. Toggle Wall lengths to edit dimensions. API tests include a 50-room batch and a deliberate write failure after valid edits. |
| Dining · R7, R17–18, P6 | Dish preparation time is saved on each batch. The kitchen and API use submission order within a service. Linked additions keep their own place. A chef can change batch minutes and earliest start. Guests see individual and combined estimates and actual readiness in hotel time. | In the kitchen queue open the prep-time disclosure. Confirm a 10-minute order starting at 08:55. The guest sees 09:05. Add another 10-minute batch, then change the first to 15 minutes. With an otherwise empty queue the combined estimate changes from 09:15 to 09:20. |
| Reports · R8–9, R11 | Performance reports accept an inclusive hotel-date range. First assignment uses the earliest assignment. Recorded work intervals are summed across handoffs. Dining totals are split by meal period. | In Owner tools open Performance reports. Waiting covers time outside the in-progress stage. Records without a work interval are excluded from the waiting and work averages. |
| Public map and 360° tour · R5, R9, P7 | Explore hotel includes a 3D map with orbit, zoom, facility pins and links between viewpoints. Editors can choose panorama direction and tilt. Public facility alerts have their own map panel and dispatch links. | Create the floor as owner, import the approved footprint or diagram, add facilities and link them. Publish the saved draft. Report from a facility and check Public facilities on the operations map. |

## Operating choices and limits

- The manager tour grant, `ops.tour.publish`, is off by default. Grant it under Roles & Permissions to let managers edit places and publish existing guest floors. Creating or removing floors, changing structural diagrams and accessing the builder remain owner-only. No guest floor, photo or delegated permission was published to an existing property.
- The estimate assumes one preparation queue per date and meal service. New dishes default to 10 minutes per batch until a chef changes it. Actual completion still requires the kitchen action. Ordering slots represent the guest’s requested arrival.
- Alerts are in-app. A closed browser does not receive OS push notifications. The login limiter allows 20 failed or outstanding attempts per IP per minute within one server process. Queue recalculation is serialized within one API process.
- Replica-set deployments use a database transaction for floor saves. Local standalone MongoDB uses preflight and guarded undo on write failure. The standalone path was exercised. It cannot guarantee recovery after a process crash or power loss.
- Tests used disposable local databases, synthetic guest data, generated panorama test media and Chrome with emulated touch. Production data, real phones, other browser engines, multi-server deployment, external AI services and arbitrary uploaded plans were outside this retest. The pitch’s future roadmap and commercial projections remain outside the implemented operating workflows.

## Reproduce locally

Use the repository root, installed client and server dependencies, Chrome and a local MongoDB service. The test harnesses create isolated databases, start their own services and clean them up. Browser checks use loopback ports 14307, 15307, 14571 and 15571.

```powershell
$env:GUEST_TEST_MONGODB_URI = "mongodb://127.0.0.1:27017"
$env:GEMINI_API_KEY = ""
node --test --test-concurrency=1 --test-reporter=spec client/tests/*.test.js server/tests/*.test.js qa/pdf-acceptance.mjs
node qa/browser.mjs
npm.cmd --prefix client run build -- --outDir ../tmp/qa-release-build
```

The [browser harness](browser.mjs) also accepts individual suites named `arrival`, `room` and `workflows`. The [acceptance suite](pdf-acceptance.mjs) includes the original 22 checks and additional regression cases.

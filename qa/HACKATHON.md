# Hackathon walkthrough

Run `npm run showcase` from the project root with Node.js 22.12 or newer, the project dependencies installed and MongoDB running locally on port 27017. Open [the presentation](http://127.0.0.1:4460/showcase). The launcher prints the link once the sample property is ready. Keep its terminal open during the pitch.

- **Before presenting**, enter the team and both speakers under **Add presenters**. The names stay in this browser. Use the fullscreen icon, the arrow keys or the chapter menu at the top. When a panorama has focus, arrow keys rotate the view. Click outside it to navigate again.
- **For a fresh run**, stop the launcher with Ctrl+C, wait for “Rehearsal data cleared”, then run it again and reopen the link. Going back a slide preserves saved changes. Keep checkout until after the demo.
- **For an offline backup**, use [the 24-page visual sequence](Hackathon-visuals.pdf). Bookmarks follow the pitch. These are static captures of the local sample hotel. Codes shown in the captures have expired.
- **For normal operation**, use `npm run dev` as usual. The rehearsal uses loopback ports 4460 and 5460 and a fresh `hotel_stage_…` database. It does not use the configured hotel database. The standard production build excludes the rehearsal. If the machine loses power during a run, a temporary database can remain. No existing database is reused on restart.

## Presentation controls

| Time | Visual | What to show |
| --- | --- | --- |
| 0:00 | 01–02 · Speaker 1 | **Follow the request**, pause, then **Reveal the timeline**. The saved Wi-Fi example in 201 waited 24 minutes for assignment and one more for acceptance. Seven minutes of work brought it to 32, twelve over the target. |
| 2:05 | 03 · Speaker 1 | Tap the five role cards. **Full panel** opens the real role in its own tab on the sample property. Reception and management share the Admin workspace with different permissions. |
| 3:10 | 04 · Speaker 2 | Check in the sample guest in 204, enter the room with the issued code, choose Wi-Fi and submit. Show IT, received time and deadline. |
| 4:10 | 05 · Speaker 2 | Select red room 204, IT and the least busy technician. Assign, open the alert, accept, mark on the way, start work and resolve. Check that occupancy remains. Submit a private dispute and open **Owner history & feedback**. The other red rooms have independent tickets. |
| 5:30 | 06 · Speaker 2 | Select six corners or use the L-shaped template. Set the known wall and height, place the router, drag the preview and save to 204. **Analyze plans** opens two samples in Garden Annex. Select **Analyze & Detect Layout**, rename the uncertain room on Floor 1 to **Linen store**, then open Floor 2. Use **Compare original** to check the detected outline against the plan. Set the gold wall to 6 metres, point out the six corners of 204 and generate the 3D map. Use a fresh rehearsal for a second import. The main hotel keeps its original rooms. |
| 7:05 | 07 · Speaker 2 | Choose a breakfast alternative and time. Pre-order also stages an earlier 15-minute dish. Confirm 10 minutes to start both estimates and show 25 minutes from confirmation. Revise prep, add fruit, finish the first dish, start this one and mark it ready. The queue uses elapsed server time. Custom requests and restaurant service are also available in the full guest menu. |
| 8:35 | 08 · Speaker 2 | Select floor 2, tap Gym, drag the 360° view and report the treadmill. The public location is attached to the request. The panorama is an AI-generated illustration. An owner or authorized publisher can replace it with a hotel-approved 2:1 photograph. |
| 9:30 | 09 · Speaker 1 | Treat the comparison as tasks to measure. Open 201 for the historical example, then 204 for the live dispute. **Open 3D history** jumps to the owner's room. **East Wing · missed plumbing last month** opens the real ticket filters. Two of the three missed repairs are from room 301. Clear **Missed target** to see the fourth repair, completed on time in 302. |
| 11:30 | 10 · Speaker 1 | Compare matched shifts under **Pilot measures**. The prefilled numbers are editable examples, separate from the sample hotel's live figures. Change extra admin hours to show net time saved. At the proposed ₹3,000 for 50 rooms over 30 days the cost is ₹2 per room-day. The example recovers 15 hours before overhead. |
| 13:25 | 11 · Speaker 2 | Pick **Tap AC** or **Voice preview**. The editable text is a sample transcript. Choose **Rephrase** for an alternative description and **Two problems** for human review. Return to **AC leak** before confirming. Optional dictation uses the browser's speech service. The sample works without a microphone. **Confirm & test dispatch** temporarily enables the rule in the rehearsal and restores the setting. An unclear fault stays available for review. The transcription figure is the pitch's illustrative assumption. |
| 14:35 | 02 · Speaker 1 | Return to the clock. Point out the five-minute assignment alert, the 20-minute target and the one-floor pilot. Leave the chart visible for questions. |

## Operating behavior and limits

- Owners can enable assisted dispatch in Settings. It defaults off. Confirmed guest reports can be offered to the available specialist with the fewest open assignments, using the staff directory's availability, role, permissions and department. Keep availability current. A manager sees an unassigned reminder after five minutes. Unaccepted automatic offers return to the queue at the next service scan, normally within 30 seconds of that threshold. Alerts appear in the app.
- Owner history combines the original timestamps, waiting and working intervals, recorded handoffs and private feedback. Existing records can only show names and events that were actually saved. Missing intervals are shown with a dash.
- Supported browsers offer English dictation on the guest request form. It starts only on a deliberate click. The browser may process speech remotely. The guest can edit the draft and must confirm it. Typing and catalog buttons work without a microphone.
- Visual 11 keeps the pitch’s roadmap label. The guest preview and server share English keyword rules, limited spelling correction and a small nearest-neighbour classifier for paraphrases. Review the text before submitting. Unrecognized or conflicting requests go to the front desk. The server checks the active catalog and the staff roster again on submission. External model accuracy, actual commercial rates, competitor performance, real hotel savings and feasibility across properties require separate validation. Pilot inputs are local to the rehearsal tab.
- The floor import reads embedded PDF text, then uses local image analysis and OCR. Confirm gold highlights, dimensions, doors and labels before publishing. In normal operation, the optional Gemini integration requires server configuration, permission in hotel settings and explicit upload opt-in. The rehearsal always runs locally. Unavailable cloud results fall back to local analysis.
- The sample clock starts near 08:00 hotel time so breakfast is open. System-local times in other panels can differ. A real hotel should set its time zone and service windows.

## Verified on 19 December 2026

| Run | Result |
| --- | --- |
| [Automated checks](evidence/hackathon-node.txt) | 112 passed, 0 failed, 0 skipped. Includes actual offline OCR, cloud fixtures, routing and abstention, invalid uploads, queue timing, dispatch, reminders, reassignment and guest privacy. |
| [Chrome walkthrough](evidence/hackathon-browser.txt) | Thirty distinct owner and operations routes, with access checks across roles. Verified PDF and image recognition, two sample floors, 11 saved structures, no changes to the original rooms, scale restoration and 3D floor changes. Live rehearsal from check-in through checkout, a separate guest draft, owner history and ticket filters, full editor preview, public panorama, chef actions and role separation. Layout checks at 390 × 844, 1280 × 720, 1366 × 768 and 1920 × 1080. |
| Normal client build | Passed. The PDF and Three.js bundles exceed Vite’s 500 kB warning threshold. The build contains no presentation chunk or rehearsal API address. |
| Static backup | All 24 pages were rendered and reviewed. The guest Wi-Fi example, access code and request times are from a disposable test property. |

## Repeat the verification

Run each command separately. The browser tests need installed Chrome. All database checks below use disposable local properties. Stop any interactive rehearsal before running the presentation test.

```powershell
$env:GUEST_TEST_MONGODB_URI = "mongodb://127.0.0.1:27017"
$env:GEMINI_API_KEY = ""
node --test --test-concurrency=1 --test-reporter=spec client/tests/*.test.js server/tests/*.test.js qa/pdf-acceptance.mjs
node qa/browser.mjs
node qa/presentation.mjs
node qa/presentation.mjs audit
npm --prefix client run build -- --outDir ../tmp/hackathon-build
```

The service tests advance saved timestamps to check reminders, concurrent scans, expiry and escalation without waiting for real guest deadlines. The presentation test uses a simulated speech result and permission denial. The Chrome runs include emulated touch and responsive sizes. Physical phones, live microphone hardware, other browser engines and external AI services are outside these results.

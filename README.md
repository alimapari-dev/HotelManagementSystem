# HotelManagementSystem

## Existing hotel seed

`server/seeds/existing.local.json` is a private MongoDB Extended JSON snapshot. It includes guest records, access codes, account hashes, history and room layouts. Keep it out of source control and presentations. Dates and active stays retain their saved values.

- Run `npm run seed:existing` to restore this file into a new local database. It prints the new MongoDB URI. The configured hotel stays unchanged.
- Run `npm run seed:existing -- --verify` to compare all records and indexes in a temporary copy and clear the copy afterward.
- Run `npm run seed:snapshot` to replace the local snapshot with the current contents of the local hotel configured in `server/.env`. Copy the old file to a private location first if you want to keep both.

The regular `npm run seed` command still fills in standard demo records. Use the separate showcase below for judges.

## Hackathon presentation

With dependencies installed and local MongoDB running, use `npm run showcase` and open [the interactive walkthrough](http://127.0.0.1:4460/showcase). It starts a disposable hotel separate from your configured database. The [presenter guide](qa/HACKATHON.md) includes the 11 visuals, the [offline backup](qa/Hackathon-visuals.pdf) and repeatable tests.

A full-stack 2D/3D hotel floorplan editor, live room-status monitor, issue/task tracker, and guest portal built with React (Vite), Konva, React Three Fiber (`three` + `@react-three/drei` + `earcut`), Node.js, Express, MongoDB (Mongoose), and Socket.IO.

## Prerequisites

- **Node.js** `22.12.0` or newer
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) or an Atlas URI

## Generated files

Keep temporary screenshots, browser profiles, build checks and test databases under `tmp/`. The website loads its graphics from `client/public/`. The [guest walkthrough video](output/arrival/Guest-panel-motion.mp4) and [presentation PDF](qa/Hackathon-visuals.pdf) are ready to share separately.

Only install the optional lighting tools when editing the fixed suite. In a Python virtual environment, run `python -m pip install -r client/tools/guest/requirements-bake.txt` before `python client/tools/guest/bake-suite.py`. Normal setup and playback use the existing lighting asset.

## Setup & Installation

### Option A: Start both Server and Client from project root

```powershell
npm run setup
npm run seed
npm run dev
```

The setup command installs the locked server and client dependencies and creates a missing `server/.env` with local MongoDB defaults and a random JWT secret. Existing environment files are preserved. Start MongoDB before seeding or running the server.

For a shared database, set `MONGODB_URI` privately on each device. Saved hotel layouts live in MongoDB. Use the same database to see the same saved layouts. Use the seed command only on a development database. It adds accounts with known demo credentials.

Environment templates are committed in `server/.env.example` and `client/.env.example`. Optional client overrides can be copied to `client/.env`. Real environment files contain device-specific settings and credentials and stay local.

*(If PowerShell blocks `npm`, use `npm.cmd`.)*

### Option B: Run Server and Client in separate terminals

#### 1. Server setup

```powershell
cd server
npm install
npm run seed
npm run dev
```

#### Server Environment Variables (`server/.env`)
| Variable | Default | Description |
| :--- | :--- | :--- |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/hotel_3d_operations` | MongoDB connection string |
| `PORT` | `5000` | Express & Socket.IO server port |
| `CLIENT_ORIGIN` | `http://localhost:3000` | Allowed frontend CORS origin |
| `JWT_SECRET` | `change_this_jwt_secret` | Secret key used to sign auth tokens; generated automatically when creating a missing .env |
| `GEMINI_API_KEY` | *(optional)* | Optional key for plan labels. Enable cloud suggestions in Owner settings and opt in on the upload. Local analysis works offline. |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite` | Gemini model identifier for optional structured image labeling. |

#### 2. Client setup (second terminal)

```powershell
cd client
npm install
npm run dev
```

#### Optional Client Environment Variable (`client/.env`)
| Variable | Default | Description |
| :--- | :--- | :--- |
| `VITE_SERVER_URL` | `http://127.0.0.1:5000` | Backend API & Socket.IO URL |
| `VITE_ENABLE_VOICE_DISPATCH` | `false` | Show browser dictation in guest requests. Guests explicitly consent before starting; audio stays with the browser speech service, and only reviewed text enters the existing request API. |

For a local voice pilot, set `VITE_ENABLE_VOICE_DISPATCH=true` in `client/.env` and restart Vite. Request classification and assisted dispatch continue through the existing request workflow and admin setting. Dispatch uses eligible team, availability and workload; live nearest-staff location dispatch needs a separate location source and is not enabled by this flag.

Open **http://localhost:3000** in your browser.

---

## Hotel demo

Run `npm run seed` from the project root with MongoDB running. The command creates missing demo records, including six rooms across two floors, a Room 201 stay, 24 staff accounts, a separate owner and guest account, and 24 request categories and issues. It is disabled in production.

To try a role, open [Staff sign in](http://localhost:3000/login), choose **Try a demo**, select the department and click a name. Each login below uses the domain `@hotel3d.local` and the demo password `password123`.

| Department | Login names | Access |
| --- | --- | --- |
| Management | `admin`, `admin2`, `admin3` | Monitor operations, manage staff and dispatch tickets |
| Front desk | `frontdesk`, `frontdesk2`, `frontdesk3` | Check guests in and out, report requests and assign work |
| Kitchen | `chef`, `chef2`, `chef3` | Publish menus and process preorders |
| Housekeeping | `housekeeping`, `housekeeping2`, `housekeeping3` | Cleaning and guest supplies |
| Maintenance | `maintenance`, `maintenance2`, `maintenance3` | Room repairs and AC |
| IT | `it`, `it2`, `it3` | Wi-Fi support |
| Electrical | `electrician`, `electrician2`, `electrician3` | Power and lighting |
| Plumbing | `plumber`, `plumber2`, `plumber3` | Water and plumbing |

The **Owner (Super Admin)** demo opens all eight departments under [Staff](http://localhost:3000/super-admin/staff). Managers see the seven operational departments. The owner and managers can review kitchen activity. Only chefs can publish menus.

### Try the workflows

1. Open [Tickets](http://localhost:3000/super-admin/tickets) as the owner. Seven examples span all six dispatch teams and all stages from reported to resolved. Try assigning the packed breakfast request to a front desk agent.
2. Choose **Housekeeping → Housekeeping 2** to accept the towel delivery for Room 201 on the [task board](http://localhost:3000/admin/staff). Advance through **On the way**, **Start work** and **Resolve**.
3. Choose **Kitchen → Chef 1** to review the 16 dishes in [Dining](http://localhost:3000/admin/dining). For another date, choose a service with no menu, click **Load sample menu**, review the hours and dishes, then click **Publish menu**. Allergen notes are illustrative demo content.
4. Use **Guest sign in → Use a stay code** with `201VIP` to see Room 201's requests and [guest dining](http://localhost:3000/guest/dining). Preorders use hotel time. Checking out ends access to this stay.

Rerun `npm run seed` on a later day to publish missing services for the hotel's current date. It skips existing menus, including drafts, and preserves prior ticket progress, account changes, layouts and settings. It creates the demo stay only when creating Room 201. It skips guest examples when that stay is unavailable. Refresh any open panels after seeding.

### Additional pages

- [Dashboard](http://localhost:3000/admin/dashboard) shows room and ticket metrics and recent activity.
- [Live map](http://localhost:3000/admin/map) displays buildings, floors, room status and service tickets.
- [Front desk](http://localhost:3000/admin/guests) manages arrivals, access codes and checkout.
- [Owner tools](http://localhost:3000/super-admin/tools) includes the hotel builder, floor plan import, room configuration, permissions, reports and settings.
- [Issue catalog](http://localhost:3000/admin/catalog) controls request routing and service targets.

---

## AI Voice Assistant & Intelligent Staff Dispatch

This project includes a local, modular AI microservice (`ai-service/`) powered by:

- **Speech-to-Text + Language Detection**: `faster-whisper` (CPU `int8`, Silero VAD via `onnxruntime`)
- **Multilingual NLU & Staff Suitability Evaluation**: `qwen3:4b` running locally via **Ollama** (env-configurable to `qwen3:8b` / `qwen3:14b`)
- **Assignment Optimization**: **Google OR-Tools** (CP-SAT solver)
- **Indoor Positioning & Routing**: Simulated positioning provider (`indoorPositioningService.js`, BLE/ESP32-ready) + Dijkstra/A* routing (`indoorNavigationService.js`)

### Starting the AI Module Locally

1. Ensure **MongoDB** and **Ollama** (`ollama serve`, with `ollama pull qwen3:4b`) are running.
2. Seed the base demo accounts/tickets and the multi-building, multi-floor demo layout with staff skills and live locations:
   ```powershell
   npm run seed
   npm run seed:demo
   ```
3. Start the Python AI service (uses `ai-service/.venv` on Python 3.12):
   ```powershell
   ai-service\.venv\Scripts\python.exe ai-service\main.py
   ```
   Health check: `http://127.0.0.1:8001/health`
4. Start the Node.js API & React client as usual:
   ```powershell
   npm run dev
   ```
   *(Staff accounts automatically receive a live simulated room/corridor location on login and continue moving live every 6 seconds across buildings and floors. Set `ENABLE_LIVE_STAFF_SIMULATION=false` in `server/.env` to disable background movement.)*
5. To shut down locally, press `Ctrl+C` in the Node/Vite terminal and the `ai-service` terminal.
6. Environment configuration templates live in [ai-service/.env.example](ai-service/.env.example) and [server/.env.example](server/.env.example).

### Key AI & Positioning Endpoints

- `GET /api/ai/health` — status of Faster-Whisper, Ollama Qwen3, OR-Tools, and Piper TTS
- `POST /api/guest/voice/transcribe` — secure audio upload → Faster-Whisper + Silero VAD → Qwen3 structured JSON
- `POST /api/guest/voice/interpret` — re-analyze edited transcript or multilingual text
- `POST /api/ai/issues/:id/ai-assign` — run hybrid Qwen3 + OR-Tools staff assignment
- `POST /api/ai/issues/:id/reject` — reject assignment and trigger intelligent reassignment
- `GET /api/ai/positioning/staff` — live staff indoor coordinates, zones, and skills
- `POST /api/ai/positioning/simulate` — randomize simulated staff floor-plan coordinates
- `POST /api/ai/positioning/live/start` & `POST /api/ai/positioning/live/stop` — control live background staff movement simulation
- `POST /api/ai/positioning/me` — update an employee's coordinates (used by future BLE/ESP32/UWB/QR gateways)


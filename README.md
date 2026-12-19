# AuraHome - AI-Powered Smart Home (MERN)

Full-stack smart-home platform: real-time device monitoring, an ML predictive-maintenance model trained on a bundled dataset, energy forecasting, a 3D interactive home and a 3D-animated AI assistant.

## Features
| Area | What's implemented |
|---|---|
| **MERN** | MongoDB + Mongoose models, Express REST API, React 18 (Vite), Node 20 |
| **AI integration** | Logistic regression trained at startup on `dataset/maintenance_data.csv` (3,000 rows, ~96% holdout accuracy) for per-device failure probability and top-factor explanation; hourly energy forecast from `dataset/energy_usage.csv`; chatbot **Aura** runs commands ("turn off kitchen lights", "set thermostat to 21") and answers open questions with Claude when `ANTHROPIC_API_KEY` is set |
| **Real-time monitoring** | Socket.IO (JWT-authenticated) streams telemetry every 2s; live load, health and risk update with no refresh |
| **3D** | Three.js living room with daylight, shadows, kitchen and sofa; hologram badges and an AI predictive-maintenance panel projected onto 3D anchors; a tablet showing live stats; click any device to toggle; roaming robot vacuum; animated 3D orb assistant |
| **Regex validation** | Shared rules for email, strong password, names, device/room names, MAC, IPv4 - enforced on client (live feedback + strength meter) and server (422 with field errors) |
| **React concepts** | Hooks (`useState/useEffect/useMemo/useRef/useCallback/useImperativeHandle`), custom hooks (`useDevices`, `useDebounce`, `usePolling`, `useMediaQuery`), Context auth, protected routes, forwardRef |
| **DOM & events** | Native `<dialog>` (`showModal`), `querySelector`, `scrollIntoView`, `dataset`, `matchMedia`, keyboard shortcuts (`/` search, `c` chat), pointer events + raycasting, ResizeObserver |
| **UI/UX** | Glass dark/light theme, responsive (desktop/tablet/phone), skeleton loaders, accessible roles/labels/focus states, reduced-motion support |
| **Security** | bcrypt, JWT, helmet, rate limiting, input validation, owner-scoped queries |
| **Testing** | Jest: validators, ML model, chatbot intents. Vitest: client validators |
| **Deployment** | Dockerfiles + `docker-compose.yml`, `render.yaml`, `client/vercel.json` |

## Run locally
```bash
npm install                  # root tooling
npm run install:all          # server + client deps, creates server/.env
npm run setup:db             # guided MongoDB setup (Atlas / local / embedded), tests the connection
npm run doctor               # checks Node, deps, .env, MongoDB, API
npm run dev                  # API :5000 + web :5173
```
Open http://localhost:5173 and create an account (9 demo devices are seeded).

**MongoDB, three ways** (`npm run setup:db` configures any of them and tests the connection first):
1. **Atlas** (free cloud, best for deployment): paste the `mongodb+srv://...` string; add your IP in Network Access.
2. **Local / Docker**: `npm run db:up` (Docker Desktop must be running) or a local `mongod`.
3. **Embedded** (default when `MONGO_URI` is empty): the API downloads MongoDB once and saves data in `server/.data`, so nothing needs installing.

## Testing
```bash
npm test                 # unit tests: regex validators, ML model, chatbot (no DB needed)
npm run test:integration # API + real MongoDB: auth, devices, AI, chat (needs MongoDB running)
npm run test:all
```
CI (`.github/workflows/ci.yml`) runs unit + integration (Mongo service container) + client tests + build on every push.

## Monitoring
- `GET /api/health` returns DB state, uptime, memory and request count (503 when the DB is down); Docker uses it for health checks.
- The UI shows live API/MongoDB status and latency (sign-in page and dashboard footer).
- Socket.IO streams device telemetry every 2 s; `npm run doctor` diagnoses setup problems.

## Troubleshooting
| Symptom | Fix |
|---|---|
| "The API is not responding" / "Request failed" | API isn't running or MongoDB is down. Run `npm run doctor`, then `npm run db:up` and `npm run dev` |
| `[fatal] No MongoDB available` | Start MongoDB (`npm run db:up`) or set an Atlas `MONGO_URI` |
| Atlas connection timeout | Add your IP under Atlas > Network Access |
| Port 5000 busy (macOS AirPlay) | Set `PORT=5001` in `server/.env` and `VITE_PROXY=http://localhost:5001` when running the client |

## Deploy
- **Docker (everything):** `docker compose up --build` -> http://localhost:8080 (health-checked Mongo, API and nginx)
- **Render + Atlas:** push to GitHub, create a Blueprint from `render.yaml`, set `MONGO_URI`, `CLIENT_ORIGIN` (web URL) and, for the web service, `VITE_API_URL` (API URL).
- **Vercel (client) + Render (API):** set `VITE_API_URL` on Vercel; `vercel.json` handles SPA routing.

## API
`POST /api/auth/register|login` · `GET /api/auth/me` · `GET/POST/PATCH/DELETE /api/devices` · `GET /api/ai/maintenance` · `GET /api/ai/energy` · `POST /api/ai/chat` · `GET /api/health`

## Structure
```
dataset/   CSV training data + device seed
server/    Express API, models, ML + chatbot services, simulator, tests
client/    React app (components, hooks, context, utils, tests)
```

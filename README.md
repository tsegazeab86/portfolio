# Tsega Zeab — Dynamic MERN Portfolio

Personal portfolio for **Tsega Zeab**, Full-Stack Web Developer (Injibara, Ethiopia).
React + Vite frontend, Express REST API, and MongoDB. Portfolio content (projects, skills, experience, education) is stored in MongoDB and loaded through the API. The contact form saves messages to MongoDB.

> **Design note:** the visual styling uses design tokens (CSS variables in `client/src/index.css`) and is a neutral placeholder until the Figma design is applied. Colors, fonts and spacing can be retuned in one place.

## Tech stack

| Layer    | Tools |
|----------|-------|
| Frontend | React 19, Vite 8, Tailwind CSS 4, React Router 7, Framer Motion, Lucide React, Three.js + React Three Fiber, Axios |
| Backend  | Node.js, Express 5, Mongoose 8, express-validator, Helmet, CORS, express-rate-limit, compression, dotenv |
| Database | MongoDB (local or Atlas) |

## Project structure

```
tsega-dynamic-mern-portfolio/
├── client/                 React + Vite app
│   ├── public/images/      Project preview images
│   └── src/
│       ├── components/     Reusable UI (Navbar, TiltCard, Reveal, ThemeToggle, HeroScene...)
│       ├── sections/       Home page sections (Hero, About, Skills, Projects, ...)
│       ├── pages/          Routes: Home, ProjectDetail, NotFound
│       ├── hooks/          useFetch, useTheme, useActiveSection, useCanRender3D
│       ├── services/       Axios API client
│       ├── data/           Static profile + services content
│       ├── App.jsx
│       └── main.jsx
├── server/                 Express API
│   ├── src/
│   │   ├── config/         env + MongoDB connection
│   │   ├── models/         Project, Skill, Experience, Education, Message
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/     validation, sanitizing, rate limiting, errors
│   │   ├── seed/           data.js (content) + seed.js (loader)
│   │   ├── app.js
│   │   └── server.js
│   └── .env.example
└── README.md
```

## Prerequisites

- **Node.js 20.19+ or 22.12+** (Vite 8 requirement). Check with `node -v`. Recommended: Node 22 LTS from https://nodejs.org
- **npm** (bundled with Node)
- **MongoDB**: either
  - MongoDB Community Server installed locally (https://www.mongodb.com/try/download/community), or
  - a free MongoDB Atlas cluster (https://www.mongodb.com/atlas)

## Quick start on Windows (PowerShell)

```powershell
cd E:\evangadi\E.PROJECT\tsega-dynamic-mern-portfolio

# 1) Backend
cd server
npm install
Copy-Item .env.example .env        # then edit .env if needed (MONGODB_URI)
npm run seed                       # loads portfolio content into MongoDB
npm run dev                        # API on http://localhost:5000

# 2) Frontend — open a SECOND terminal
cd E:\evangadi\E.PROJECT\tsega-dynamic-mern-portfolio\client
npm install
npm run dev                        # site on http://localhost:5173
```

Open http://localhost:5173. In development Vite proxies `/api/*` to `http://localhost:5000`, so no CORS setup is needed.

> Command Prompt (cmd.exe) users: replace `Copy-Item .env.example .env` with `copy .env.example .env`.

## Environment variables

### `server/.env`

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | `development` | `production` enables trust-proxy and serves `client/dist` |
| `PORT` | `5000` | API port |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/tsega_portfolio` | MongoDB connection string |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Comma-separated allowed origins for CORS |

### `client/.env` (optional)

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | API base URL for production builds, e.g. `https://api.example.com/api`. Leave empty in development. |
| `VITE_DEV_API_PROXY` | Dev proxy target (default `http://localhost:5000`). |

Only `VITE_*` variables are exposed to the browser — never put secrets in the client env.

## MongoDB configuration

### Local MongoDB
1. Install MongoDB Community Server (choose "Install MongoDB as a Service").
2. Verify it is running: `Get-Service MongoDB` (status `Running`), or start it with `net start MongoDB` (admin terminal).
3. Keep `MONGODB_URI=mongodb://127.0.0.1:27017/tsega_portfolio` in `server/.env`.

### MongoDB Atlas
1. Create a free cluster, then **Database Access → Add user** (username + password).
2. **Network Access → Add IP Address** → add your current IP (or `0.0.0.0/0` for testing only).
3. **Connect → Drivers** and copy the connection string.
4. In `server/.env`:
   ```
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/tsega_portfolio?retryWrites=true&w=majority
   ```
   URL-encode special characters in the password (e.g. `@` → `%40`).

## Database seeding

Portfolio content lives in `server/src/seed/data.js`. Edit it, then:

```powershell
cd server
npm run seed            # clears and reloads projects, skills, experience, education
npm run seed:destroy    # clears those collections without reloading
```

Contact messages are never deleted by the seed script. **Review `data.js` before publishing** — replace placeholder GitHub links, add live demo URLs, and adjust dates/institutions so every entry is accurate.

Static identity info (name, email, GitHub, LinkedIn, bio) lives in `client/src/data/profile.js` — set your real LinkedIn URL there.

## Scripts

| Location | Command | Purpose |
|----------|---------|---------|
| server | `npm run dev` | Start API with auto-reload (nodemon) |
| server | `npm start` | Start API (production) |
| server | `npm run seed` | Seed MongoDB |
| client | `npm run dev` | Vite dev server |
| client | `npm run build` | Production build to `client/dist` |
| client | `npm run preview` | Preview the production build |
| client | `npm run lint` | Lint with oxlint |

## API reference

Base URL: `http://localhost:5000/api`. All responses are JSON: `{ success, data | message, errors? }`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | API status and database connection state |
| GET | `/projects` | All projects. Query: `category` (`All`, `Full-Stack`, `Frontend`, `Backend`, `API`), `featured=true` |
| GET | `/projects/categories` | Categories in use, prefixed with `All` |
| GET | `/projects/:slug` | Single project (404 if not found) |
| GET | `/skills` | All skills. Query: `category`, `grouped=true` (grouped by category) |
| GET | `/experience` | Experience timeline |
| GET | `/education` | Education timeline |
| POST | `/contact` | Save a contact message |

### `POST /api/contact`

```json
{ "name": "Abebe Kebede", "email": "abebe@example.com", "subject": "Project inquiry", "message": "Hi Tsega, I'd like to discuss a website." }
```

| Field | Rules |
|-------|-------|
| `name` | required, 2–80 chars |
| `email` | required, valid email |
| `subject` | optional, ≤150 chars |
| `message` | required, 10–3000 chars |

Responses: `201` success · `422` validation errors (`errors` keyed by field) · `429` rate limit (5 messages/hour per IP) · `503` database unavailable.

### Security measures
- Helmet security headers, `x-powered-by` disabled
- CORS restricted to `CLIENT_ORIGIN`
- JSON body limit 20 kb; malformed JSON returns 400
- MongoDB operator-injection sanitizing (`$`/`.` keys stripped)
- express-validator on every input, honeypot field on the contact form
- Rate limiting: 300 requests / 15 min per IP on the API, 5 / hour on `/contact`
- Generic 500 messages in production; secrets only in `server/.env`

## Production build

```powershell
cd client
npm run build                 # outputs client/dist

cd ..\server
$env:NODE_ENV="production"; npm start
```

With `NODE_ENV=production` the Express server also serves `client/dist`, so the whole site runs on http://localhost:5000. To host the frontend separately (Netlify, Vercel), set `VITE_API_URL` before building and add the frontend URL to `CLIENT_ORIGIN` on the server.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `MongoDB connection failed: connect ECONNREFUSED 127.0.0.1:27017` | MongoDB is not running. Start the service (`net start MongoDB`) or use Atlas. |
| Atlas `bad auth` / `querySrv ENOTFOUND` | Check username/password (URL-encode special characters), the cluster host, and Network Access IP list. |
| Sections show "Cannot reach the server" | Start the API (`cd server && npm run dev`) and check that it is on port 5000. |
| Sections show "Database is unavailable" | API is up but MongoDB is not connected — see the first row. |
| Empty sections | Run `npm run seed` in `server`. |
| `Cannot find native binding` / Vite fails to start | Node is too old. Install Node 22 LTS, then delete `node_modules` and `package-lock.json` and run `npm install` again. |
| `EADDRINUSE: address already in use :::5000` | Another process uses the port. Change `PORT` in `server/.env` and set `VITE_DEV_API_PROXY` in `client/.env`, or stop the other process (`netstat -ano \| findstr :5000`, then `taskkill /PID <pid> /F`). |
| `npm run` scripts blocked in PowerShell | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once. |
| Contact form says "Too many messages" | Rate limit (5/hour). Wait or restart the server in development. |
| 3D hero not showing | By design it is skipped when "reduce motion" is enabled, WebGL is unavailable, or the device has fewer than 4 CPU cores. A static visual is shown instead. |

## Accessibility & performance
- Respects `prefers-reduced-motion` (Framer Motion `MotionConfig` + CSS fallback)
- Keyboard-accessible navigation, skip link, visible focus rings, ARIA states on filters and form fields
- Three.js scene is lazy-loaded in a separate chunk only on capable devices, capped at 1.5× device pixel ratio
- Theme preference is saved in `localStorage` and applied before first paint (no flash)

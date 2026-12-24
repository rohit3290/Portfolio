# ROHIT — 3D Full-Stack Personal Portfolio

Ek dam **khatrnak** full-stack 3D personal portfolio website built to fulfill every assignment requirement:
- **Frontend**: React.js (Vite + Tailwind CSS + **Three.js / Custom GLSL Shaders** + Framer Motion)
- **Backend**: **Node.js + Express.js** REST API with JWT-style HMAC Admin Authentication
- **Database**: **MongoDB (via Mongoose)** primary support + zero-config **persistent local SQLite (`node:sqlite`)** fallback out of the box! Plus ready-to-import **MySQL** & **PostgreSQL** schemas in `database/`.
- **Deployment Ready**: Vercel (`vercel.json` + `api/index.js`), Netlify (`netlify.toml`), and Heroku/Render (`Procfile`).

---

## Features
- **Full-Viewport Interactive 3D WebGL Hero** — custom GLSL morphing neural core, machined gyroscopic titanium rings, orbiting polyhedral satellites, 2,200+ additive star particles, cursor-chasing lights & scroll camera choreography.
- **Live 3D Accent Palette Switcher** — switch between **Cyber Teal**, **Solar Gold**, and **Crimson Pulse** in the navbar (updates both UI + live 3D shader lighting!).
- **Interactive 3D Skill Orbit** — drag 360° around a Fibonacci sphere of skills loaded straight from the database, filter by category, click nodes to inspect proficiency.
- **3D Tilt Perspective Project Showcase** — custom animated generative artwork, mouse-tracking specular spotlight border, live category & search filters, and full Case Study modals.
- **Live Full-Stack Architecture Monitor** — displays real API status, active DB driver (`MongoDB` or `SQLite`), record count, and live DB latency in milliseconds.
- **Full-Stack Contact Form** — persists messages directly to the database (`POST /api/messages`).
- **Built-in Admin CMS (`Admin` button in navbar)** — add/edit/delete Projects & Skills, read/manage Contact Inbox messages, and edit your Name/Bio/Social Links live!
  - Local demo password: **`admin123`** (change via `ADMIN_PASSWORD` in `.env` before deploying!).

---

## Quick Start (Local)

```bash
npm install
npm run dev
```
- Frontend (Vite): `http://localhost:5173`
- Backend API (Express): `http://localhost:5000`
- Health Check: `http://localhost:5000/api/health`

### Production Single-Server Build
```bash
npm run build
npm start
```
Serves both the compiled React app (`dist/`) and `/api/*` on `http://localhost:5000`.

---

## Connect MongoDB Atlas (Free Cloud DB)
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Copy your connection string (`mongodb+srv://...`).
3. Create `.env` from `.env.example` and paste it into `MONGODB_URI=`.
4. Restart the server — it will **automatically connect via Mongoose and seed initial data!**

> Want MySQL or PostgreSQL instead? Ready schemas are included at `database/schema.mysql.sql` and `database/schema.postgres.sql`.

---

## Deploy on Vercel (1-Click Full-Stack)
1. Push this folder to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Add Environment Variables:
   - `MONGODB_URI` (your MongoDB Atlas URI)
   - `ADMIN_PASSWORD` (strong password)
   - `AUTH_SECRET` (random 32+ char string)
4. Click **Deploy** — Vercel automatically builds `dist/` and deploys `api/index.js` as a serverless Express API!

### Deploy on Render / Heroku
- Build command: `npm install && npm run build`
- Start command: `npm start`
- `Procfile` is already included (`web: node server/index.js`).

---

## API Endpoints
| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/health` | Public | Server & DB status + latency |
| GET | `/api/profile` | Public | Portfolio profile & bio |
| PUT | `/api/profile` | Admin | Update profile & links |
| GET | `/api/projects` | Public | List/filter/search projects |
| POST | `/api/projects` | Admin | Create project |
| PUT | `/api/projects/:id` | Admin | Update project |
| DELETE | `/api/projects/:id` | Admin | Delete project |
| GET | `/api/skills` | Public | List skills for 3D orbit |
| POST | `/api/skills` | Admin | Add skill node |
| PUT | `/api/skills/:id` | Admin | Update skill node |
| DELETE | `/api/skills/:id` | Admin | Delete skill node |
| POST | `/api/messages` | Public | Submit contact form to DB |
| GET | `/api/messages` | Admin | Read contact inbox |
| PATCH | `/api/messages/:id` | Admin | Toggle read/unread |
| DELETE | `/api/messages/:id` | Admin | Delete message |
| POST | `/api/auth/login` | Public | Admin login (returns token) |
| GET | `/api/auth/verify` | Public | Verify active admin token |

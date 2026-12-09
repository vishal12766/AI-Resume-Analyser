# AI Career Copilot

An AI-powered career assistant that analyzes your resume against a target role, builds a personalized learning roadmap, matches you with live job listings, and answers career questions in a chat interface.

Built as a full-stack MERN-style app: **React + Vite** frontend, **Node/Express + MongoDB** backend, with **Groq** (LLM) for AI features and **Adzuna** for job listings.

![AI Career Copilot](Frontend/public/ai-career-copilot.png)

---

## Features

- **Resume analysis** — Upload a PDF resume and pick a target role. The AI returns a score, strengths, missing skills, suggestions, and a skill-progress breakdown.
- **Skills & career roadmap** — A personalized three-stage learning plan (Beginner → Intermediate → Advanced) generated automatically from your analysis, with weekly goals, resources, practice assignments, and task-completion tracking.
- **Job matching** — Search live job listings (Adzuna) and score them against your resume with AI match percentages, reasons, and missing-requirement gaps.
- **AI career assistant** — A chat interface for resume review, interview prep, skill planning, and career guidance.
- **Authentication** — Email/password signup and login, plus Google Sign-In (OAuth).
- **Profile & settings** — Update your name/target role and change your password.
- **Dashboard** — Aggregated stats: resume score, job-match average, roadmap progress, and AI insights.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, React Router 7, Tailwind CSS, Font Awesome, `@react-oauth/google` |
| **Backend** | Node.js (ESM), Express 5, MongoDB + Mongoose, `jsonwebtoken`, `cookie-parser`, CORS, `multer`, `pdf-parse`, `google-auth-library` |
| **AI** | Groq SDK (`openai/gpt-oss-120b`) |
| **Jobs** | Adzuna Jobs API |

---

## Project Structure

```
AI Career Copilot/
├── Backend/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # auth, resume, roadmap, ai, job, user
│   ├── middlewares/     # auth (JWT cookie), upload (multer), CORS
│   ├── models/          # User, Resume, ResumeAnalysis, Roadmap, Job, skills
│   ├── routes/          # auth, resume, roadmap, ai, job, user
│   ├── services/        # resume parsing helpers
│   ├── utils/           # aiAnalyzer, password hashing, JWT token helpers
│   ├── uploads/         # uploaded resume PDFs (gitignored)
│   └── server.js        # Express entrypoint
└── Frontend/
    ├── public/          # static assets
    └── src/
        ├── components/  # layout, navbar, dashboard widgets, cards
        ├── contexts/    # authContext, resumeContext, jobsContext
        ├── pages/       # Home, Login, Signup, Dashboard, Resume, Jobs,
        │                # Roadmap, AI Assistance, Profile, Settings
        ├── App.jsx      # route definitions
        └── main.jsx     # providers + entrypoint
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (uses the built-in `fetch`)
- **MongoDB** running locally (default URI: `mongodb://localhost:27017/AICareerData`) — or update the URI to a hosted cluster
- API keys: **Groq**, **Google OAuth**, and **Adzuna** (see below)

### 1. Backend

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```env
# AI
GROQ_API_KEY=your_groq_api_key

# Auth
JWT_SECRET=your_long_random_secret
GOOGLE_CLIENT_ID=your_google_oauth_client_id

# Job listings (free keys: https://developer.adzuna.com/)
ADZUNA_APP_ID=your_adzuna_app_id
ADZUNA_APP_KEY=your_adzuna_app_key
ADZUNA_COUNTRY=in
```

Start the server:

```bash
node server.js
```

The API runs at **http://localhost:3001**.
(There is no `npm start` script — use `node server.js`, or `npx nodemon server.js` for auto-reload.)

### 2. Frontend

```bash
cd Frontend
npm install
```

Create `Frontend/.env`:

```env
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

Start the dev server:

```bash
npm run dev
```

The app runs at **http://localhost:5173**.

> **Note:** the backend CORS origin is fixed to `http://localhost:5173`. Change a port and you must update the CORS config in `Backend/server.js`.

---

## Environment Variables

| Variable | Where | Required | Purpose |
| --- | --- | --- | --- |
| `GROQ_API_KEY` | Backend | Yes | LLM calls (analysis, matching, chat) |
| `JWT_SECRET` | Backend | Yes | Signs auth tokens |
| `GOOGLE_CLIENT_ID` | Backend | Yes | Verifies Google ID tokens |
| `ADZUNA_APP_ID` | Backend | For jobs | Adzuna job search |
| `ADZUNA_APP_KEY` | Backend | For jobs | Adzuna job search |
| `ADZUNA_COUNTRY` | Backend | No (default `in`) | Job market/region (`in`, `gb`, `us`, …) |
| `VITE_GOOGLE_CLIENT_ID` | Frontend | Yes | Google Sign-In button |

`Backend/.env` and `Frontend/.env` are gitignored — never commit real keys.

---

## API Reference

Base URL: `http://localhost:3001`. Protected routes require the `token` HTTP-only cookie set at login.

### Auth — `/auth`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/auth/signup` | — | Register with email/password |
| POST | `/auth/login` | — | Log in, sets `token` cookie |
| POST | `/auth/google` | — | Log in with a Google credential |
| POST | `/auth/logout` | — | Clear the auth cookie |
| GET | `/auth/me` | ✅ | Current user |

### Resume — `/resume` (protected)

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/resume/upload` | Upload a resume (multipart, field `resume`, PDF ≤ 5 MB) |
| POST | `/resume/analyze` | Run AI analysis for a target role; also creates a roadmap |
| GET | `/resume/analysis/latest` | Latest analysis for the user |
| GET | `/resume/latest` | Latest uploaded resume |

### Roadmap — `/roadmap` (protected)

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/roadmap/latest` | Latest generated roadmap |
| POST | `/roadmap/task` | Add a custom task (`{ stage, title, estimatedHours }`) |
| PATCH | `/roadmap/task/:taskId` | Toggle a task's completion |
| PATCH | `/roadmap/stage/:stage` | Mark/unmark an entire stage |

### AI Assistant — `/ai` (protected)

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/ai/chat` | Chat with the assistant (`{ message, history }` → `{ reply }`) |

### Jobs — `/jobs` (protected)

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/jobs/search` | Search listings (`?query=&location=`) |
| POST | `/jobs/match` | Score listings against your resume (AI) |

### User — `/user` (protected)

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/user/me` | Get profile |
| PATCH | `/user/me` | Update name / target role |
| POST | `/user/change-password` | Change password |

---

## Frontend Routes

| Path | Access | Page |
| --- | --- | --- |
| `/` | Public | Landing page |
| `/login` | Public | Login |
| `/signup` | Public | Sign up |
| `/dashboard` | Protected | Dashboard |
| `/resume` | Protected | Resume upload & analysis |
| `/jobs` | Protected | Job search & matching |
| `/roadmap` | Protected | Skills & career roadmap |
| `/assistance` | Protected | AI career assistant |
| `/profile` | Protected | Profile |
| `/settings` | Protected | Settings (password) |

---

## How It Works

1. **Upload & analyze** — The resume PDF is parsed to text (`pdf-parse`) and sent to the Groq model with your target role. The model returns a structured analysis (score, strengths, missing skills, suggestions, skill progress) which is saved to `resumeAnalyses`.
2. **Roadmap generation** — The same analysis produces a staged roadmap (`beginner`/`intermediate`/`advanced` + `weeklyPlan`), stored in `roadmaps`. Completion is tracked per task.
3. **Job matching** — Listings are fetched from Adzuna, then the model scores each against your resume text, returning `matchPercentage`, `reason`, and `missingRequirements`. The average is saved to `jobMatch` on your analysis so the dashboard can display it.
4. **AI assistant** — A structured system prompt keeps the chat focused on career topics; only the last 10 turns are sent to bound token usage.

### Password storage

Passwords are hashed with **scrypt** (`crypto`) as `salt:hash` and compared in constant time. Verification has a fallback for legacy plaintext rows.

---

## Scripts

**Frontend** (`Frontend/package.json`):

```bash
npm run dev      # start Vite dev server
npm run build    # production build
npm run preview  # preview the build
npm run lint     # ESLint
```

**Backend** — no npm scripts defined; run directly:

```bash
node server.js
```

---

## Configuration Notes & Limitations

- **Adzuna is optional.** Without `ADZUNA_APP_ID`/`ADZUNA_APP_KEY`, job endpoints return a clear "not configured" error instead of failing silently. Get free keys at https://developer.adzuna.com/.
- **PDF only.** Uploads are restricted to `application/pdf` and capped at 5 MB, stored in `Backend/uploads/`.
- **Local-first config.** The MongoDB URI, API port (`3001`), and CORS origin are set in `server.js`; move them to env vars for deployment.
- **Roadmap tasks** are AI-generated; you can add custom tasks and mark tasks/stages complete, but not edit or delete generated ones.

---

## License

No license file is included in this repository yet. Add one if you plan to distribute or reuse the project.

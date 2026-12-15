# My-Portfolio

Personal portfolio of Varoon Kumar — live at [varoonkumar.dev](https://varoonkumar.dev).
A single-page React site (hero, about, skills, projects incl. a video
portfolio, experience, achievements, contact) with a small Express API
behind the contact form and the Drive-backed video gallery.

## Tech stack

- **Frontend** (`Frontend/`): React 19, TypeScript, Vite, Tailwind CSS 4,
  Motion (animations), Iconify (icons), `@react-pdf/renderer` (resume PDF,
  lazy-loaded on click)
- **Backend** (`Backend/`): Node.js, Express 5, Resend (contact email),
  Google Drive API (video gallery)

## Repository layout

```
Frontend/   Vite + React app (the website)
Backend/    Express API: POST /api/email, GET /api/video, GET /health
```

Content lives in JSON under `Frontend/src/data/` (`user.json`,
`projects.json`, `skills.json`, `experiences.json`, `achievements.json`).
The intro video and manual video-portfolio entries are drop-in data in
`Frontend/src/data/videos.json`: set `introVideoUrl` to an embed URL and
add `entries` items of the form
`{ "title", "category": "reels" | "videos" | "motion", "url", "thumbnail" }`.

## Getting started

Prerequisites: Node.js 20+ and npm. Frontend and backend install and run
separately.

### Frontend

```bash
cd Frontend
npm ci
cp .env.example .env   # fill in values, see below
npm run dev            # http://localhost:5173
```

Scripts: `dev`, `typecheck` (tsc, no emit), `build` (typecheck + Vite
build into `dist/`), `lint`, `preview`.

### Backend

```bash
cd Backend
npm ci
cp .env.example .env   # fill in values, see below
npm run dev            # nodemon, http://localhost:3000
# or: npm start
```

API routes:

- `GET /health` — liveness probe, returns `{ "status": "ok" }`
- `POST /api/email` — contact form. JSON body
  `{ name, email, message, subject? }`, validated and length-capped
  (name 100 / email 254 / message 5000 / subject 200 chars), 10kb body
  limit, rate-limited to 5 submissions per IP per 15 minutes, honeypot
  field supported. Errors are JSON: `{ "message": "..." }`.
- `GET /api/video` — video gallery grouped as
  `{ reels, videos, motion }`. Optional `?type=reels|videos|motion`
  narrows the fetch to one category.

## Environment variables

Names only — copy each `.env.example` to `.env` and fill in real values.
Never commit a real `.env` (both are git-ignored).

Frontend (`Frontend/.env.example`):

- `VITE_BACKEND_URL` — base URL of the backend API, no trailing slash
- `VITE_GITHUB_USERNAME` — GitHub username used for profile links
- `VITE_GITHUB_REPOS_FETCH_LIMIT` — legacy repo-fetch limit

Backend (`Backend/.env.example`):

- `PORT` — port the API listens on (default 3000)
- `FRONT_END_URL` — allowed CORS origin (the deployed frontend URL; the
  www/non-www counterpart of varoonkumar.dev is allowed automatically)
- `DRIVE_API_KEY` — Google Drive API key for the video folders
- `RESEND_EMAIL_API_KEY` — Resend API key for contact-form email
- `SENDER_EMAIL` — verified sender address in Resend
- `RECIVING_EMAIL` — inbox that receives contact-form messages
  (spelling kept as-is; the code reads this exact name)

## Deployment

Frontend and backend deploy as **separate Vercel projects**:

- **Frontend project**: root directory `Frontend/` (confirm this in the
  Vercel project settings — `Frontend/vercel.json` with the cache and
  security headers assumes it), build command `npm run build`, output
  `dist/`. Set the `VITE_*` environment variables in the project.
- **Backend project**: root directory `Backend/`, using
  `Backend/vercel.json` (`@vercel/node` on `app.js`). Set the backend
  environment variables above, with `FRONT_END_URL` matching the live
  frontend origin.

Post-deploy checks:

1. Confirm the live site matches the repo (hero, meta/OG domain) — a stale
   deployment previously served an older build.
2. The Content-Security-Policy in `Frontend/vercel.json` ships as
   **Report-Only**. After deploy, check for violation reports, tighten
   `connect-src` from `https:` to the exact backend origin, then rename
   the header to `Content-Security-Policy` to enforce it.
3. Rotate the Google Drive API key if backend logs were ever shared or
   hosted anywhere readable (an earlier version logged it on every video
   fetch; that logging is removed).
4. Re-run PageSpeed Insights against the deployed build.

## Notes

- The contact-form rate limiter is in-memory per instance; on serverless
  each instance counts separately. Move to a shared store if abuse appears.
- `Frontend/package-lock.json` carries native optional dependencies
  (lightningcss, Tailwind oxide) for all platforms so `npm ci` works on
  Linux/macOS/Windows. A plain `npm install` on one platform may prune
  other platforms' entries again — check the lockfile diff before
  committing dependency changes.

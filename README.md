# YAO FITNESS 2.0

A responsive fitness dashboard with goal-based programs, exercise recommendations, progress tracking, and a real SQLite database.

## Requirements

- Node.js 22.5.0 or newer
- npm

## Run locally

```bash
npm start
```

Open `http://localhost:3000`.

For development:

```bash
npm run dev
```

## Database

The server automatically creates `data/yao-fitness.sqlite` and these tables:

- `users` — registered accounts
- `sessions` — secure login sessions
- `user_state` — saved workout plans, progress, goals, PRs and diet/program selection

The database path can be changed with `DATA_DIR`.

## Authentication

- Register with name, email and an 8+ character password.
- Log in and out from the account bar.
- Passwords are stored as scrypt hashes, not plain text.
- Logged-in workout data is saved to the database and can be loaded on another device after logging in.
- Guest users can still use the app; their data is stored against a browser guest ID.

## Main fixes in 2.0

- Fixed Biceps recommendations so Lat Pulldown is not shown as a direct biceps recommendation.
- Built-in Beginner Program can be loaded into the dashboard.
- Added multiple workout splits/programs.
- Added goal survey for weight loss, muscle building and general fitness.
- Goal selection loads a matching program and diet guide.
- Fixed form submission for lift logging.
- Added real Login/Register/Logout flows.
- Added local SVG branding so image assets do not depend on external image hosts.
- Fixed service-worker caching so old JavaScript does not remain stuck in the browser.
- Improved mobile layout and touch targets.
- Removed broken fallback routing for missing static assets; missing files now return a real 404.
- Added escaping for user-generated/dynamic text to reduce markup errors.
- Added clearer error messages and database fallback behavior.

## Deployment on Render

The included `render.yaml` uses a persistent disk at `/var/data` so the SQLite database survives normal restarts/redeploys.

Use Node 22.5+ on the hosting provider.

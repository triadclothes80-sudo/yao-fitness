# YAO FITNESS — ONLINE DEPLOYMENT READY

YAO FITNESS is now configured for public hosting with Node.js.

## Recommended: Render

1. Upload this folder to a GitHub repository.
2. In Render, create a **New Web Service** and connect the repository.
3. Render can use the included `render.yaml` Blueprint, or use these settings manually:
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Health Check Path: `/api/health`
4. The included Render configuration mounts a persistent disk at `/var/data`, so workout data survives normal redeploys/restarts.
5. Open the HTTPS URL Render gives you.

## Docker

Build:

```bash
docker build -t yao-fitness .
```

Run with persistent data:

```bash
docker run -p 3000:3000 -v yao-fitness-data:/data yao-fitness
```

Then open `http://localhost:3000`.

## Local development

```bash
npm start
```

Open `http://localhost:3000`.

## Important data behavior

The app now gives each browser a stable local user ID and sends it to the backend. This prevents different browsers from overwriting one another's workout state. This is **not an authentication system**: clearing browser storage creates a new user ID.

For a production app with accounts, password login, cloud sync across devices, and stronger security, replace this lightweight per-browser identity system with real authentication and a database.

## API

- `GET /api/health` — deployment health check
- `GET /api/state` — current browser's state
- `PUT /api/state` — save current browser's state
- `POST /api/reset` — reset current browser's state

## PWA / iOS / Android

The included manifest and service worker remain enabled. On HTTPS hosting, supported browsers can install YAO FITNESS as a PWA. API requests are deliberately excluded from the service-worker cache so workout data stays fresh.

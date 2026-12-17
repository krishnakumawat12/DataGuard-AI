# DataGuard Frontend

A clean cybersecurity dashboard built with Vite + React, designed to consume the DataGuard FastAPI backend.

## Requirements

- Node.js 18+ (Node.js 20+ recommended)
- DataGuard FastAPI backend running on `127.0.0.1:8000`

## Run

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

## Build

```bash
npm run build
npm run preview
```

## Backend configuration

Edit `.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_WS_URL=ws://127.0.0.1:8000/ws/alerts
```

For HTTPS production deployments, use `https://` for the API and `wss://` for WebSocket.

## API endpoints consumed

- `GET /api/dashboard/summary`
- `GET /api/dashboard/risk-trend`
- `GET /api/dashboard/recent-alerts`
- `GET /api/alerts`
- `GET /api/alerts/{id}`
- `PATCH /api/alerts/{id}`
- `GET /api/events`
- `GET /api/users`
- `GET /api/users/{id}`
- `GET /api/users/{id}/activity`
- `GET /api/users/{id}/risk`
- `GET /api/files`
- `GET /api/files/{id}`
- `GET /api/exceptions`
- `POST /api/exceptions`
- `DELETE /api/exceptions/{id}`
- `POST /api/events`
- WebSocket: `ws://127.0.0.1:8000/ws/alerts`

## Notes

The UI intentionally uses only React + React DOM and native browser APIs. No charting, routing, HTTP, icon, or CSS framework has been added.

The dashboard is tolerant of common response shapes such as arrays, `{data: [...]}`, `{items: [...]}`, and `{results: [...]}`. If your exact FastAPI response field names differ, update the small `pick()` mappings in `src/utils/constants.js` or the affected page/component.

CORS must be enabled by the FastAPI backend for `http://localhost:5173` during development.

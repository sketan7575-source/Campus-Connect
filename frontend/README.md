# CampusConnect frontend

React + Vite frontend for the FastAPI service in `../backend`.

## Run locally

1. Start the backend from `../backend` with `uvicorn app.main:app --reload` (after installing `requirements.txt`).
2. In this folder, run `npm install` and then `npm run dev`.
3. Open the local URL printed by Vite. The frontend expects the API at `http://localhost:8000`.

Copy `.env.example` to `.env` to override `VITE_API_URL` or the development `VITE_USER_ID`. The default user ID matches the backend's seeded test student. Restart Vite after changing environment variables.

The app calls `GET /api/events`, `GET /api/events/{event_id}`, `POST /api/registrations`, and `GET /api/me/registrations`. It uses the backend's `X-User-Id` header for the current student.

# Feature F0.1: Monorepo Layout

Create `/backend` and `/frontend` per `gemini-plan.md`. Provide base scaffolds to compile and run.

## User Story
- US0.1 As a developer, I can run the entire stack locally with minimal setup.

## Tasks
- T0.1.1 Create `/backend` FastAPI skeleton and `/frontend` React + MUI skeleton.
- T0.1.2 Add Dockerfiles for backend/frontend; create `docker-compose.yml` for local orchestration.
- T0.1.3 Define `.env.example` for both services (CORS origin, Redis URL, rate limits, logging level).
- T0.1.4 Add top-level `README.md`.

## Definition of Done
- `docker compose up` builds and runs both services; health endpoints pass.



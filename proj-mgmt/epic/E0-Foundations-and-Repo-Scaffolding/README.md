# Epic E0: Foundations and Repo Scaffolding

Scope: establish repo structure, local orchestration, environment configuration, and developer documentation to enable end-to-end local runs.

References: `ARCH.md` (Epic E0), `gemini-plan.md`, `answers.md`.

## Features
- F0.1 Monorepo layout with `/backend` (FastAPI) and `/frontend` (React + MUI)
- F0.2 Developer docs and environment configuration

## User Stories
- US0.1 As a developer, I can clone, run `docker compose up`, and run the entire stack locally.
- US0.2 As a developer, I can read concise docs to configure GPU/CPU, env vars, and run tests.

## Acceptance Criteria
- Monorepo skeletons exist; services build and start via Docker Compose.
- Clear `.env.example` provided; README explains setup, run, lint, test.

## Status
- Not started



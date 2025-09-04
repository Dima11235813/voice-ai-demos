## Architecture and Work Breakdown (Epics → Features → User Stories → Tasks)

This plan operationalizes the architecture in `gemini-plan.md` and the decisions in `answers.md`. Scope targets a v1 demo where a user inputs English text (≤500 chars) and receives an MP3 (48kHz/192kbps) via `POST /api/v1/tts`, rendered by `microsoft/VibeVoice-1.5B` running in-process on GPU.

Constraints and guarantees:
- GPU-backed backend (T4/A10G), p95 ≤ 2s for ≤150 chars.
- English-only, default voice; no SSML; no streaming; zero data retention.
- Rate limit: 20 req/min/IP. Raw audio bytes, `Content-Type: audio/mpeg`.
- Structured JSON logging, log request latency. CORS restricted to frontend origin.
- In-memory request queue for GPU serialization; Redis result cache.
- Python 3.11 backend; Node 20 frontend; Dockerized; basic CI on PRs.

---

## Epic E0: Foundations and Repo Scaffolding

### Features
- F0.1 Monorepo layout with `/backend` and `/frontend` as per `gemini-plan.md`.
- F0.2 Developer docs (README, runbooks) and environment configuration via `.env`.

### User Stories
- US0.1 As a developer, I can clone, `docker compose up`, and run the entire stack locally.
- US0.2 As a developer, I can read concise docs to configure GPU/CPU, environment vars, and run tests.

### Tasks
- T0.1 Create `/backend` FastAPI skeleton; `/frontend` React + MUI skeleton; top-level `README.md`.
- T0.2 Add Dockerfiles for backend/frontend; add `docker-compose.yml` for local orchestration (CPU default; document GPU).
- T0.3 Define `.env.example` for both services (CORS origin, Redis URL, rate limits, logging level).
- T0.4 Write developer docs: local run, build, test, lint, common issues.

---

## Epic E1: Backend TTS API (FastAPI + VibeVoice)

### Features
- F1.1 REST endpoint `POST /api/v1/tts` returns raw MP3 bytes with `audio/mpeg`.
- F1.2 In-process model load of `microsoft/VibeVoice-1.5B` (PyTorch), GPU if available.
- F1.3 Input validation: English-only, plain text, ≤500 chars; reject empty.
- F1.4 Audio encoding: MP3 48kHz at 192kbps.
- F1.5 Standard JSON error contract `{ "error": { "code", "message" } }`.
- F1.6 Rate limiting: 20 req/min/IP.
- F1.7 CORS policy: only the configured frontend origin.
- F1.8 Zero-retention: do not log or persist input text.
- F1.9 Structured JSON logging with request latency metrics.
- F1.10 In-memory request queue to serialize GPU usage.
- F1.11 Redis result cache keyed by normalized text + voice options (empty for v1).
- F1.12 Config via env vars; startup health and warmup.

### User Stories
- US1.1 As a user, when I send a valid request, I receive a complete MP3 file in ≤2s p95 for short text.
- US1.2 As a user, if I exceed limits or send invalid input, I get a clear JSON error.
- US1.3 As an operator, I can see structured logs including request IDs and latency.

### Tasks
- T1.1 Project structure: `app/main.py`, `app/api/v1/endpoints/tts.py`, `app/services/tts_service.py`, `app/core/config.py`, models.
- T1.2 Implement Pydantic request/response models; validation rules; input normalization (whitespace, case folding) for caching.
- T1.3 Model loader: GPU device selection, single shared instance, warmup on startup.
- T1.4 TTS synthesis pipeline: text → waveform → MP3 at 48k/192k (use `ffmpeg`/`lame` or Python encoder libs). Document encoder dependency.
- T1.5 Endpoint handler returning raw bytes; set headers (`Content-Type: audio/mpeg`, cache-control: no-store).
- T1.6 Error handling middleware producing standardized JSON errors and codes.
- T1.7 Rate limiting middleware (e.g., SlowAPI) at 20 req/min/IP; include `Retry-After`.
- T1.8 CORS middleware restricted to `FRONTEND_ORIGIN` env.
- T1.9 Zero-retention enforcement: scrub input from logs; ensure no persistence.
- T1.10 Structured logging (JSON) with request ID correlation; measure and log latency.
- T1.11 In-memory queue/lock (asyncio `Semaphore(1)`) to serialize GPU-bound synthesis.
- T1.12 Redis cache integration with hashed key; TTL configuration; cache hit short-circuit to MP3 bytes.
- T1.13 Health endpoints (`/healthz`, `/readyz`); warmup routine; graceful startup/shutdown.
- T1.14 Unit tests for validation, errors, caching, and happy path (mock model and encoder).
- T1.15 Requirements file; `uvicorn` server config; prod settings.

---

## Epic E2: Frontend Web App (React + MUI)

### Features
- F2.1 Minimal single-page UI: header, text input (≤500 chars), generate button, audio player.
- F2.2 Download-then-play flow; tap-to-play UX for mobile autoplay restrictions.
- F2.3 Error and loading states; length/empty validation.
- F2.4 API service with timeout and cancellation; handles binary MP3 response.
- F2.5 Responsive layout with MUI; basic theming.

### User Stories
- US2.1 As a user, I can enter text, click Generate, and hear the resulting audio.
- US2.2 As a user, I see progress and clear errors when something goes wrong.
- US2.3 As a mobile user, the UI guides me to tap to enable playback.

### Tasks
- T2.1 Scaffold React app (Vite or CRA) with Node 20.
- T2.2 Build `TextInput.tsx`, `AudioPlayer.tsx`, `Header.tsx` components.
- T2.3 Implement `services/api.ts` to call `POST /api/v1/tts` and return a Blob.
- T2.4 Implement local validation (≤500 chars, non-empty), disable button while generating.
- T2.5 Implement tap-to-play handling and blob URL lifecycle for audio.
- T2.6 Error display and retry; basic telemetry (request duration surfaced to user as optional).
- T2.7 Basic styling with MUI; responsive layout.
- T2.8 E2E happy-path test against local backend via Docker Compose.

---

## Epic E3: DevOps and Deployment

### Features
- F3.1 Dockerize backend (Uvicorn) and frontend (static build) with production-ready images.
- F3.2 Local docker-compose for end-to-end, including Redis.
- F3.3 CI on GitHub Actions: lint and unit tests on PR.
- F3.4 Deployment to Cloud Run or AWS ECS (single service for backend; static hosting for frontend).

### User Stories
- US3.1 As a developer, my PRs are automatically validated by CI.
- US3.2 As a deployer, I can build images and deploy to the target environment with minimal manual steps.

### Tasks
- T3.1 Backend Dockerfile (multi-stage, slim base, `ffmpeg`/encoder packages installed).
- T3.2 Frontend Dockerfile (build then Nginx or static host).
- T3.3 Compose file with backend, frontend, and Redis; shared network; env injection.
- T3.4 GitHub Actions workflow: Python 3.11 lint/test; Node 20 lint/test; cache deps.
- T3.5 Deployment docs for Cloud Run/ECS, including GPU notes and env config.

---

## Epic E4: Security and Compliance

### Features
- F4.1 Public API for demo; no auth.
- F4.2 Strict CORS to frontend origin.
- F4.3 Zero-retention policy enforcement.
- F4.4 License validation for `microsoft/VibeVoice-1.5B`.

### User Stories
- US4.1 As a stakeholder, we only allow the intended web client to call the API from the browser.
- US4.2 As compliance, no user text is stored or logged.

### Tasks
- T4.1 CORS config: allow only `FRONTEND_ORIGIN`.
- T4.2 Scrub inputs from logs; privacy review checklist.
- T4.3 Complete and document licensing review; record decision in repo.

---

## Epic E5: Reliability and Performance

### Features
- F5.1 In-memory request queue/serialization for GPU.
- F5.2 Redis result caching with TTL.
- F5.3 Latency SLO tracking and logging.

### User Stories
- US5.1 As a user, the service remains responsive during bursts without dropped requests.
- US5.2 As an operator, I can observe latency and cache effectiveness.

### Tasks
- T5.1 Implement GPU serialization (semaphore) and ensure fairness.
- T5.2 Implement Redis cache with normalized-key hashing; add cache metrics in logs.
- T5.3 Add latency measurement and SLO logging; emit percentiles in logs or summarized on shutdown.

---

## Epic E6: Observability

### Features
- F6.1 Structured JSON logs across services.
- F6.2 Request ID correlation and per-request latency logging.

### User Stories
- US6.1 As an operator, I can trace a request end-to-end via a correlation ID.

### Tasks
- T6.1 Backend logging setup (JSON formatter, request ID middleware, latency log).
- T6.2 Frontend minimal event logging (console or structured) for local repro; optional.

---

## Epic E7: Testing and Quality

### Features
- F7.1 Unit tests for backend validation, caching, error handling (mock model).
- F7.2 Frontend component tests for input, loading, error states.
- F7.3 E2E happy-path test.

### User Stories
- US7.1 As a maintainer, I can merge with confidence that core flows work.

### Tasks
- T7.1 Backend pytest setup; tests for `tts_service`, endpoint, rate limit, cache path.
- T7.2 Frontend Jest/Vitest setup; tests for `TextInput`, `AudioPlayer`, and API service.
- T7.3 E2E script hitting local compose stack and verifying MP3 response headers and playability.

---

## Deliverables and Acceptance Criteria (from v1 definition)

- A user can enter up to 500 characters of English text, click Generate, and hear audio playback in the web UI.
- Backend returns complete MP3 bytes (`audio/mpeg`) with ≤2s p95 latency for ≤150 chars on the target GPU.
- Rate limiting, CORS, zero-retention, and JSON error responses are enforced.
- Dockerized services; CI runs lint and unit tests on PRs; structured JSON logging with latency.

---

## Assumptions and Decisions (Lead Engineer)

- Audio encoding will leverage `ffmpeg` (via system package) for reliable MP3 48k/192k output; container includes necessary codecs.
- Redis is the only external dependency for v1; no database.
- Local development defaults to CPU with clear docs; latency SLO applies to GPU environment.
- Frontend is built with Vite + React + MUI for speed and modern DX.
- Cloud target is Cloud Run or ECS; GPU enablement steps documented but may be exercised post-v1 if hardware access is constrained.

---

## Milestones (Suggested)

1. M1 Foundations (E0) — repo, compose, docs.
2. M2 Backend Core (E1: F1.1–F1.6) — endpoint, model, encoding, validation, errors, rate limit.
3. M3 Frontend Core (E2: F2.1–F2.4) — UI, API integration, playback.
4. M4 Reliability/Obs (E5/E6) — queue, caching, logging.
5. M5 DevOps/CI (E3) — Docker, compose, CI.
6. M6 Hardening (tests, security checks, licensing) — E4/E7.


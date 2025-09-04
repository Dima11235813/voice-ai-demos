# Epic E1: Backend TTS API (FastAPI + VibeVoice)

Scope: implement `POST /api/v1/tts` using `microsoft/VibeVoice-1.5B` (GPU preferred), MP3 48k/192k output, validation, rate limiting, structured logging, in-memory GPU serialization, and Redis result cache.

References: `ARCH.md` (Epic E1), `gemini-plan.md`, `answers.md`.

## Features
- F1.1 REST endpoint returning raw MP3 bytes with `audio/mpeg`.
- F1.2 In-process model load (PyTorch) with GPU selection and warmup.
- F1.3 Input validation: English-only, plain text, ≤500 chars.
- F1.4 Audio encoding to MP3 48kHz/192kbps.
- F1.5 Standard JSON error contract and error middleware.
- F1.6 Rate limiting: 20 req/min/IP.
- F1.7 CORS policy restricting to configured frontend origin.
- F1.8 Zero-retention policy (no input logging/persistence).
- F1.9 Structured JSON logging with request latency metrics.
- F1.10 In-memory request queue (GPU serialization).
- F1.11 Redis result cache keyed by normalized text + voice options (empty for v1).
- F1.12 Health endpoints and startup warmup.

## User Stories
- US1.1 As a user, valid requests return a complete MP3 in ≤2s p95 for ≤150 chars on target GPU.
- US1.2 As a user, invalid input yields clear JSON errors.
- US1.3 As an operator, I can observe structured logs with request IDs and latency.

## Acceptance Criteria
- Endpoint conforms to contract; headers set; no text logged; rate limits enforced; CORS restricted; cache works.

## Status
- Not started



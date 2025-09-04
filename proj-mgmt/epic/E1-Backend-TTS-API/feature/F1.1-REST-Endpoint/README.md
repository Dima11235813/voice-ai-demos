# Feature F1.1: REST Endpoint `POST /api/v1/tts`

Implement endpoint returning raw MP3 bytes with `Content-Type: audio/mpeg`.

## User Stories
- US1.1 As a user, valid requests return a complete MP3.

## Tasks
- T1.1.1 Create FastAPI router `app/api/v1/endpoints/tts.py` and wire to `app/main.py`.
- T1.1.2 Pydantic request model `{ text: string, voice_options: {} }` (voice_options reserved).
- T1.1.3 Integrate with `tts_service.generate(text)` returning MP3 bytes.
- T1.1.4 Set headers: `Content-Type: audio/mpeg`, `Cache-Control: no-store`.
- T1.1.5 Add happy-path unit test for 200 + header + non-empty body.

## DoD
- Endpoint available and tested; returns MP3 bytes from service.



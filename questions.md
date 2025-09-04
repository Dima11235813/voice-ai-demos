### Clarifying questions on `gemini-plan.md`

- **Model and inference**
  - Will `microsoft/VibeVoice-1.5B` run locally via PyTorch in-process, or via a model server (e.g., TGI, vLLM, Triton)?
  - What GPU/CPU target do we have (e.g., A10/A100 vs CPU-only)? Any latency SLO for short inputs (e.g., ≤1.5s)?
  - Are multilingual inputs required? Any specific voices/accents we must support initially?
  - Do we need SSML support, or plain text only? Any max input length?

- **Audio output**
  - Preferred output format and sample rate (e.g., MP3 48kHz vs WAV 16-bit 22.05kHz)?
  - Do we need streaming audio (chunked/HTTP range) for lower latency playback, or is a single binary response fine?
  - Should we normalize loudness to LUFS and include simple noise gate/limiter?

- **API design**
  - Should `POST /api/v1/tts` return raw audio bytes, a pre-signed URL, or server-sent chunks?
  - What should the `voice_options` schema contain (speaker id, style, speed, pitch, language)? Any defaults?
  - Error contract: standardized JSON error shape and codes? Do we need retry semantics or idempotency keys?
  - Any rate limits needed per IP/API key?

- **Frontend**
  - React or Vue? Tailwind or MUI? Any design system to match?
  - Is Redux/Vuex necessary for v1, or can we keep state local/query-based?
  - Browser support targets (especially Safari iOS autoplay restrictions)? Need a “tap to enable audio” flow?
  - Should we support progressive playback while generating?

- **DevOps and deployment**
  - Target environment (Docker Desktop only, or Cloud Run/ECS/Kubernetes)? Build cache/base images preferences?
  - Python and Node versions to standardize on?
  - Do we need CI for lint/test/build on PRs, and image scanning/signing?
  - Observability requirements: structured logging, metrics, traces, and which backend (e.g., OpenTelemetry + OTLP, Cloud logs)?

- **Security and compliance**
  - Auth required for the API (API keys, OAuth, or none for demo)?
  - CORS policy for the frontend origin(s)?
  - Any data retention constraints or PII handling policies for text inputs?

- **Reliability and scalability**
  - Expected concurrency and daily usage? Need a request queue or warm pool for the model?
  - Should we add a result cache keyed by normalized text+voice options?

- **Project logistics**
  - Acceptance criteria for v1 (happy path, basic errors, minimal UI)?
  - Timeline and priority between streaming, SSML, and multiple voices?

- **Licensing**
  - Any licensing constraints for `microsoft/VibeVoice-1.5B` use/distribution we should validate?

- **Fallbacks**
  - Should we implement a fallback TTS provider for outages (e.g., Azure TTS) behind a feature flag?
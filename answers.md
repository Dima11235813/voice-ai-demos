Team,

Here are the final decisions on the clarifying questions for the Vibe Voice TTS demo project. This document will serve as our guide for v1 development. Let's build something great. 🚀

---

### ## Model and Inference

* **Execution:** The `microsoft/VibeVoice-1.5B` model will run **in-process within the Python backend** using PyTorch. We will not use a separate model server for v1 to keep the architecture simple.
* **Hardware & Latency:** We will target a cloud-based **T4 or A10G GPU**. CPU-only is not viable. Our Service Level Objective (SLO) is a **p95 latency of ≤ 2 seconds** for inputs under 150 characters.
* **Language & Voice:** For v1, we will support **English-only** inputs using the model's default voice.
* **Input Format:** We will support **plain text only**. The maximum input length is capped at **500 characters**. SSML support is deferred to a future version.

---

### ## Audio Output

* **Format:** The audio output will be **MP3 at 48kHz and 192kbps bitrate**. This provides a good balance of quality and compression.
* **Delivery:** We will use a **single binary response**. The API will return the complete audio file in one go. Streaming audio is a post-v1 feature.
* **Post-Processing:** Loudness normalization and other audio post-processing are **out of scope for v1**.

---

### ## API Design

* **Response:** The `POST /api/v1/tts` endpoint will return the **raw audio bytes** with the `Content-Type` header set to `audio/mpeg`.
* **Voice Options:** The `voice_options` object in the request body will be an **empty object (`{}`) for v1**. We will design the backend service to accommodate future options like `speaker_id` and `speed`.
* **Error Handling:** We will use a standardized JSON error format: `{ "error": { "code": "error_code", "message": "A human-readable error description." } }`.
* **Rate Limiting:** We will implement a rate limit of **20 requests per IP address per minute** to prevent abuse.

---

### ## Frontend

* **Tech Stack:** We will use **React** and the **Material-UI (MUI)** component library to accelerate development with a polished look.
* **State Management:** We will **not** use a global state management library like Redux for v1. Local component state (`useState`, etc.) is sufficient.
* **Browser Support:** We will target modern evergreen browsers. A **"tap to play" UI element is required** to handle audio autoplay restrictions, especially on mobile browsers like Safari iOS.
* **Playback:** Playback will begin only after the full audio file is downloaded. Progressive playback is not in scope for v1.

---

### ## DevOps and Deployment

* **Environment:** Our target deployment environment is a container-based service like **Google Cloud Run or AWS ECS**. We will standardize on **Docker** for local development.
* **Versions:** We will standardize on **Python 3.11** for the backend and **Node.js 20.x** for the frontend.
* **CI/CD:** A basic CI pipeline using **GitHub Actions is required**. It must run linting and unit tests on all pull requests.
* **Observability:** We will implement **structured JSON logging** for all services. Metrics and tracing are deferred, but we must log request latency.

---

### ## Security and Compliance

* **Authentication:** The API will be **public, with no authentication** for this demo.
* **CORS:** The backend will be configured with a CORS policy that allows requests **only from our specific frontend domain**.
* **Data Handling:** We will have a strict **zero-retention policy**. User-submitted text must **not be logged or stored** in any way; it will be processed in-memory only.

---

### ## Reliability and Scalability

* **Concurrency:** We will implement a simple **in-memory request queue** in the backend to serialize requests to the GPU, preventing dropped requests under load.
* **Caching:** We will implement a **result cache using Redis**. The cache key will be a hash of the normalized input text and selected voice options.

---

### ## Project Logistics

* **v1 Acceptance Criteria:** The project is considered complete when a user can enter up to 500 characters of English text into the web UI, click "Generate," and hear the resulting audio played back. The core happy path must be functional and stable.
* **Priorities Post-v1:** Our feature priority after launch is: **1. Support for multiple voices**, **2. Streaming audio**, **3. SSML support**.

---

### ## Licensing

* **Action Item:** The project lead must **validate the license for `microsoft/VibeVoice-1.5B`** to ensure our use case is compliant before any code is deployed to production. This is a gating item.

---

### ## Fallbacks

* A fallback TTS provider is **out of scope for v1**. We will rely solely on Vibe Voice.
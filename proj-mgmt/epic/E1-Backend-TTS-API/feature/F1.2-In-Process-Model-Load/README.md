# Feature F1.2: In-Process Model Load (PyTorch)

Load `microsoft/VibeVoice-1.5B` into memory with GPU selection and warmup.

## User Stories
- US1.1 As a user, I get fast responses due to a warmed model on GPU.

## Tasks
- T1.2.1 Implement model loader singleton with device selection (CUDA if available, else CPU).
- T1.2.2 Add startup warmup to pre-initialize kernels and caches.
- T1.2.3 Expose inference function for text → waveform.
- T1.2.4 Add unit tests with model mocked to avoid heavy load in CI.

## DoD
- Model loads once, reused across requests; warmup runs at startup.



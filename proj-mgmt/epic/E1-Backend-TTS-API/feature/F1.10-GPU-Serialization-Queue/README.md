# Feature F1.10: GPU Serialization (In-Memory Queue)

Serialize TTS requests to avoid GPU contention.

## Tasks
- T1.10.1 Implement asyncio `Semaphore(1)` guarding the synthesis section.
- T1.10.2 Add timeout and cancellation handling; report queue wait vs compute time in logs.
- T1.10.3 Load test locally to verify stability under burst.

## DoD
- Only one synthesis uses GPU at a time; logs include queue_wait_ms and synth_ms.



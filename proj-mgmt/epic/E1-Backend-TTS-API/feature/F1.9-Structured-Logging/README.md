# Feature F1.9: Structured JSON Logging

Emit structured logs with correlation IDs and latency.

## Tasks
- T1.9.1 Configure JSON formatter and request ID middleware.
- T1.9.2 Log request lifecycle events with latency and cache hit/miss.
- T1.9.3 Unit tests/assertions on log shape (snapshot tests acceptable).

## DoD
- Logs are JSON and include request_id, path, status, duration_ms, cache_status.



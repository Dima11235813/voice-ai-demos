# Feature F1.8: Zero-Retention Policy

Ensure user text is processed in-memory only and never logged or stored.

## Tasks
- T1.8.1 Scrub request bodies from logs; log metadata only (request ID, latency).
- T1.8.2 Verify no text is written to disk, cache keys hash normalized text.
- T1.8.3 Add privacy checklist and tests (search logs, validate keys are hashes).

## DoD
- No plaintext user input in logs or storage; cache keys are non-reversible hashes.



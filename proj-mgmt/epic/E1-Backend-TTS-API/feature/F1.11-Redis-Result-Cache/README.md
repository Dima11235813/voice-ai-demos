# Feature F1.11: Redis Result Cache

Cache MP3 results keyed by normalized text + voice options (v1: empty object).

## Tasks
- T1.11.1 Add Redis client and configuration; define TTL env var.
- T1.11.2 Implement normalized text hashing (e.g., SHA-256 of lowercased/trimmed text + options JSON).
- T1.11.3 Cache check before synthesis; store after synthesis; include cache hit/miss in logs.
- T1.11.4 Unit tests for key generation and cache path.

## DoD
- Cache reduces repeated requests latency; correctness validated by tests.



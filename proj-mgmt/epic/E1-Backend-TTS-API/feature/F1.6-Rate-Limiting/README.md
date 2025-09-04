# Feature F1.6: Rate Limiting (20 req/min/IP)

Throttle abusive traffic and protect GPU.

## User Stories
- US1.2 As a user, I receive a clear rate limit error when exceeding limits.

## Tasks
- T1.6.1 Integrate SlowAPI or equivalent for 20 req/min/IP.
- T1.6.2 Return `429` with error code `rate_limited` and `Retry-After` header.
- T1.6.3 Unit tests for limit boundaries.

## DoD
- Exceeding limit reliably produces 429 with correct headers.



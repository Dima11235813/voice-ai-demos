# Feature F1.5: Error Handling (Standard JSON Contract)

Provide consistent error responses.

## User Stories
- US1.2 As a user, I get clear JSON errors on invalid input or failures.

## Tasks
- T1.5.1 Implement exception handlers/middleware returning `{ "error": { "code", "message" } }`.
- T1.5.2 Define error codes for validation_error, rate_limited, internal_error.
- T1.5.3 Unit tests for representative errors.

## DoD
- Error responses match contract across endpoints.



# Feature F1.3: Validation and Limits

Validate: English-only, plain text, ≤500 characters; reject empty input.

## User Stories
- US1.2 As a user, invalid input yields clear JSON errors.

## Tasks
- T1.3.1 Add Pydantic validators for length and non-empty checks.
- T1.3.2 Add simple English heuristic (ASCII + common punctuation; document limitation).
- T1.3.3 Return standardized error codes/messages on violation.
- T1.3.4 Unit tests for boundary cases (0, 1, 500, 501 chars; non-English script).

## DoD
- Requests outside limits are rejected with consistent JSON errors.



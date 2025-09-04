# Feature F1.7: CORS Policy (Frontend Origin Only)

Restrict browser access to the configured frontend origin.

## Tasks
- T1.7.1 Configure CORS middleware to allow only `FRONTEND_ORIGIN` env.
- T1.7.2 Verify with browser preflight and invalid origin tests.

## DoD
- Only the configured origin passes preflight; others rejected.



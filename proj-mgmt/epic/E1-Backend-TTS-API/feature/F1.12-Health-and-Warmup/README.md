# Feature F1.12: Health Endpoints and Warmup

Expose `/healthz` and `/readyz`, and run model warmup on startup.

## Tasks
- T1.12.1 Implement `/healthz` (process alive) and `/readyz` (model initialized, Redis reachable).
- T1.12.2 Execute warmup inference on startup; guard with env to skip in tests.
- T1.12.3 Add startup/shutdown hooks for graceful resource handling.

## DoD
- Health endpoints reflect service state; warmup reduces first-request latency.



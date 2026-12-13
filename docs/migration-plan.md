# Incremental migration plan

## Phase 0 – Foundation
- [x] Create dedicated rebuild branch.
- [ ] Add isolated frontend/backend scaffold.
- [ ] Add local SQLite and health check.
- [ ] Add setup docs and a basic test.
- [ ] Run locally on Windows.

## Phase 1 – Read-only compatibility
Inspect real local files without modifying them. Document CSV columns, JSON shapes, SQLite schema, units, date conventions and coverage. Build read-only adapters and comparison reports.

## Phase 2 – Performance
Implement Garmin activity and daily metric models, idempotent import and sync-run tracking. Compare representative date ranges with the legacy dashboard.

## Phase 3 – Product modules
Migrate nutrition, Strong workouts, finance, habits/challenges and historical trends one at a time. Each gets models, services, API schemas, UI and tests.

## Phase 4 – Intelligence
Implement deterministic calculations first. Store source records, time window and generation metadata with each insight. Add optional AI explanations only after reliable data access exists.

## Phase 5 – Cutover
Run side-by-side acceptance tests; verify export, backup and restore. Add authentication before remote access. Switch only after explicit acceptance and retain rollback to legacy.

A feature is not migrated just because its screen looks similar: data, calculations, edge cases, persistence and interactions must be verified.

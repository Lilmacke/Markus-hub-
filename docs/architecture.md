# Architecture

## Goals
- Preserve the existing application until the replacement passes comparison and acceptance tests.
- Run locally at no hosting cost.
- Separate UI, API, integrations, persistence, analytics and AI.
- Make imports repeatable, traceable and reversible.
- Keep secrets and personal runtime data out of Git.

## Flow
```text
Garmin / Finance / Strong / Nutrition / Manual inputs
       -> Integration adapters (validate, normalize, deduplicate)
       -> Application services and deterministic analytics
       -> SQLite via SQLAlchemy
       -> FastAPI /api/v1
       -> React + TypeScript
       -> Optional AI explanations grounded in verified data
```

## Technology
- React + TypeScript + Vite: modular UI and fast local development.
- Python + FastAPI + Pydantic: API and integration ecosystem.
- SQLite + SQLAlchemy: sufficient for a personal single-user local app; Alembic when schema evolution begins.
- pytest: backend tests; frontend type-check/build.
- Scheduling begins as an explicit sync command. Add a scheduler only after sync locking and failure handling exist.
- Deterministic calculations first; AI explains results and must not invent missing measurements.

## Data rules
- Preserve source IDs, timestamps, units and import provenance.
- Store timestamps consistently; retain source-local dates where relevant.
- Imports must be idempotent.
- Back up before import or schema changes.
- Never alter legacy runtime files during migration.

## Security
- Bind development services to loopback by default.
- Never expose the development server publicly.
- Keep API keys, Garmin credentials, tokens, exports, databases and logs out of Git.
- Add authentication and CSRF protections before remote access or write endpoints.

## Initial scope
The scaffold only proves the frontend/backend/database connection. It does not connect Garmin, financial APIs, AI providers or import personal data. No cloud hosting, Docker or paid services are required.

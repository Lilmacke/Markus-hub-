# Garmin Hub → Everything Hub

The existing Garmin Hub remains intact while a new modular, local-first platform is developed on `feature/everything-hub`.

- Legacy application: `hub.py`, `server.py` (unchanged).
- New platform: `platform/`.
- Architecture and migration notes: `docs/`.

The first milestone is an isolated React + TypeScript frontend, FastAPI backend and local SQLite database. No personal data is imported and no external integrations are called yet. See [platform/README.md](platform/README.md).

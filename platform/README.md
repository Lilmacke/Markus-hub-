# Everything Hub – local development

This is a separate scaffold. It does not read or modify legacy `hub.py` / `server.py` data.

Requirements: Python 3.11+, Node.js 20.19+ or 22.12+, npm.

## Backend (PowerShell)
```powershell
cd platform/backend
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn app.main:app --reload
```
API: http://127.0.0.1:8000 ; docs: http://127.0.0.1:8000/docs

## Frontend (second terminal)
```powershell
cd platform/frontend
npm install
npm run dev
```
Open the URL printed by Vite (normally http://127.0.0.1:5173).

## Tests
```powershell
cd platform/backend
.\.venv\Scripts\Activate.ps1
pytest
```

The initial dashboard is a shell and shows no fabricated personal metrics. Database, virtualenv, node_modules, .env and logs are ignored by Git.

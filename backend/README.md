## Backend (FastAPI)

### Prerequisites
- Python 3.10+
- Windows: PowerShell or Git Bash

### Setup
- PowerShell:
  - `python -m venv .venv; .\.venv\Scripts\Activate.ps1`
- Git Bash:
  - `python -m venv .venv && source .venv/Scripts/activate`
- Install deps: `pip install -r requirements.txt`

### Run (dev)
`python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000`

- Health: http://127.0.0.1:8000/healthz
- Docs: http://127.0.0.1:8000/docs
- Root: http://127.0.0.1:8000/

### Structure
- `app/main.py` — FastAPI app entrypoint

### Testing
- TBD (to be added in a later task)

### Troubleshooting
- Port in use: change `--port`
- Venv not activating: ensure you’re using the correct shell path (`Scripts/activate`)
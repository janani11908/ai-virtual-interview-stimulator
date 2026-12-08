# AI Virtual Interview Simulator

This repository contains the FastAPI, SQLAlchemy, PostgreSQL, JWT authentication,
and rule-based NLP backend for an AI virtual interview practice application.

Frontend development is intentionally postponed until backend approval.

## Backend

See [backend/README.md](backend/README.md) for installation, migration,
test, and startup instructions.

To start the API from the repository root after installing dependencies and
configuring `backend/.env`, run:

```powershell
python -m uvicorn app.main:app --app-dir backend --reload
```

Alternatively, change to `backend` first and run
`python -m uvicorn app.main:app --reload`.
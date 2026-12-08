# AI Virtual Interview Simulator - Backend

This backend provides authentication, interview sessions, rule-based NLP evaluation,
PostgreSQL persistence, and Swagger API documentation.

## Requirements

- Python 3.11+
- PostgreSQL

## Installation

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `.env` and set a real PostgreSQL `DATABASE_URL` and `SECRET_KEY`.

## Database migrations

Create the PostgreSQL databases, then run:

```powershell
alembic upgrade head
```

## Start the API

```powershell
python -m uvicorn app.main:app --reload
```

Swagger UI: `http://127.0.0.1:8000/docs`

## Run tests

```powershell
pytest -q
```

Tests use an isolated in-memory SQLite database unless a test runner explicitly
overrides database dependencies. Real test or production PostgreSQL data is never
modified by these tests.

## NLP limitations

The implementation is a rule-based keyword and TF-IDF/cosine-similarity system.
It does not provide semantic understanding, factual verification, or guaranteed
answer correctness. TF-IDF similarity measures lexical overlap and can miss
equivalent wording or reward keyword-heavy text.

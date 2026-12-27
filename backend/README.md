# Team Builder Backend

FastAPI backend for the Team Builder project. This service is independent from the
Next.js frontend and currently exposes only a health check endpoint.

## Tech Stack

- Python
- FastAPI
- Uvicorn
- pydantic-settings

Planned integrations (not implemented yet): Supabase PostgreSQL, Supabase Auth,
pgvector, Sentence Transformers, and Scikit-learn.

## Project Structure

```text
backend/
    app/
        __init__.py
        main.py              # FastAPI app setup, CORS, and router registration
        core/
            __init__.py
            config.py        # Environment settings via pydantic-settings
        routes/
            __init__.py
            health.py        # GET /api/health
        schemas/
            __init__.py      # Pydantic request/response models (empty for now)
        services/
            __init__.py      # Business logic services (empty for now)
        database/
            __init__.py      # Database helpers (empty for now)
    requirements.txt
    .env.example
    .gitignore
    README.md
```

## Requirements

- Windows 10 or 11
- Python 3.10 or newer (tested with Python 3.14)
- PowerShell (recommended) or Command Prompt

## Setup on Windows (PowerShell)

Open PowerShell and go to the backend folder:

```powershell
cd backend
```

Create a virtual environment:

```powershell
python -m venv .venv
```

Activate the virtual environment:

```powershell
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks the activation script, run this once for the current user
and then try activating again:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Install dependencies:

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

Create your local environment file:

```powershell
Copy-Item .env.example .env
```

Edit `.env` if you need different settings. Never commit `.env`.

## Run the API

From the `backend` folder with the virtual environment active:

```powershell
uvicorn app.main:app --reload --port 8000
```

The API will be available at:

- Health check: http://localhost:8000/api/health
- Interactive docs: http://localhost:8000/docs
- OpenAPI schema: http://localhost:8000/openapi.json

## Verify the Health Endpoint

Open a second terminal and run:

```powershell
Invoke-RestMethod http://localhost:8000/api/health
```

Expected response:

```json
{
  "status": "healthy",
  "application": "Team Builder API"
}
```

Or with `curl`:

```powershell
curl.exe http://localhost:8000/api/health
```

## Environment Variables

| Variable       | Default                                             | Description                              |
| -------------- | --------------------------------------------------- | ---------------------------------------- |
| `APP_NAME`     | `Team Builder API`                                  | Application name returned by the health check |
| `APP_VERSION`  | `0.1.0`                                             | Application version shown in the API docs |
| `DEBUG`        | `false`                                             | Enable FastAPI debug mode                |
| `CORS_ORIGINS` | `http://localhost:3000,http://127.0.0.1:3000`       | Comma-separated allowed frontend origins |

The frontend is expected to run on `http://localhost:3000` (Next.js default).

## Command Prompt Alternative

If you prefer Command Prompt:

```bat
cd backend
python -m venv .venv
.venv\Scripts\activate.bat
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

## Run Tests (Windows PowerShell)

From the `backend` folder with the virtual environment active:

```powershell
pytest -v
pytest --cov=app --cov-report=term-missing
```

Tests use FastAPI's in-process `TestClient` and an isolated configuration, so no
running server, database, or Supabase project is needed.

## Notes

- No database connection, authentication, or secrets are configured yet.
- Database and auth will be added in later modules using Supabase, JWT verification,
  and Row Level Security.

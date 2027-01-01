# Eyomer Hotel API

## Local setup

Use Python 3.11 or later.

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/macOS: source .venv/bin/activate
pip install -r backend/requirements.txt
alembic -c backend/alembic.ini upgrade head
uvicorn app.main:app --reload --app-dir backend
```

The default SQLite database is `backend/eyomer.db`. Set `DATABASE_URL` to use another database. For PostgreSQL:

```text
postgresql+psycopg://user:password@localhost:5432/eyomer
```

## Endpoints

- `GET /api/health`
- `POST /api/reservations`

Reservation requests are saved with `pending` status. A successful API response means the request was received, not that a room is reserved or confirmed.

## Database lifecycle

Schema creation is managed by Alembic. The API does not create tables during application startup. Apply migrations before starting the service, and inspect the current revision with:

```bash
alembic -c backend/alembic.ini current
```

## Current limitations

- The public API does not expose staff reservation listing or status changes. Those endpoints must be added together with authenticated, role-enforced staff access.
- Room inventory and overlapping confirmed-stay protection are not yet implemented. A pending request is not an availability guarantee.
- Configure production CORS origins explicitly before deployment.

# Eyomer Hotel API

## Local setup

Use Python 3.11 or later.

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --app-dir backend
```

The default local database is SQLite at `backend/eyomer.db`. Set `DATABASE_URL` to a PostgreSQL SQLAlchemy URL for a PostgreSQL deployment, for example:

```text
postgresql+psycopg://user:password@localhost:5432/eyomer
```

## Endpoints

- `GET /api/health`
- `POST /api/reservations`

Reservation requests are saved with `pending` status. A successful API response means the request was received, not that a room is reserved or confirmed.

## Current limitations

- The public API does not expose staff reservation listing or status changes. Those endpoints must be added together with authenticated, role-enforced staff access.
- Room inventory and overlapping confirmed-stay protection are not yet implemented. A pending request is not an availability guarantee.
- The current startup table creation is for development only. Production deployment must use versioned database migrations.
- Configure production CORS origins explicitly before deployment.

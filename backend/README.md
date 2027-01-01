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
- `GET /api/public/google-business`
- `POST /api/reservations`

Reservation requests are saved with `pending` status. A successful API response means the request was received, not that a room is reserved or confirmed.

## Database lifecycle

Schema creation is managed by Alembic. The API does not create tables during application startup. Apply migrations before starting the service, and inspect the current revision with:

```bash
alembic -c backend/alembic.ini current
```

## Room inventory and confirmation

Room counts are stored in the `room_inventory` table and are intentionally not seeded with assumed hotel room counts. Configure verified room totals before enabling staff confirmations. The capacity service locks the relevant inventory row on databases that support row-level locking and checks peak concurrent confirmed stays. Pending requests do not consume inventory and are not availability guarantees.

Staff-facing inventory management and reservation confirmation endpoints will be added with authenticated role enforcement in the administration phase.

## Current limitations

- The public API does not expose staff reservation listing or status changes.
- Capacity validation is a backend service for use by the future staff confirmation workflow; the public request endpoint does not claim availability.
- Configure production CORS origins explicitly before deployment.

## Google Business Profile

Set `GOOGLE_PLACES_API_KEY` in the backend environment to enable live Google rating, review-count, address, and phone updates. The public endpoint caches successful Places API responses for 15 minutes. Without a key, it returns a clearly labelled verified Google Maps snapshot. See `docs/GOOGLE-PLACES.md` for setup and key restrictions.

# Reservation workflow

## Guest-facing request form

The public website collects:

- Guest name, email and phone number
- Preferred room category
- Check-in and check-out dates
- Arrival time
- Adult and child counts
- Airport transfer enquiry
- Additional guest notes

The form validates required fields and date order in the browser. When `VITE_API_BASE_URL` is configured, it submits the request to the FastAPI service. Without an API URL, it prepares a structured email to the hotel's reservations address as a temporary fallback.

## Current API behaviour

The FastAPI service validates request data on the server and stores accepted requests with a unique reference and `pending` status. A successful response means the request was received, not that a room is reserved or confirmed.

Run the API locally from the repository root:

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# Linux/macOS: source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn app.main:app --reload --app-dir backend
```

Set `VITE_API_BASE_URL=http://localhost:8000` in the frontend environment to use the API. Configure `DATABASE_URL` and `CORS_ORIGINS` for the target environment.

## Remaining reservation work

- Add versioned Alembic migrations and production database lifecycle management.
- Add room inventory configuration and database-safe overlapping confirmed-stay protection.
- Provide a staff review queue and status transitions, protected by the role-based access control delivered in the administration phase.
- Add an audit trail and notifications to guests and staff.
- Add API integration tests, rate limiting, spam controls and operational monitoring.

No reservation should be presented as confirmed until an authorized hotel staff member confirms it. No payment is requested or collected.

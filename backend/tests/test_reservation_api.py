from datetime import date, timedelta

from fastapi.testclient import TestClient
from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db
from app.main import app
from app.models import ReservationEvent


def test_reservation_endpoint_persists_pending_request_and_audit_event() -> None:
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    testing_sessions = sessionmaker(bind=engine, autoflush=False, autocommit=False)
    Base.metadata.create_all(bind=engine)

    def override_get_db():
        db = testing_sessions()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db
    try:
        with TestClient(app) as client:
            today = date.today()
            response = client.post(
                "/api/reservations",
                json={
                    "guest_name": "Integration Guest",
                    "email": "integration@example.com",
                    "phone": "+251911000000",
                    "room_type": "Standard Room",
                    "check_in": (today + timedelta(days=8)).isoformat(),
                    "check_out": (today + timedelta(days=10)).isoformat(),
                    "adults": 2,
                    "children": 0,
                    "airport_transfer": False,
                },
            )
        assert response.status_code == 201
        payload = response.json()
        assert payload["reference"]
        assert payload["status"] == "pending"
        assert payload["check_in"] == (today + timedelta(days=8)).isoformat()

        with testing_sessions() as db:
            event = db.scalar(select(ReservationEvent))
            assert event is not None
            assert event.event_type == "reservation.requested"
            assert event.actor_type == "guest"
            assert event.details["status"] == "pending"
    finally:
        app.dependency_overrides.pop(get_db, None)
        Base.metadata.drop_all(bind=engine)
        engine.dispose()

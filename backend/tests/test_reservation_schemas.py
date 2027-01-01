from datetime import date, timedelta

import pytest
from pydantic import ValidationError

from app.schemas import ReservationCreate


def valid_payload() -> dict:
    today = date.today()
    return {
        "guest_name": "Test Guest",
        "email": "guest@example.com",
        "phone": "+251911000000",
        "room_type": "Standard Room",
        "check_in": today + timedelta(days=10),
        "check_out": today + timedelta(days=12),
        "adults": 2,
        "children": 0,
        "airport_transfer": False,
    }


def test_reservation_payload_accepts_valid_request() -> None:
    reservation = ReservationCreate(**valid_payload())
    assert reservation.guest_name == "Test Guest"
    assert reservation.room_type == "Standard Room"


def test_reservation_payload_rejects_checkout_before_checkin() -> None:
    payload = valid_payload()
    payload["check_out"] = payload["check_in"]
    with pytest.raises(ValidationError):
        ReservationCreate(**payload)


def test_reservation_payload_rejects_past_checkin() -> None:
    payload = valid_payload()
    payload["check_in"] = date.today() - timedelta(days=1)
    with pytest.raises(ValidationError):
        ReservationCreate(**payload)


def test_reservation_payload_rejects_unknown_room_type() -> None:
    payload = valid_payload()
    payload["room_type"] = "Presidential Suite"
    with pytest.raises(ValidationError):
        ReservationCreate(**payload)


def test_reservation_payload_rejects_invalid_guest_counts() -> None:
    payload = valid_payload()
    payload["adults"] = 0
    with pytest.raises(ValidationError):
        ReservationCreate(**payload)

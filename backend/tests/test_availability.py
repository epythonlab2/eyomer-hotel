from datetime import date, timedelta

import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app.availability import RoomUnavailableError, ensure_room_capacity
from app.database import Base
from app.models import Reservation, RoomInventory


@pytest.fixture
def db_session():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(bind=engine)
    with Session(engine) as session:
        yield session
    Base.metadata.drop_all(bind=engine)
    engine.dispose()


def add_inventory(db: Session, total_rooms: int = 1) -> None:
    db.add(RoomInventory(room_type="Standard Room", total_rooms=total_rooms))
    db.commit()


def add_stay(db: Session, start: date, end: date, status: str = "confirmed") -> None:
    db.add(
        Reservation(
            reference=f"REF{start.day:02d}{end.day:02d}{status[:2]}",
            guest_name="Existing Guest",
            email="existing@example.com",
            phone="+251911000000",
            room_type="Standard Room",
            check_in=start,
            check_out=end,
            adults=1,
            children=0,
            airport_transfer=False,
            status=status,
        )
    )
    db.commit()


def test_capacity_allows_non_overlapping_stays(db_session: Session) -> None:
    today = date.today()
    add_inventory(db_session)
    add_stay(db_session, today + timedelta(days=2), today + timedelta(days=4))

    ensure_room_capacity(
        db_session,
        room_type="Standard Room",
        check_in=today + timedelta(days=4),
        check_out=today + timedelta(days=6),
    )


def test_capacity_rejects_overlapping_confirmed_stay(db_session: Session) -> None:
    today = date.today()
    add_inventory(db_session)
    add_stay(db_session, today + timedelta(days=2), today + timedelta(days=5))

    with pytest.raises(RoomUnavailableError):
        ensure_room_capacity(
            db_session,
            room_type="Standard Room",
            check_in=today + timedelta(days=4),
            check_out=today + timedelta(days=6),
        )


def test_capacity_counts_peak_concurrent_stays_not_all_overlaps(db_session: Session) -> None:
    today = date.today()
    add_inventory(db_session, total_rooms=2)
    add_stay(db_session, today + timedelta(days=2), today + timedelta(days=4))
    add_stay(db_session, today + timedelta(days=4), today + timedelta(days=6))

    ensure_room_capacity(
        db_session,
        room_type="Standard Room",
        check_in=today + timedelta(days=2),
        check_out=today + timedelta(days=6),
    )


def test_pending_requests_do_not_consume_confirmed_inventory(db_session: Session) -> None:
    today = date.today()
    add_inventory(db_session)
    add_stay(db_session, today + timedelta(days=2), today + timedelta(days=5), status="pending")

    ensure_room_capacity(
        db_session,
        room_type="Standard Room",
        check_in=today + timedelta(days=3),
        check_out=today + timedelta(days=4),
    )


def test_missing_inventory_is_not_treated_as_available(db_session: Session) -> None:
    today = date.today()
    with pytest.raises(RoomUnavailableError):
        ensure_room_capacity(
            db_session,
            room_type="Standard Room",
            check_in=today + timedelta(days=3),
            check_out=today + timedelta(days=4),
        )

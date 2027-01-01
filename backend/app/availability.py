from datetime import date, timedelta

from sqlalchemy import select
from sqlalchemy.orm import Session

from .models import Reservation, RoomInventory


class RoomUnavailableError(Exception):
    """Raised when configured room inventory cannot accommodate a stay."""


def ensure_room_capacity(
    db: Session,
    *,
    room_type: str,
    check_in: date,
    check_out: date,
    exclude_reservation_id: int | None = None,
) -> None:
    """Validate capacity before a request is confirmed.

    The inventory row is locked so concurrent confirmations for the same room
    category serialize on databases that support SELECT FOR UPDATE (including
    PostgreSQL). Pending and cancelled requests do not consume room capacity.
    """
    inventory = db.scalar(
        select(RoomInventory)
        .where(RoomInventory.room_type == room_type)
        .with_for_update()
    )
    if inventory is None or not inventory.is_active or inventory.total_rooms < 1:
        raise RoomUnavailableError("Room inventory is not configured or unavailable.")

    query = select(Reservation).where(
        Reservation.room_type == room_type,
        Reservation.status == "confirmed",
        Reservation.check_in < check_out,
        Reservation.check_out > check_in,
    )
    if exclude_reservation_id is not None:
        query = query.where(Reservation.id != exclude_reservation_id)

    overlapping = db.scalars(query).all()
    events: dict[date, int] = {check_in: 1, check_out: -1}
    for reservation in overlapping:
        start = max(check_in, reservation.check_in)
        end = min(check_out, reservation.check_out)
        events[start] = events.get(start, 0) + 1
        events[end] = events.get(end, 0) - 1

    occupied = 0
    for day in sorted(events):
        occupied += events[day]
        if day < check_out and occupied > inventory.total_rooms:
            raise RoomUnavailableError("No room is available for the requested dates.")

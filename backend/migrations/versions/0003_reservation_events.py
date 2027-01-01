"""Add reservation audit events.

Revision ID: 0003_reservation_events
Revises: 0002_add_room_inventory
"""

from typing import Sequence

from alembic import op
import sqlalchemy as sa

revision: str = "0003_reservation_events"
down_revision: str | None = "0002_add_room_inventory"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "reservation_events",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("reservation_id", sa.Integer(), nullable=False),
        sa.Column("event_type", sa.String(length=60), nullable=False),
        sa.Column("actor_type", sa.String(length=20), nullable=False),
        sa.Column("actor_id", sa.String(length=120), nullable=True),
        sa.Column("details", sa.JSON(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(
            ["reservation_id"], ["reservations.id"], ondelete="RESTRICT"
        ),
    )
    op.create_index(
        "ix_reservation_events_reservation_id",
        "reservation_events",
        ["reservation_id"],
    )


def downgrade() -> None:
    op.drop_index(
        "ix_reservation_events_reservation_id", table_name="reservation_events"
    )
    op.drop_table("reservation_events")

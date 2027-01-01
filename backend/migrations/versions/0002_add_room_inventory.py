"""Add configurable room inventory.

Revision ID: 0002_add_room_inventory
Revises: 0001_create_reservations
"""

from typing import Sequence

from alembic import op
import sqlalchemy as sa

revision: str = "0002_add_room_inventory"
down_revision: str | None = "0001_create_reservations"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "room_inventory",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("room_type", sa.String(length=60), nullable=False),
        sa.Column("total_rooms", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("is_active", sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.UniqueConstraint("room_type", name="uq_room_inventory_room_type"),
        sa.CheckConstraint("total_rooms >= 0", name="ck_room_inventory_total_nonnegative"),
    )


def downgrade() -> None:
    op.drop_table("room_inventory")

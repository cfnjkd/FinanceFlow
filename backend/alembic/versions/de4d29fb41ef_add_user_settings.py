"""add_user_settings

Revision ID: de4d29fb41ef
Revises: d9c04d365426
Create Date: 2026-07-21 22:29:49.850213

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "de4d29fb41ef"
down_revision: Union[str, Sequence[str], None] = "d9c04d365426"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "users",
        sa.Column(
            "full_name",
            sa.String(length=100),
            nullable=False,
            server_default="",
        ),
    )

    op.add_column(
        "users",
        sa.Column(
            "currency",
            sa.String(length=10),
            nullable=False,
            server_default="CAD",
        ),
    )

    op.add_column(
        "users",
        sa.Column(
            "budget_alerts",
            sa.Boolean(),
            nullable=False,
            server_default=sa.true(),
        ),
    )

    op.add_column(
        "users",
        sa.Column(
            "monthly_reports",
            sa.Boolean(),
            nullable=False,
            server_default=sa.true(),
        ),
    )

    op.add_column(
        "users",
        sa.Column(
            "ai_recommendations",
            sa.Boolean(),
            nullable=False,
            server_default=sa.true(),
        ),
    )


def downgrade() -> None:
    op.drop_column("users", "ai_recommendations")
    op.drop_column("users", "monthly_reports")
    op.drop_column("users", "budget_alerts")
    op.drop_column("users", "currency")
    op.drop_column("users", "full_name")
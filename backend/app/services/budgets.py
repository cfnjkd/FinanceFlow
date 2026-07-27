from datetime import datetime, timezone
from uuid import UUID

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.budget import Budget
from app.models.transaction import Transaction
from app.schemas.budget import BudgetResponse


def get_current_month_range() -> tuple[datetime, datetime]:
    now = datetime.now(timezone.utc)

    start = now.replace(
        day=1, hour=0, minute=0, second=0, microsecond=0
    )

    if start.month == 12:
        end = start.replace(year=start.year + 1, month=1)
    else:
        end = start.replace(month=start.month + 1)

    return start, end


def get_amount_spent(
    db: Session,
    user_id: UUID,
    category: str,
) -> float:
    start, end = get_current_month_range()

    total = (
        db.query(func.coalesce(func.sum(Transaction.amount), 0.0))
        .filter(
            Transaction.user_id == user_id,
            Transaction.category == category,
            Transaction.transaction_type == "expense",
            Transaction.created_at >= start,
            Transaction.created_at < end,
        )
        .scalar()
    )

    return float(total or 0.0)


def build_budget_response(
    db: Session,
    budget: Budget,
) -> BudgetResponse:
    amount_spent = get_amount_spent(
        db, budget.user_id, budget.category
    )

    remaining = budget.monthly_limit - amount_spent

    percent_used = (
        (amount_spent / budget.monthly_limit) * 100
        if budget.monthly_limit > 0
        else 0.0
    )

    is_over_budget = amount_spent > budget.monthly_limit

    return BudgetResponse(
        id=budget.id,
        category=budget.category,
        monthly_limit=budget.monthly_limit,
        amount_spent=amount_spent,
        remaining=remaining,
        percent_used=round(percent_used, 2),
        is_over_budget=is_over_budget,
        created_at=budget.created_at,
    )
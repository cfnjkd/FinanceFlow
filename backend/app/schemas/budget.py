from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class BudgetCreate(BaseModel):
    category: str
    monthly_limit: float


class BudgetUpdate(BaseModel):
    category: str
    monthly_limit: float


class BudgetResponse(BaseModel):
    id: UUID
    category: str
    monthly_limit: float
    amount_spent: float
    remaining: float
    percent_used: float
    is_over_budget: bool
    created_at: datetime

    class Config:
        from_attributes = True
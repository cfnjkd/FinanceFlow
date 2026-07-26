from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class TransactionCreate(BaseModel):
    title: str
    amount: float
    category: str
    transaction_type: str


class TransactionResponse(BaseModel):
    id: UUID
    title: str
    amount: float
    category: str
    transaction_type: str
    created_at: datetime

    class Config:
        from_attributes = True
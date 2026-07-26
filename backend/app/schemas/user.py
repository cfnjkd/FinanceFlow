from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    email: EmailStr
    username: str
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    full_name: str
    currency: str
    budget_alerts: bool
    monthly_reports: bool
    ai_recommendations: bool


class UserResponse(BaseModel):
    id: UUID
    email: EmailStr
    username: str

    full_name: str
    currency: str
    budget_alerts: bool
    monthly_reports: bool
    ai_recommendations: bool

    created_at: datetime

    model_config = {
        "from_attributes": True
    } 
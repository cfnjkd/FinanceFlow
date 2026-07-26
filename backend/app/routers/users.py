from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.schemas.user import UserResponse, UserUpdate

router = APIRouter(
    prefix="/users",
    tags=["Users"],
)


@router.get(
    "/me",
    response_model=UserResponse,
)
def get_me(
    current_user: User = Depends(get_current_user),
):
    return current_user


@router.put(
    "/me",
    response_model=UserResponse,
)
def update_me(
    data: UserUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    current_user.full_name = data.full_name
    current_user.currency = data.currency
    current_user.budget_alerts = data.budget_alerts
    current_user.monthly_reports = data.monthly_reports
    current_user.ai_recommendations = data.ai_recommendations

    db.commit()
    db.refresh(current_user)

    return current_user
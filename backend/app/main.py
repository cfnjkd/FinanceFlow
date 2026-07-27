from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings

from app.routers import health
from app.routers.auth import router as auth_router
from app.routers.transactions import router as transactions_router
from app.routers.users import router as users_router
from app.routers.budgets import router as budgets_router

app = FastAPI(
    title="FinanceFlow API",
    description="Backend API for the FinanceFlow personal finance tracker.",
    version="0.2.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    health.router,
    prefix=settings.api_prefix,
)

app.include_router(
    auth_router,
    prefix=settings.api_prefix,
)

app.include_router(
    transactions_router,
    prefix=settings.api_prefix,
)

app.include_router(
    users_router,
    prefix=settings.api_prefix,
)

app.include_router(
    budgets_router,
    prefix=settings.api_prefix,
)
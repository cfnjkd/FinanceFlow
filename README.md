# FinanceFlow

A modern personal finance tracker for managing income, expenses, budgets, savings goals, and analytics.

## 🌐 Live Demo

**https://finance-flow-ashen-phi.vercel.app**

## Tech Stack

| Layer    | Technology                        |
| -------- | --------------------------------- |
| Frontend | React, TypeScript, Vite           |
| Styling  | Tailwind CSS                      |
| Routing  | React Router                      |
| Backend  | FastAPI (Python)                  |
| Database | PostgreSQL, SQLAlchemy, Alembic   |

## Project Structure

```
financeflowproject/
├── frontend/
│   └── src/
│       ├── api/           # API client and shared types
│       ├── components/    # Reusable UI components
│       ├── layouts/       # Page layout wrappers
│       └── pages/         # Route-level page components
├── backend/
│   └── app/
│       ├── routers/       # API route handlers
│       ├── schemas/       # Pydantic request/response models
│       ├── services/      # Business logic layer
│       └── models/        # SQLAlchemy ORM models
├── docker-compose.yml     # Local PostgreSQL container
├── README.md
└── .gitignore
```

## Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- Docker (for local PostgreSQL)

## Getting Started

### 1. Start the database

```bash
docker compose up -d
```

PostgreSQL runs at `localhost:5432` with credentials defined in `docker-compose.yml`.

### 2. Backend

```bash
cd backend
cp .env.example .env
python3 -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload
```

The API runs at [http://localhost:8000](http://localhost:8000).
Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

Health check: `GET /api/v1/health`

### 3. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The dev server runs at [http://localhost:5173](http://localhost:5173).

## Environment Variables

| Variable       | Location          | Default                                              |
| -------------- | ----------------- | ---------------------------------------------------- |
| `DATABASE_URL` | `backend/.env`    | `postgresql://financeflow:financeflow@localhost:5432/financeflow` |
| `CORS_ORIGINS` | `backend/.env`    | `http://localhost:5173`                              |
| `API_PREFIX`   | `backend/.env`    | `/api/v1`                                            |
| `VITE_API_URL` | `frontend/.env`   | `http://localhost:8000`                              |

## Development Status

**Phase 1 (complete):** Project scaffolding — folder structure, frontend and backend tooling, dependency configuration.

**Phase 2 (complete):** Infrastructure foundation — PostgreSQL via Docker, SQLAlchemy/Alembic, health API, CORS, frontend routing, API client, and shared layout.

**Upcoming:** Authentication, domain models, and application features (transactions, budgets, savings goals, analytics).

## License

Private portfolio project.

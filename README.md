# VietVibe Platform

**Full-stack application (Next.js + FastAPI) for a local experience marketplace**

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running the Application](#running-the-application)
  - [Backend](#backend)
  - [Frontend](#frontend)
- [Development Workflow](#development-workflow)
- [Database Management](#database-management)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Deployment](#deployment)

---

## 🎯 Project Overview

VietVibe Platform is a full-stack marketplace for booking local experiences. It consists of:

- **Backend** – an asynchronous Python FastAPI service handling authentication, bookings, payments, and content management.
- **Frontend** – a multi‑locale Next.js application providing a responsive UI for customers, creators, and admins.

Key features include:

- REST API with standardized responses and error handling
- Role‑based access control and JWT authentication
- Async task processing (Celery/ARQ) for emails and background jobs
- Multi-language support using i18n files
- Containerized deployment with Docker Compose

---

## 🛠️ Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Framework** | FastAPI | 0.104+ |
| **Async Runtime** | Uvicorn | 0.24+ |
| **Language** | Python | 3.11+ |
| **Database** | PostgreSQL | 16+ |
| **ORM** | SQLAlchemy | 2.0+ (Async) |
| **Migrations** | Alembic | 1.13+ |
| **Cache** | Redis | 7+ |
| **Task Queue** | Celery/ARQ | 5.3+/0.11+ |
| **Validation** | Pydantic | 2.5+ |
| **Security** | python-jose, passlib | 3.3+, 1.7+ |
| **Testing** | Pytest | 7.4+ |
| **Frontend Framework** | Next.js | 14+ |
| **Language (Frontend)** | TypeScript | 5+ |
| **Styling** | Tailwind CSS | 3+ |
| **State Management** | Zustand / Redux | – |
| **Runtime** | Node.js / Vercel | 18+ |

---

## 📁 Project Structure

```
backend/
├── app/
│   ├── core/                    # Core functionality
│   │   ├── config.py            # Settings & configuration
│   │   ├── database.py          # SQLAlchemy setup & session mgmt
│   │   ├── exceptions.py        # Custom exception classes
│   │   ├── logger.py            # Logging configuration
│   │   ├── security.py          # JWT & password hashing
│   │   └── __init__.py
│   ├── shared/                  # Shared utilities
│   │   ├── utils.py             # Response formatting, pagination
│   │   └── __init__.py
│   ├── modules/                 # Feature modules (modular architecture)
│   │   ├── auth/                # Authentication module
│   │   │   ├── router.py        # API endpoints
│   │   │   ├── services.py      # Business logic
│   │   │   ├── models.py        # Database models
│   │   │   ├── schemas.py       # Pydantic schemas
│   │   │   ├── dependencies.py  # Auth dependencies
│   │   │   └── __init__.py
│   │   ├── users/               # User management
│   │   ├── experiences/         # Experience listing/management
│   │   ├── bookings/            # Booking system
│   │   ├── admin/               # Admin features
│   │   └── ...
│   ├── main.py                  # FastAPI application factory
│   └── __init__.py
├── tests/                       # Test suites
│   ├── unit/                    # Unit tests
│   ├── integration/             # Integration tests
│   └── conftest.py
├── alembic/                     # Database migrations
│   ├── versions/                # Migration files
│   ├── env.py
│   └── script.py.mako
├── Dockerfile                   # Container image
├── docker-compose.yml           # Docker services orchestration
├── .env.example                 # Environment variables template
├── .dockerignore
├── pyproject.toml               # Poetry dependencies (preferred)
├── requirements.txt             # pip dependencies
├── alembic.ini                  # Alembic configuration
└── README.md                    # This file

frontend/
├── package.json                # npm dependencies & scripts
├── tsconfig.json               # TypeScript config
├── next.config.ts              # Next.js configuration
├── public/                     # Static assets (images, fonts)
├── src/
│   ├── app/                    # Next.js layouts & pages
│   ├── components/             # Reusable UI components
│   ├── features/               # Domain-specific feature folders
│   ├── i18n/                   # Localization helpers and files
│   ├── lib/                    # Utility libraries (api, utils, store)
│   ├── providers/              # React context/query providers
│   └── middleware.ts
└── README.md?                  # (optional frontend-specific docs)
```

---

## 🚀 Getting Started

### Prerequisites

- Python 3.11+
- PostgreSQL 16+
- Redis 7+
- Docker & Docker Compose (optional but recommended)

### Option 1: Using Docker Compose (Recommended)

```bash
# Clone repository
git clone <repo-url>
cd vietvibe-platform

# Copy environment file
cp backend/.env.example backend/.env

# Start all services
docker-compose up -d

# Run migrations
docker-compose exec backend alembic upgrade head

# Check services
docker-compose ps
```

Services will be available at:
- **Backend API:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs
- **PostgreSQL:** localhost:5432
- **Redis:** localhost:6379
- **Celery Flower:** http://localhost:5555

Frontend (after backend is up):
```bash
cd frontend
npm install          # or yarn
npm run dev           # starts Next.js on port 3000
```

- **User Interface:** http://localhost:3000

### Option 2: Local Setup with Poetry

```bash
# Install Python 3.11
python --version  # Ensure 3.11+

# Install Poetry (if not already installed)
curl -sSL https://install.python-poetry.org | python3 -

# Install dependencies
cd backend
poetry install

# Create .env file
cp .env.example .env
# Edit .env with your local database credentials

# Frontend prerequisites
cd ../frontend
npm install
# you can also use yarn or pnpm
```

### Option 3: Local Setup with pip (venv)

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Frontend
cd ../frontend
npm install
```

---

## 🏃 Running the Application

### Docker Compose (Recommended for development)

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop services
docker-compose down

# Reset database (careful!)
docker-compose down -v  # Removes volumes too
```

### Local with Uvicorn

```bash
cd backend
# start backend as before

# Using Poetry
poetry run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Using pip/venv
python -m uvicorn app.main:app --reload
```

### Frontend (Next.js)

```bash
cd frontend
npm run dev      # or yarn dev
# build for production
npm run build && npm start
```

Access the user interface at http://localhost:3000


### Run Celery Worker (Background tasks)

```bash
# Using Poetry
poetry run celery -A app.tasks worker --loglevel=info

# Using Python
celery -A app.tasks worker --loglevel=info
```

### Run Celery Flower (Task monitoring)

```bash
# Using Poetry
poetry run celery -A app.tasks flower --port=5555

# Using Python
celery -A app.tasks flower --port=5555

# Access at http://localhost:5555
```

---

## 🎨 Frontend

The frontend is a Next.js (TypeScript) application stored under `frontend/`. Highlights:

- **Routing & pages**: `src/app` uses Next 13+ app directory with layouts.
- **UI components**: reusable elements in `src/components`.
- **Feature folders**: domain logic under `src/features`.
- **State/data**: API helpers in `src/lib/api.ts`, global state via Zustand.
- **Localization**: `src/i18n` files drive multi‑language support.

### Frontend development

```bash
cd frontend
npm install       # or yarn
npm run dev        # starts on http://localhost:3000
```

### Production build

```bash
npm run build
npm run start     # serves optimized build
```

Environment variables live in `.env.local` (see `.env.example`).

---

## 📝 Development Workflow

### Creating a New Module

Each module follows the **modular architecture** pattern:

```
backend/app/modules/[module_name]/
├── __init__.py
├── router.py        # API endpoints
├── services.py      # Business logic
├── models.py        # Database models (SQLAlchemy)
├── schemas.py       # Pydantic request/response
└── dependencies.py  # Module-specific dependencies
```

**Example: Creating Auth Module**

1. Create folder: `app/modules/auth/`
2. Define models in `models.py`
3. Define schemas in `schemas.py`
4. Implement business logic in `services.py`
5. Create API endpoints in `router.py`
6. Add dependencies in `dependencies.py`
7. Register router in `main.py`:
   ```python
   from app.modules.auth import router as auth_router
   app.include_router(auth_router, prefix=f"{settings.API_V1_PREFIX}/auth")
   ```

### Code Quality Tools

```bash
# Format code with Black
poetry run black app/

# Sort imports with isort
poetry run isort app/

# Lint with Flake8
poetry run flake8 app/

# Type checking with MyPy
poetry run mypy app/

# Run pre-commit hooks
poetry run pre-commit run --all-files
```

### Writing Tests

```bash
# Run all tests
poetry run pytest

# Run specific test file
poetry run pytest tests/test_auth.py

# Run with coverage
poetry run pytest --cov=app --cov-report=html

# Run in watch mode
poetry run pytest-watch
```

---

## 🗄️ Database Management

### Running Migrations

```bash
# Create migration (after modifying models)
cd backend
alembic revision --autogenerate -m "Add users table"

# Apply migrations
alembic upgrade head

# Rollback
alembic downgrade -1

# View migration history
alembic history
```

### Database Schema

Key tables:
- **users**: User authentication and profiles
- **experiences**: Experience listings
- **experience_translations**: Multi-language content
- **bookings**: Booking records
- **payment_transactions**: Payment history
- **media**: Images and videos

### Backup/Restore

```bash
# Backup database
docker-compose exec postgres pg_dump \
  -U localgems localgems_db > backup.sql

# Restore from backup
docker-compose exec -T postgres psql \
  -U localgems localgems_db < backup.sql
```

---

## 📚 API Documentation

### OpenAPI/Swagger UI

Automatic API documentation available at:
- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc
- **OpenAPI JSON:** http://localhost:8000/openapi.json

### API Response Format

All responses follow standardized format:

```json
{
  "data": {
    "id": 1,
    "name": "Experience Name"
  },
  "meta": {
    "status": "success",
    "timestamp": "2026-02-16T10:00:00Z"
  },
  "message": "Operation successful"
}
```

### Error Response Format

```json
{
  "data": null,
  "meta": {
    "status": "error",
    "error_code": "RESOURCE_NOT_FOUND",
    "context": {}
  },
  "message": "Experience with ID 999 not found"
}
```

---

## 🧪 Testing

### Unit Tests

```bash
# Test services and utilities
poetry run pytest tests/unit/

# Example test
poetry run pytest tests/unit/test_auth_service.py::test_password_hashing
```

### Integration Tests

```bash
# Test API endpoints with database
poetry run pytest tests/integration/

# Example test
poetry run pytest tests/integration/test_auth_endpoints.py::test_register_user
```

### Coverage Report

```bash
poetry run pytest --cov=app --cov-report=html
open htmlcov/index.html
```

---

## 🚢 Deployment

### Frontend Deployment

The Next.js application lives in `frontend/`. Common options:

- **Vercel/Netlify**: Connect the repo, set environment variables, and deploy automatically.
- **Self‑hosted Docker**: build and serve with a simple container:
  ```bash
  cd frontend
  docker build -t vietvibe-frontend:0.1.0 .
  docker run -p 3000:3000 vietvibe-frontend:0.1.0
  ```
  or run `npm run build && npm start` on a Node.js host.

### Building Docker Image

```bash
# Build image
docker build -t localgems-backend:0.1.0 .

# Test image locally
docker run -p 8000:8000 \
  -e DATABASE_URL=... \
  -e REDIS_URL=... \
  localgems-backend:0.1.0
```

### Production Deployment

```bash
# Using Docker Compose (production)
docker-compose -f docker-compose.yml \
  -f docker-compose.prod.yml up -d

# Health check
curl http://localhost:8000/health
```

### Environment Variables

Copy and configure `.env` from `.env.example`:

```bash
cp .env.example .env
# Edit .env with production values
```

Key variables:
- `DATABASE_URL`: PostgreSQL connection string
- `REDIS_URL`: Redis connection string
- `SECRET_KEY`: JWT secret (min 32 chars)
- `ENVIRONMENT`: production/development
- `DEBUG`: false in production

---

## 🔒 Security Considerations

- ✅ **Never commit `.env`** - Use `.env.example`
- ✅ **HTTPS only** in production
- ✅ **Use strong SECRET_KEY** (min 32 random characters)
- ✅ **Rate limiting** enabled by default
- ✅ **CORS configured** - Update `CORS_ORIGINS` for production
- ✅ **Input validation** with Pydantic
- ✅ **Password hashing** with bcrypt
- ✅ **JWT tokens** with expiration

---

## 📞 Troubleshooting

### Port Already in Use

```bash
# Find process on port 8000
lsof -i :8000

# Kill process
kill -9 <PID>
```

### Database Connection Error

```bash
# Check PostgreSQL is running
docker-compose ps postgres

# Check connection string in .env
# Default: postgresql://localgems:localgems123@localhost/localgems_db
```

### Permission Denied Errors

```bash
# Ensure proper file permissions
chmod +x backend/*.py
```

### Migrations Failed

```bash
# Reset database (careful with production!)
docker-compose exec postgres psql \
  -U localgems localgems_db -c "DROP SCHEMA public CASCADE;"

# Re-run migrations
alembic upgrade head
```

---

## 📖 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [SQLAlchemy Async Guide](https://docs.sqlalchemy.org/en/20/orm/extensions/asyncio.html)
- [Pydantic V2 Migration](https://docs.pydantic.dev/latest/migration/)
- [Python async/await](https://docs.python.org/3/library/asyncio.html)

---

## 📄 License

This project is part of LocalGems platform. See main LICENSE file.

---

**Last Updated:** February 25, 2026  
**Version:** 0.1.0

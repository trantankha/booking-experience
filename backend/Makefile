.PHONY: help install dev test lint format clean migrate docker-up docker-down

# Colors for output
CYAN := \033[0;36m
RESET := \033[0m

help: ## Show this help message
	@echo "$(CYAN)LocalGems Backend - Available Commands$(RESET)"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "$(CYAN)%-20s$(RESET) %s\n", $$1, $$2}'

install: ## Install dependencies with Poetry
	poetry install

dev: ## Run development server with auto-reload
	poetry run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

dev-venv: ## Run development server with venv
	python -m uvicorn app.main:app --reload

test: ## Run all tests
	poetry run pytest

test-cov: ## Run tests with coverage report
	poetry run pytest --cov=app --cov-report=html

test-watch: ## Run tests in watch mode
	poetry run pytest-watch

lint: ## Run linters (flake8, mypy)
	poetry run flake8 app/
	poetry run mypy app/

format: ## Format code with Black and isort
	poetry run black app/ tests/
	poetry run isort app/ tests/

format-check: ## Check code format without changes
	poetry run black --check app/ tests/
	poetry run isort --check-only app/ tests/

clean: ## Remove cache and build files
	find . -type d -name __pycache__ -exec rm -rf {} +
	find . -type d -name .pytest_cache -exec rm -rf {} +
	find . -type d -name .mypy_cache -exec rm -rf {} +
	find . -type d -name htmlcov -exec rm -rf {} +
	rm -f .coverage

migrate: ## Run database migrations (upgrade to latest)
	poetry run alembic upgrade head

migrate-down: ## Rollback database migrations (one step back)
	poetry run alembic downgrade -1

migrate-current: ## Show current database migration revision
	poetry run alembic current

migrate-history: ## Show migration history
	poetry run alembic history

migrate-create: ## Create new migration (usage: make migrate-create msg="Migration message")
	poetry run alembic revision --autogenerate -m "$(msg)"

docker-up: ## Start all Docker services
	docker-compose up -d

docker-down: ## Stop all Docker services
	docker-compose down

docker-logs: ## View Docker logs
	docker-compose logs -f backend

docker-clean: ## Clean Docker containers and volumes
	docker-compose down -v

docker-build: ## Build Docker image
	docker build -t localgems-backend:0.1.0 .

celery-worker: ## Run Celery worker for background tasks
	poetry run celery -A app.tasks worker --loglevel=info

celery-flower: ## Run Celery Flower (monitoring)
	poetry run celery -A app.tasks flower --port=5555

db-backup: ## Backup PostgreSQL database
	docker-compose exec postgres pg_dump -U localgems localgems_db > backup_`date +%Y%m%d_%H%M%S`.sql

db-restore: ## Restore PostgreSQL database (usage: make db-restore file=backup_XXX.sql)
	docker-compose exec -T postgres psql -U localgems localgems_db < $(file)

shell: ## Open Python shell with app context
	poetry run python -i -c "from app.core import *; from app.core.database import DatabaseSession; import asyncio"

precommit-install: ## Install pre-commit hooks
	poetry run pre-commit install

precommit-run: ## Run pre-commit hooks on all files
	poetry run pre-commit run --all-files

requirements-update: ## Update requirements.txt from poetry.lock
	poetry export -f requirements.txt --output requirements.txt --without-hashes

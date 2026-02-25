from functools import lru_cache
from typing import Optional

from pydantic_settings import BaseSettings
from pydantic import field_validator
import json


class Settings(BaseSettings):
    """
    Application configuration loaded from environment variables.
    
    Supports loading from .env file and environment variables.
    Pydantic V2 handles validation and type coercion.
    """
    
    # Project Info
    PROJECT_NAME: str = "LocalGems API"
    PROJECT_DESCRIPTION: str = "Local Experience Platform API"
    PROJECT_VERSION: str = "0.1.0"
    
    # Server
    ENVIRONMENT: str = "development"
    DEBUG: bool = False
    API_V1_PREFIX: str = "/api/v1"
    
    # Database
    DATABASE_URL: str
    SQLALCHEMY_ECHO: bool = False
    
    # Redis
    REDIS_URL: str
    REDIS_POOL_SIZE: int = 20
    REDIS_MAX_OVERFLOW: int = 10
    
    # JWT & Security
    SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    ALGORITHM: str = "HS256"
    
    # CORS
    CORS_ORIGINS: list[str] = ["http://localhost:3000", "http://localhost:8000"]
    CORS_CREDENTIALS: bool = True
    CORS_METHODS: list[str] = ["*"]
    CORS_HEADERS: list[str] = ["*"]
    
    # Email
    SMTP_HOST: str
    SMTP_PORT: int = 587
    SMTP_USER: str
    SMTP_PASSWORD: str
    SMTP_FROM_EMAIL: str = "noreply@localgems.com"
    SMTP_FROM_NAME: str = "LocalGems"
    
    # Storage (Cloudinary or S3)
    STORAGE_TYPE: str = "cloudinary"  # or "s3"
    CLOUDINARY_CLOUD_NAME: Optional[str] = None
    CLOUDINARY_API_KEY: Optional[str] = None
    CLOUDINARY_API_SECRET: Optional[str] = None
    
    # AWS S3
    AWS_ACCESS_KEY_ID: Optional[str] = None
    AWS_SECRET_ACCESS_KEY: Optional[str] = None
    AWS_S3_BUCKET_NAME: Optional[str] = None
    AWS_REGION: str = "us-east-1"
    
    # Payment Gateway
    PAYMENT_PROVIDER: str = "stripe"  # or "razorpay"
    STRIPE_SECRET_KEY: Optional[str] = None
    STRIPE_PUBLISHABLE_KEY: Optional[str] = None
    STRIPE_WEBHOOK_SECRET: Optional[str] = None
    
    # Celery Task Queue
    CELERY_BROKER_URL: str
    CELERY_RESULT_BACKEND: str
    CELERY_TASK_SERIALIZER: str = "json"
    # Accept either a comma-separated/string or a list in env; validator will normalize to list[str]
    CELERY_ACCEPT_CONTENT: str | list[str] = "json"
    CELERY_RESULT_SERIALIZER: str = "json"
    CELERY_TIMEZONE: str = "UTC"
    
    # Logging
    LOG_LEVEL: str = "INFO"
    LOG_FORMAT: str = "json"  # or "text"
    
    # Rate Limiting
    RATE_LIMIT_ENABLED: bool = True
    RATE_LIMIT_REQUESTS: int = 100
    RATE_LIMIT_PERIOD: int = 60  # seconds
    
    # Timezone
    TIMEZONE: str = "UTC"
    
    # External APIs
    GOOGLE_MAPS_API_KEY: Optional[str] = None
    SENTRY_DSN: Optional[str] = None
    
    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = True

    @field_validator("CORS_ORIGINS", "CORS_METHODS", "CORS_HEADERS", "CELERY_ACCEPT_CONTENT", mode="before")
    @classmethod
    def _parse_list_fields(cls, v):
        """
        Parse list-like environment values into Python lists.

        Accepts formats:
        - JSON array: ["json", "msgpack"]
        - Comma-separated: json,msgpack
        - Single value: json
        - Already a list: returns as-is
        """
        if v is None:
            return v
        # Already a list
        if isinstance(v, (list, tuple)):
            return list(v)
        # If provided as JSON array string
        if isinstance(v, str):
            s = v.strip()
            # Try JSON array
            if s.startswith("[") and s.endswith("]"):
                try:
                    parsed = json.loads(s)
                    if isinstance(parsed, list):
                        return [str(x) for x in parsed]
                except Exception:
                    pass
            # Comma separated
            if "," in s:
                return [item.strip() for item in s.split(",") if item.strip()]
            # Single value
            return [s]
        return v
    
    @property
    def is_development(self) -> bool:
        """Check if running in development environment."""
        return self.ENVIRONMENT == "development"
    
    @property
    def database_async_url(self) -> str:
        """Return async database URL for SQLAlchemy."""
        # Convert postgres:// to postgresql:// for SQLAlchemy 2.0+
        url = self.DATABASE_URL
        # Normalize common PostgreSQL URL prefixes to asyncpg driver
        if url.startswith("postgres://"):
            # legacy URL form
            url = url.replace("postgres://", "postgresql+asyncpg://", 1)
        elif url.startswith("postgresql://"):
            # explicit sync scheme -> switch to asyncpg
            url = url.replace("postgresql://", "postgresql+asyncpg://", 1)
        elif url.startswith("postgresql+psycopg2://"):
            # psycopg2 explicit -> convert to asyncpg
            url = url.replace("postgresql+psycopg2://", "postgresql+asyncpg://", 1)
        return url
    
    @property
    def database_sync_url(self) -> str:
        """Return sync database URL for Alembic migrations."""
        # Alembic needs sync URL
        url = self.DATABASE_URL
        if url.startswith("postgresql+asyncpg://"):
            url = url.replace("postgresql+asyncpg://", "postgresql://", 1)
        return url


@lru_cache
def get_settings() -> Settings:
    """
    Get cached settings instance.
    
    Returns:
        Settings: Application configuration object
        
    Note:
        Uses LRU cache to ensure single instance across application lifecycle.
    """
    return Settings()


# Export for easy import
settings = get_settings()

"""
Database configuration and session management for LocalGems API.

Uses SQLAlchemy 2.0+ with async support and connection pooling.
"""

import uuid
from datetime import datetime, timezone
from typing import AsyncGenerator, Optional

from sqlalchemy import DateTime, create_engine, func, text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    create_async_engine,
)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, sessionmaker

from app.core.config import settings
from app.core.logger import get_logger

logger = get_logger(__name__)


class Base(DeclarativeBase):
    """SQLAlchemy ORM Base for all models."""
    pass


class UUIDMixin:
    """
    Mixin that provides a UUID primary key generated server-side by PostgreSQL.

    Using gen_random_uuid() at DB level guarantees uniqueness even if rows are
    inserted via raw SQL or migrations, without relying on Python-side defaults.
    """

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        server_default=text("gen_random_uuid()"),
        default=uuid.uuid4,
    )


class TimestampMixin:
    """
    Mixin that provides timezone-aware created_at and updated_at columns.
    """

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )


class DatabaseSession:
    """
    Database session manager for FastAPI dependency injection.
    
    Handles:
    - Async engine creation
    - Session factory setup
    - Connection pooling
    - Lifecycle management
    """
    
    _engine: Optional[AsyncEngine] = None
    _session_factory: Optional[sessionmaker] = None
    
    @classmethod
    def initialize(cls) -> None:
        """
        Initialize database engine and session factory.
        
        Should be called during application startup.
        """
        logger.info("Initializing database connection")
        
        # Create async engine
        cls._engine = create_async_engine(
            settings.database_async_url,
            echo=settings.SQLALCHEMY_ECHO,
            pool_size=20,
            max_overflow=10,
            pool_pre_ping=True,  # Verify connections before using
            pool_recycle=3600,   # Recycle connections after 1 hour
        )
        
        # Create session factory
        cls._session_factory = sessionmaker(
            cls._engine,
            class_=AsyncSession,
            expire_on_commit=False,
            autocommit=False,
            autoflush=False,
        )
        
        logger.info("Database initialized successfully")
    
    @classmethod
    async def close(cls) -> None:
        """
        Close database engine and connections.
        
        Should be called during application shutdown.
        """
        if cls._engine:
            logger.info("Closing database connections")
            await cls._engine.dispose()
            logger.info("Database connections closed")
    
    @classmethod
    async def get_session(cls) -> AsyncGenerator[AsyncSession, None]:
        """
        Dependency injection for AsyncSession.
        
        Yields:
            AsyncSession: Database session for request
            
        Raises:
            RuntimeError: If database not initialized
            
        Example:
            async def endpoint(session: AsyncSession = Depends(DatabaseSession.get_session)):
                result = await session.execute(select(User))
        """
        if not cls._session_factory:
            raise RuntimeError("Database not initialized. Call DatabaseSession.initialize()")
        
        async with cls._session_factory() as session:
            try:
                yield session
            except Exception as e:
                await session.rollback()
                logger.error("Database session error", exc_info=e)
                raise
            finally:
                await session.close()
    
    @classmethod
    async def create_all_tables(cls) -> None:
        """
        Create all tables in the database.
        
        Warning:
            Only for development/testing. Use Alembic migrations in production.
        """
        if not cls._engine:
            raise RuntimeError("Database not initialized. Call DatabaseSession.initialize()")
        
        logger.info("Creating all tables")
        async with cls._engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        logger.info("All tables created successfully")
    
    @classmethod
    async def drop_all_tables(cls) -> None:
        """
        Drop all tables from the database.
        
        Warning:
            DANGEROUS! Only for testing/cleanup.
        """
        if not cls._engine:
            raise RuntimeError("Database not initialized. Call DatabaseSession.initialize()")
        
        logger.warning("Dropping all tables - THIS IS DANGEROUS!")
        async with cls._engine.begin() as conn:
            await conn.run_sync(Base.metadata.drop_all)
        logger.warning("All tables dropped")


def get_sync_engine():
    """
    Get sync engine for Alembic migrations.
    
    Alembic requires synchronous engine for running migrations.
    """
    engine = create_engine(
        settings.database_sync_url,
        echo=settings.SQLALCHEMY_ECHO,
        pool_pre_ping=True,
    )
    return engine


__all__ = [
    "Base",
    "UUIDMixin",
    "TimestampMixin",
    "DatabaseSession",
    "get_sync_engine",
]

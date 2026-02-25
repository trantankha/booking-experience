"""
Business logic for the auth module.
"""

import uuid
from typing import Optional

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.core.security import PasswordManager
from app.core.exceptions import DuplicateResourceError, InvalidCredentialsError, ResourceNotFoundError
from .models import User
from .schemas import UserCreate, LoginRequest, UserProfileUpdate


async def get_user_by_email(email: str, db: AsyncSession) -> Optional[User]:
    """Retrieve a user by email address."""
    result = await db.execute(select(User).where(User.email == email))
    return result.scalars().first()


async def get_user_by_id(user_id: uuid.UUID, db: AsyncSession) -> Optional[User]:
    """Retrieve a user by UUID primary key."""
    result = await db.execute(select(User).where(User.id == user_id))
    return result.scalars().first()


async def create_user(user_in: UserCreate, db: AsyncSession) -> User:
    """
    Create and persist a new user.

    Raises:
        DuplicateResourceError: If the email is already registered.
    """
    existing = await get_user_by_email(user_in.email, db)
    if existing:
        raise DuplicateResourceError(f"Email '{user_in.email}' is already registered")

    db_user = User(
        email=user_in.email,
        hashed_password=PasswordManager.hash_password(user_in.password),
        full_name=user_in.full_name,
        is_active=True,
        role="user",
    )

    db.add(db_user)
    await db.commit()
    await db.refresh(db_user)
    return db_user


async def authenticate_user(login_data: LoginRequest, db: AsyncSession) -> User:
    """
    Validate email + password credentials.

    Raises:
        InvalidCredentialsError: If email not found or password is wrong.
    """
    user = await get_user_by_email(login_data.email, db)
    if not user or not PasswordManager.verify_password(login_data.password, user.hashed_password):
        # same error for both cases to prevent email enumeration
        raise InvalidCredentialsError()
    return user


async def update_user_profile(
    user_id: uuid.UUID,
    update_data: UserProfileUpdate,
    db: AsyncSession,
) -> User:
    """
    Update mutable profile fields for the given user.

    Raises:
        ResourceNotFoundError: If the user does not exist.
    """
    user = await get_user_by_id(user_id, db)
    if not user:
        raise ResourceNotFoundError("User not found")

    # Only update fields explicitly provided (not None)
    for field, value in update_data.model_dump(exclude_none=True).items():
        setattr(user, field, value)

    await db.commit()
    await db.refresh(user)
    return user

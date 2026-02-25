"""
Users module — profile management for authenticated users.

Routes:
    GET  /users/me       — get own profile
    PUT  /users/me       — update own profile
"""

from typing import Any

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import DatabaseSession
from app.core.exceptions import ResourceNotFoundError
from app.modules.auth.dependencies import get_current_active_user
from app.modules.auth.models import User
from app.modules.auth.schemas import UserResponse, UserProfileUpdate
from app.modules.auth.services import update_user_profile

router = APIRouter()


@router.get("/me", response_model=UserResponse)
async def get_my_profile(
    current_user: User = Depends(get_current_active_user),
) -> Any:
    """Return the authenticated user's profile."""
    return current_user


@router.put("/me", response_model=UserResponse)
async def update_my_profile(
    update_data: UserProfileUpdate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(DatabaseSession.get_session),
) -> Any:
    """
    Update mutable profile fields (full_name, avatar_url).

    Only fields explicitly provided in the request body are updated.
    """
    try:
        user = await update_user_profile(current_user.id, update_data, db)
    except ResourceNotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    return user

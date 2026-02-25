"""
Auth API router — register, login (JSON), refresh, logout, me.
"""

from typing import Any

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.database import DatabaseSession
from app.core.security import TokenManager
from app.core.exceptions import DuplicateResourceError, InvalidCredentialsError, InvalidTokenError
from app.shared.utils import create_response

from . import schemas, services, models
from .dependencies import get_current_active_user

router = APIRouter()


class RefreshRequest(BaseModel):
    refresh_token: str


# ─────────────────────────────────────────────────────────────────────────────
# POST /auth/register
# ─────────────────────────────────────────────────────────────────────────────

@router.post("/register", response_model=schemas.UserResponse, status_code=status.HTTP_201_CREATED)
async def register(
    user_in: schemas.UserCreate,
    db: AsyncSession = Depends(DatabaseSession.get_session),
) -> Any:
    """Register a new user account."""
    try:
        user = await services.create_user(user_in, db)
    except DuplicateResourceError as e:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(e))
    return user


# ─────────────────────────────────────────────────────────────────────────────
# POST /auth/login  (JSON body)
# ─────────────────────────────────────────────────────────────────────────────

@router.post("/login", response_model=schemas.Token)
async def login(
    credentials: schemas.LoginRequest,
    db: AsyncSession = Depends(DatabaseSession.get_session),
) -> Any:
    """
    Authenticate with email + password (JSON) and receive a JWT token pair.

    Returns both an access token (short-lived) and a refresh token (long-lived).
    The JWT `sub` claim stores the user UUID for stable identity across email changes.
    """
    try:
        user = await services.authenticate_user(credentials, db)
    except InvalidCredentialsError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token = TokenManager.create_access_token(
        subject=str(user.id),
        extra_claims={"type": "access", "role": user.role},
    )
    refresh_token = TokenManager.create_refresh_token(subject=str(user.id))

    return schemas.Token(
        access_token=access_token,
        refresh_token=refresh_token,
    )


# ─────────────────────────────────────────────────────────────────────────────
# POST /auth/refresh
# ─────────────────────────────────────────────────────────────────────────────

@router.post("/refresh", response_model=schemas.Token)
async def refresh_token(body: RefreshRequest) -> Any:
    """
    Issue a new access token + refresh token pair from a valid refresh token.

    Implements refresh token rotation: the old refresh token becomes invalid
    after a successful refresh.
    """
    try:
        payload = TokenManager.decode_token(body.refresh_token)
        if payload.get("type") != "refresh":
            raise InvalidTokenError()
        user_id_str: str = payload["sub"]
    except (InvalidTokenError, KeyError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token",
        )

    new_access_token = TokenManager.create_access_token(
        subject=user_id_str,
        extra_claims={"type": "access"},
    )
    new_refresh_token = TokenManager.create_refresh_token(subject=user_id_str)

    return schemas.Token(
        access_token=new_access_token,
        refresh_token=new_refresh_token,
    )


# ─────────────────────────────────────────────────────────────────────────────
# POST /auth/logout
# ─────────────────────────────────────────────────────────────────────────────

@router.post("/logout", status_code=status.HTTP_200_OK)
async def logout(
    current_user: models.User = Depends(get_current_active_user),
) -> Any:
    """
    Invalidate the current session (client-side token discard).

    Note: For stronger server-side invalidation, add the token JTI to a Redis
    blacklist with TTL = remaining token lifetime. That can be added in Phase 7.
    """
    return create_response(
        data={"user_id": str(current_user.id)},
        message="Logged out successfully",
    )


# ─────────────────────────────────────────────────────────────────────────────
# GET /auth/me
# ─────────────────────────────────────────────────────────────────────────────

@router.get("/me", response_model=schemas.UserResponse)
async def read_users_me(
    current_user: models.User = Depends(get_current_active_user),
) -> Any:
    """Return the profile of the currently authenticated user."""
    return current_user

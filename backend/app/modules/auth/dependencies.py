"""
FastAPI dependencies for the auth module.
"""

import uuid
from fastapi import Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.database import DatabaseSession
from app.core.security import TokenManager
from app.core.exceptions import InvalidTokenError
from .models import User
from .services import get_user_by_id

# HTTPBearer lets Swagger UI show a simple "Bearer <token>" input dialog
# instead of the OAuth2 form which requires form-urlencoded and uses
# the `username` field (incompatible with our JSON/email-based login).
http_bearer = HTTPBearer(auto_error=False)

_CREDENTIALS_EXCEPTION = HTTPException(
    status_code=status.HTTP_401_UNAUTHORIZED,
    detail="Could not validate credentials",
    headers={"WWW-Authenticate": "Bearer"},
)


async def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(http_bearer),
    db: AsyncSession = Depends(DatabaseSession.get_session),
) -> User:
    """
    Decode the Bearer token from Authorization header and return the user.

    The JWT `sub` claim stores the user UUID (string). We look the user up by
    UUID rather than email so email changes never invalidate tokens.
    """
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise _CREDENTIALS_EXCEPTION

    token = credentials.credentials

    try:
        payload = TokenManager.decode_token(token)
        user_id_str: str | None = payload.get("sub")
        token_type: str | None = payload.get("type")

        if user_id_str is None or token_type != "access":
            raise _CREDENTIALS_EXCEPTION

        user_id = uuid.UUID(user_id_str)
    except (InvalidTokenError, ValueError):
        raise _CREDENTIALS_EXCEPTION

    user = await get_user_by_id(user_id, db)
    if user is None:
        raise _CREDENTIALS_EXCEPTION

    return user


async def get_current_active_user(
    current_user: User = Depends(get_current_user),
) -> User:
    """Raise 403 if the authenticated user is inactive."""
    if not current_user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Inactive user account",
        )
    return current_user


async def get_current_admin_user(
    current_user: User = Depends(get_current_active_user),
) -> User:
    """Raise 403 if the authenticated user is not an admin."""
    if current_user.role != "admin" and not current_user.is_superuser:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required",
        )
    return current_user

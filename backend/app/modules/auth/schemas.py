"""
Pydantic schemas for the auth module.
"""

import uuid
from typing import Optional
from pydantic import BaseModel, EmailStr, Field


# ─── Request Schemas ─────────────────────────────────────────────────────────

class UserCreate(BaseModel):
    """Registration payload."""
    email: EmailStr
    full_name: Optional[str] = None
    # bcrypt hard-limit is 72 bytes; enforce at schema layer for a clear 422.
    password: str = Field(..., min_length=6, max_length=72)


class UserProfileUpdate(BaseModel):
    """Profile update payload for PUT /users/me."""
    full_name: Optional[str] = Field(default=None, max_length=255)
    avatar_url: Optional[str] = Field(default=None, max_length=512)


class LoginRequest(BaseModel):
    """JSON login payload."""
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=72)


# ─── Response Schemas ────────────────────────────────────────────────────────

class UserResponse(BaseModel):
    """Public user profile returned by the API."""
    id: uuid.UUID
    email: EmailStr
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None
    role: str
    is_active: bool
    is_superuser: bool

    class Config:
        from_attributes = True


class Token(BaseModel):
    """JWT token pair returned after login."""
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class TokenPayload(BaseModel):
    """Decoded JWT payload."""
    sub: Optional[str] = None   # user UUID as string
    type: Optional[str] = None  # "access" | "refresh"

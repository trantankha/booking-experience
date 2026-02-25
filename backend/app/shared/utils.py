"""
Shared utilities module for LocalGems API.

Contains common utilities used across modules:
- Response formatting
- Pagination helpers
- String utilities
- Validators
"""

from datetime import datetime
from typing import Any, Dict, Generic, List, Optional, TypeVar

from pydantic import BaseModel

T = TypeVar("T")


class APIResponse(BaseModel):
    """
    Standardized API response wrapper for all endpoints.
    
    Example:
        {
            "data": {"id": 1, "name": "Experience"},
            "meta": {
                "status": "success",
                "timestamp": "2026-02-16T10:00:00Z"
            },
            "message": "Experience created successfully"
        }
    """
    
    data: Any
    meta: Dict[str, Any]
    message: str


class PaginatedResponse(BaseModel, Generic[T]):
    """
    Standardized paginated response.
    
    Example:
        {
            "data": [
                {"id": 1, "name": "Experience 1"},
                {"id": 2, "name": "Experience 2"}
            ],
            "meta": {
                "total": 42,
                "page": 1,
                "per_page": 10,
                "pages": 5,
                "has_next": true,
                "has_prev": false
            },
            "message": "2 experiences retrieved"
        }
    """
    
    data: List[T]
    meta: Dict[str, Any]
    message: str


def create_response(
    data: Any,
    message: str = "Success",
    status: str = "success",
) -> APIResponse:
    """
    Create standardized API response.
    
    Args:
        data: Response payload
        message: Human-readable message
        status: Response status (success, error, etc.)
        
    Returns:
        APIResponse instance
    """
    return APIResponse(
        data=data,
        meta={
            "status": status,
            "timestamp": datetime.utcnow().isoformat() + "Z",
        },
        message=message,
    )


def create_paginated_response(
    items: List[T],
    total: int,
    page: int,
    per_page: int,
    message: str = "Items retrieved",
) -> Dict[str, Any]:
    """
    Create standardized paginated response.
    
    Args:
        items: List of items
        total: Total number of items
        page: Current page number (1-indexed)
        per_page: Items per page
        message: Response message
        
    Returns:
        Dict with paginated response structure
    """
    pages = (total + per_page - 1) // per_page  # Ceiling division
    
    return {
        "data": items,
        "meta": {
            "total": total,
            "page": page,
            "per_page": per_page,
            "pages": pages,
            "has_next": page < pages,
            "has_prev": page > 1,
        },
        "message": message,
    }


def slugify(text: str) -> str:
    """
    Convert text to URL-friendly slug.
    
    Args:
        text: Text to slugify
        
    Returns:
        Slugified text
        
    Example:
        slugify("Local Cultural Experience") -> "local-cultural-experience"
    """
    import re
    
    # Convert to lowercase
    text = text.lower()
    
    # Replace spaces and special chars with hyphens
    text = re.sub(r"[^\w\s-]", "", text)
    text = re.sub(r"[-\s]+", "-", text)
    
    # Remove leading/trailing hyphens
    text = text.strip("-")
    
    return text


def truncate_text(text: str, length: int = 100, suffix: str = "...") -> str:
    """
    Truncate text to specified length.
    
    Args:
        text: Text to truncate
        length: Maximum length
        suffix: Suffix to append if truncated
        
    Returns:
        Truncated text
    """
    if len(text) <= length:
        return text
    
    return text[: length - len(suffix)] + suffix


class PaginationParams:
    """
    Helper class for common pagination parameters.
    
    Example:
        async def list_experiences(
            pagination: PaginationParams = Depends(),
            session: AsyncSession = Depends(get_session),
        ):
            offset = (pagination.page - 1) * pagination.per_page
            query = select(Experience).offset(offset).limit(pagination.per_page)
    """
    
    def __init__(
        self,
        page: int = 1,
        per_page: int = 20,
    ):
        self.page = max(1, page)  # Ensure page >= 1
        self.per_page = min(100, max(1, per_page))  # Limit per_page between 1-100
    
    @property
    def offset(self) -> int:
        """Get offset for database query."""
        return (self.page - 1) * self.per_page
    
    @property
    def limit(self) -> int:
        """Get limit for database query."""
        return self.per_page


__all__ = [
    "APIResponse",
    "PaginatedResponse",
    "create_response",
    "create_paginated_response",
    "slugify",
    "truncate_text",
    "PaginationParams",
]

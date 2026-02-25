"""
LocalGems shared utilities module.

Contains common utilities and helpers used across modules.
"""

from app.shared.utils import (
    APIResponse,
    PaginatedResponse,
    PaginationParams,
    create_paginated_response,
    create_response,
    slugify,
    truncate_text,
)

__all__ = [
    "APIResponse",
    "PaginatedResponse",
    "PaginationParams",
    "create_response",
    "create_paginated_response",
    "slugify",
    "truncate_text",
]

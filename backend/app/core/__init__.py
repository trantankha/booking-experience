"""
LocalGems core module.

Contains shared core functionality:
- Configuration (settings)
- Database setup
- Authentication & Security
- Exception handling
- Logging
"""

from app.core.config import get_settings, settings
from app.core.database import Base, DatabaseSession
from app.core.exceptions import LocalGemsException
from app.core.logger import get_logger, setup_logging
from app.core.security import PasswordManager, TokenManager

__all__ = [
    "settings",
    "get_settings",
    "Base",
    "DatabaseSession",
    "LocalGemsException",
    "get_logger",
    "setup_logging",
    "PasswordManager",
    "TokenManager",
]

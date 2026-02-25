"""
Security utilities for LocalGems API.

Handles JWT token generation/validation, password hashing, and authentication.
"""

from datetime import datetime, timedelta, timezone
from typing import Any, Optional

from jose import JWTError, jwt
from passlib.context import CryptContext

from app.core.config import settings
from app.core.exceptions import InvalidTokenError, TokenExpiredError
from app.core.logger import get_logger

logger = get_logger(__name__)

# Password hashing configuration
pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto",
)


class PasswordManager:
    """
    Manages password hashing and verification.
    
    Uses bcrypt for secure password hashing with automatic work factor adjustment.
    """
    
    @staticmethod
    def hash_password(password: str) -> str:
        """
        Hash a plaintext password using bcrypt.

        bcrypt has a hard 72-byte limit on raw input. We pass the password as
        a plain str so passlib can handle encoding internally. Password length
        should be validated at the schema layer (max 72 chars) before reaching here.
        
        Args:
            password: Plaintext password to hash (max 72 characters)
            
        Returns:
            Hashed password suitable for storage
        """
        return pwd_context.hash(password)
    
    @staticmethod
    def verify_password(plaintext: str, hashed: str) -> bool:
        """
        Verify plaintext password against stored hash.
        
        Args:
            plaintext: User-provided password
            hashed: Stored hashed password
            
        Returns:
            True if passwords match, False otherwise
        """
        return pwd_context.verify(plaintext, hashed)


class TokenManager:
    """
    Manages JWT token creation and validation.
    
    Supports both access tokens (short-lived) and refresh tokens (long-lived).
    """
    
    @staticmethod
    def create_access_token(
        subject: Any,
        expires_delta: Optional[timedelta] = None,
        extra_claims: Optional[dict[str, Any]] = None,
    ) -> str:
        """
        Create a JWT access token.
        
        Args:
            subject: Token subject (typically user_id)
            expires_delta: Expiration time delta (uses config default if None)
            extra_claims: Additional claims to include in token
            
        Returns:
            Signed JWT token
            
        Example:
            token = TokenManager.create_access_token(
                subject=user_id,
                extra_claims={"role": "admin"}
            )
        """
        if expires_delta is None:
            expires_delta = timedelta(
                minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
            )
        
        return TokenManager._create_token(
            subject=subject,
            expires_delta=expires_delta,
            extra_claims=extra_claims,
        )
    
    @staticmethod
    def create_refresh_token(
        subject: Any,
        expires_delta: Optional[timedelta] = None,
    ) -> str:
        """
        Create a JWT refresh token.
        
        Args:
            subject: Token subject (typically user_id)
            expires_delta: Expiration time delta (uses config default if None)
            
        Returns:
            Signed JWT refresh token
        """
        if expires_delta is None:
            expires_delta = timedelta(
                days=settings.REFRESH_TOKEN_EXPIRE_DAYS
            )
        
        return TokenManager._create_token(
            subject=subject,
            expires_delta=expires_delta,
            extra_claims={"type": "refresh"},
        )
    
    @staticmethod
    def _create_token(
        subject: Any,
        expires_delta: timedelta,
        extra_claims: Optional[dict[str, Any]] = None,
    ) -> str:
        """
        Internal method to create JWT tokens.
        
        Args:
            subject: Token subject
            expires_delta: Expiration time delta
            extra_claims: Additional claims
            
        Returns:
            Signed JWT token
        """
        now = datetime.now(timezone.utc)
        expires = now + expires_delta
        
        to_encode: dict[str, Any] = {
            "sub": str(subject),
            "iat": now,
            "exp": expires,
        }
        
        if extra_claims:
            to_encode.update(extra_claims)
        
        encoded_jwt = jwt.encode(
            to_encode,
            settings.SECRET_KEY,
            algorithm=settings.ALGORITHM,
        )
        
        return encoded_jwt
    
    @staticmethod
    def decode_token(token: str) -> dict[str, Any]:
        """
        Decode and validate JWT token.
        
        Args:
            token: JWT token to decode
            
        Returns:
            Decoded token payload
            
        Raises:
            InvalidTokenError: If token is malformed
            TokenExpiredError: If token has expired
        """
        try:
            payload = jwt.decode(
                token,
                settings.SECRET_KEY,
                algorithms=[settings.ALGORITHM],
            )
            return payload
        except JWTError as e:
            logger.warning("Invalid token", exc_info=e)
            raise InvalidTokenError()
        except Exception as e:
            logger.error("Token decode error", exc_info=e)
            raise InvalidTokenError()
    
    @staticmethod
    def extract_subject(token: str) -> str:
        """
        Extract subject from token without full validation.
        
        Args:
            token: JWT token
            
        Returns:
            Token subject (typically user_id)
            
        Raises:
            InvalidTokenError: If token is invalid
        """
        try:
            payload = TokenManager.decode_token(token)
            subject = payload.get("sub")
            if not subject:
                raise InvalidTokenError()
            return subject
        except Exception:
            raise InvalidTokenError()


__all__ = [
    "PasswordManager",
    "TokenManager",
    "pwd_context",
]

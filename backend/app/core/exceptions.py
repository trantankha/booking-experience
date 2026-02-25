"""
Custom exception classes for LocalGems API.

All custom exceptions are mapped to HTTP status codes
and include proper error context for clients.
"""

from typing import Any, Optional

from fastapi import status


class LocalGemsException(Exception):
    """
    Base exception class for all LocalGems custom exceptions.
    
    Attributes:
        status_code: HTTP status code
        detail: Human-readable error message
        error_code: Machine-readable error identifier
        context: Additional context data
    """
    
    def __init__(
        self,
        detail: str,
        status_code: int = status.HTTP_500_INTERNAL_SERVER_ERROR,
        error_code: str = "INTERNAL_ERROR",
        context: Optional[dict[str, Any]] = None,
    ):
        self.detail = detail
        self.status_code = status_code
        self.error_code = error_code
        self.context = context or {}
        super().__init__(detail)


# ============================================================================
# Authentication & Authorization Exceptions
# ============================================================================


class AuthenticationError(LocalGemsException):
    """Raised when authentication fails."""
    
    def __init__(
        self,
        detail: str = "Authentication failed",
        context: Optional[dict[str, Any]] = None,
    ):
        super().__init__(
            detail=detail,
            status_code=status.HTTP_401_UNAUTHORIZED,
            error_code="AUTHENTICATION_ERROR",
            context=context,
        )


class InvalidCredentialsError(AuthenticationError):
    """Raised when provided credentials are invalid."""
    
    def __init__(self, context: Optional[dict[str, Any]] = None):
        super().__init__(
            detail="Invalid email or password",
            context=context,
        )


class InvalidTokenError(AuthenticationError):
    """Raised when JWT token is invalid or expired."""
    
    def __init__(self, detail: str = "Invalid or expired token"):
        super().__init__(detail=detail)


class TokenExpiredError(AuthenticationError):
    """Raised when JWT token has expired."""
    
    def __init__(self):
        super().__init__(detail="Token has expired")


class AuthorizationError(LocalGemsException):
    """Raised when user lacks required permissions."""
    
    def __init__(
        self,
        detail: str = "You do not have permission to perform this action",
        context: Optional[dict[str, Any]] = None,
    ):
        super().__init__(
            detail=detail,
            status_code=status.HTTP_403_FORBIDDEN,
            error_code="AUTHORIZATION_ERROR",
            context=context,
        )


# ============================================================================
# Resource Not Found Exceptions
# ============================================================================


class ResourceNotFoundError(LocalGemsException):
    """Raised when requested resource does not exist."""
    
    def __init__(
        self,
        resource_type: str,
        resource_id: Any,
        context: Optional[dict[str, Any]] = None,
    ):
        detail = f"{resource_type} with ID {resource_id} not found"
        super().__init__(
            detail=detail,
            status_code=status.HTTP_404_NOT_FOUND,
            error_code="RESOURCE_NOT_FOUND",
            context=context or {"resource_type": resource_type, "resource_id": resource_id},
        )


class UserNotFoundError(ResourceNotFoundError):
    """Raised when user does not exist."""
    
    def __init__(self, user_id: Any):
        super().__init__("User", user_id)


class ExperienceNotFoundError(ResourceNotFoundError):
    """Raised when experience does not exist."""
    
    def __init__(self, experience_id: Any):
        super().__init__("Experience", experience_id)


class BookingNotFoundError(ResourceNotFoundError):
    """Raised when booking does not exist."""
    
    def __init__(self, booking_id: Any):
        super().__init__("Booking", booking_id)


# ============================================================================
# Validation Exceptions
# ============================================================================


class ValidationError(LocalGemsException):
    """Raised when input validation fails."""
    
    def __init__(
        self,
        detail: str,
        context: Optional[dict[str, Any]] = None,
    ):
        super().__init__(
            detail=detail,
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            error_code="VALIDATION_ERROR",
            context=context,
        )


class DuplicateResourceError(ValidationError):
    """Raised when trying to create duplicate resource."""
    
    def __init__(
        self,
        resource_type: str,
        field: str,
        value: Any,
    ):
        detail = f"{resource_type} with {field}='{value}' already exists"
        super().__init__(
            detail=detail,
            context={"resource_type": resource_type, "field": field, "value": value},
        )


class InvalidSlugError(ValidationError):
    """Raised when slug format is invalid."""
    
    def __init__(self, slug: str):
        super().__init__(
            detail=f"Invalid slug format: {slug}",
            context={"slug": slug},
        )


# ============================================================================
# Business Logic Exceptions
# ============================================================================


class BookingError(LocalGemsException):
    """Base exception for booking-related errors."""
    
    def __init__(
        self,
        detail: str,
        context: Optional[dict[str, Any]] = None,
    ):
        super().__init__(
            detail=detail,
            status_code=status.HTTP_400_BAD_REQUEST,
            error_code="BOOKING_ERROR",
            context=context,
        )


class BookingCapacityError(BookingError):
    """Raised when experience booking capacity is exceeded."""
    
    def __init__(self, context: Optional[dict[str, Any]] = None):
        super().__init__(
            detail="Experience is fully booked for the selected time slot",
            context=context,
        )


class SlotUnavailableError(BookingError):
    """Raised when selected slot is no longer available."""
    
    def __init__(self, slot_id: Any):
        super().__init__(
            detail="The selected time slot is no longer available",
            context={"slot_id": slot_id},
        )


class DuplicateBookingError(BookingError):
    """Raised when user already has a booking for same experience/slot."""
    
    def __init__(self):
        super().__init__(
            detail="You have already booked this experience for the selected time slot",
        )


class PaymentError(LocalGemsException):
    """Base exception for payment-related errors."""
    
    def __init__(
        self,
        detail: str,
        context: Optional[dict[str, Any]] = None,
    ):
        super().__init__(
            detail=detail,
            status_code=status.HTTP_400_BAD_REQUEST,
            error_code="PAYMENT_ERROR",
            context=context,
        )


class PaymentFailedError(PaymentError):
    """Raised when payment transaction fails."""
    
    def __init__(self, reason: str, context: Optional[dict[str, Any]] = None):
        super().__init__(
            detail=f"Payment failed: {reason}",
            context=context,
        )


# ============================================================================
# External Service Exceptions
# ============================================================================


class ExternalServiceError(LocalGemsException):
    """Raised when external service (payment, storage, etc.) fails."""
    
    def __init__(
        self,
        service_name: str,
        detail: str = "External service error",
        context: Optional[dict[str, Any]] = None,
    ):
        super().__init__(
            detail=f"{service_name}: {detail}",
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            error_code="EXTERNAL_SERVICE_ERROR",
            context=context or {"service_name": service_name},
        )


# ============================================================================
# Rate Limiting Exceptions
# ============================================================================


class RateLimitExceededError(LocalGemsException):
    """Raised when rate limit is exceeded."""
    
    def __init__(self, retry_after: int = 60):
        super().__init__(
            detail="Rate limit exceeded. Please try again later.",
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            error_code="RATE_LIMIT_EXCEEDED",
            context={"retry_after": retry_after},
        )


# ============================================================================
# Database Exceptions
# ============================================================================


class DatabaseError(LocalGemsException):
    """Raised when database operation fails."""
    
    def __init__(
        self,
        detail: str = "Database operation failed",
        context: Optional[dict[str, Any]] = None,
    ):
        super().__init__(
            detail=detail,
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            error_code="DATABASE_ERROR",
            context=context,
        )


class TransactionError(DatabaseError):
    """Raised when database transaction fails."""
    
    def __init__(self, detail: str = "Transaction failed"):
        super().__init__(detail)

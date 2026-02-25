from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.modules.auth.router import router as auth_router
from app.modules.users.router import router as users_router
from app.modules.experiences.router import router as experiences_router
from app.core import (
    DatabaseSession,
    LocalGemsException,
    get_logger,
    settings,
)
from app.core.logger import LoggingMiddleware
from app.shared import create_response

logger = get_logger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info(
        "Application starting",
        environment=settings.ENVIRONMENT,
        debug=settings.DEBUG,
    )
    
    DatabaseSession.initialize()
    
    logger.info("Application startup complete")
    
    yield
    
    # Shutdown
    logger.info("Application shutting down")
    
    await DatabaseSession.close()
    
    logger.info("Application shutdown complete")


def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.PROJECT_NAME,
        description=settings.PROJECT_DESCRIPTION,
        version=settings.PROJECT_VERSION,
        debug=settings.DEBUG,
        lifespan=lifespan,
    )
    
    
    # CORS Middleware
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS,
        allow_credentials=settings.CORS_CREDENTIALS,
        allow_methods=settings.CORS_METHODS,
        allow_headers=settings.CORS_HEADERS,
    )
    
    # Request logging middleware
    app.add_middleware(LoggingMiddleware)
    
    
    @app.exception_handler(LocalGemsException)
    async def localgems_exception_handler(
        request: Request,
        exc: LocalGemsException,
    ) -> JSONResponse:
        """Handle custom LocalGems exceptions."""
        logger.warning(
            "LocalGems exception",
            error_code=exc.error_code,
            status_code=exc.status_code,
            detail=exc.detail,
        )
        
        return JSONResponse(
            status_code=exc.status_code,
            content={
                "data": None,
                "meta": {
                    "status": "error",
                    "error_code": exc.error_code,
                    "context": exc.context,
                },
                "message": exc.detail,
            },
        )
    
    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(
        request: Request,
        exc: RequestValidationError,
    ) -> JSONResponse:
        """Handle Pydantic validation errors."""
        logger.warning("Validation error", errors=exc.errors())
        
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            content={
                "data": None,
                "meta": {
                    "status": "error",
                    "error_code": "VALIDATION_ERROR",
                    "errors": exc.errors(),
                },
                "message": "Request validation failed",
            },
        )
    
    @app.exception_handler(Exception)
    async def general_exception_handler(
        request: Request,
        exc: Exception,
    ) -> JSONResponse:
        """Handle unexpected exceptions."""
        logger.error("Unhandled exception", exc_info=exc)
        
        # In production, don't expose internal error details
        detail = (
            str(exc)
            if settings.DEBUG
            else "An unexpected error occurred"
        )
        
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={
                "data": None,
                "meta": {
                    "status": "error",
                    "error_code": "INTERNAL_ERROR",
                },
                "message": detail,
            },
        )
    
    @app.get("/health", tags=["Health"])
    async def health_check():
        """Health check endpoint for monitoring and load balancers."""
        return create_response(
            data={"status": "healthy"},
            message="Service is healthy",
        )
    
    @app.get("/", tags=["Root"])
    async def root():
        """API root endpoint with basic info."""
        return create_response(
            data={
                "name": settings.PROJECT_NAME,
                "version": settings.PROJECT_VERSION,
                "docs": "/docs",
                "openapi": "/openapi.json",
            },
            message=f"Welcome to {settings.PROJECT_NAME}",
        )
    
    # API v1 routes
    app.include_router(auth_router, prefix=f"{settings.API_V1_PREFIX}/auth", tags=["Authentication"])
    app.include_router(users_router, prefix=f"{settings.API_V1_PREFIX}/users", tags=["Users"])
    app.include_router(experiences_router, prefix=f"{settings.API_V1_PREFIX}/experiences", tags=["Experiences"])

    logger.info("FastAPI application created and configured")
    
    return app


# Create the application instance
app = create_app()


if __name__ == "__main__":
    import uvicorn
    
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG,
        log_level=settings.LOG_LEVEL.lower(),
    )

"""Health check routes."""

from fastapi import APIRouter

from app.core.config import get_settings

router = APIRouter(tags=["health"])


@router.get("/api/health")
def health_check() -> dict[str, str]:
    """Return a simple status payload to confirm the API is running."""
    settings = get_settings()
    return {
        "status": "healthy",
        "application": settings.app_name,
    }

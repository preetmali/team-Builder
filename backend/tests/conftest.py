"""Shared pytest fixtures and isolated test configuration."""

from collections.abc import Iterator

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from app.core.config import get_settings
from app.main import create_app

SETTINGS_ENV_VARS = (
    "APP_NAME",
    "APP_VERSION",
    "DEBUG",
    "CORS_ORIGINS",
)


@pytest.fixture(autouse=True)
def isolated_environment(monkeypatch: pytest.MonkeyPatch, tmp_path) -> Iterator[None]:
    """Isolate each test from local `.env` files and real environment variables."""
    monkeypatch.chdir(tmp_path)

    for var in SETTINGS_ENV_VARS:
        monkeypatch.delenv(var, raising=False)

    get_settings.cache_clear()
    yield
    get_settings.cache_clear()


@pytest.fixture
def app() -> FastAPI:
    """Create a fresh application using the isolated test configuration."""
    return create_app()


@pytest.fixture
def client(app: FastAPI) -> Iterator[TestClient]:
    """Return an in-process TestClient (no external server required)."""
    with TestClient(app) as test_client:
        yield test_client

"""Tests for CORS behavior of the FastAPI application."""

import pytest
from fastapi.testclient import TestClient

from app.core.config import get_settings
from app.main import create_app


def _client_with_origins(monkeypatch: pytest.MonkeyPatch, origins: str) -> TestClient:
    monkeypatch.setenv("CORS_ORIGINS", origins)
    get_settings.cache_clear()
    return TestClient(create_app())


def test_configured_localhost_origin_is_allowed(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    with _client_with_origins(monkeypatch, "http://localhost:3000") as client:
        response = client.get(
            "/api/health",
            headers={"Origin": "http://localhost:3000"},
        )

    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == "http://localhost:3000"


def test_default_localhost_origins_are_allowed(client: TestClient) -> None:
    response = client.get(
        "/api/health",
        headers={"Origin": "http://localhost:3000"},
    )

    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == "http://localhost:3000"


def test_unconfigured_origin_is_not_granted_cors_access(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    with _client_with_origins(monkeypatch, "http://localhost:3000") as client:
        response = client.get(
            "/api/health",
            headers={"Origin": "http://evil.example.com"},
        )

    assert response.status_code == 200
    assert "access-control-allow-origin" not in response.headers


def test_unconfigured_origin_preflight_is_rejected(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    with _client_with_origins(monkeypatch, "http://localhost:3000") as client:
        response = client.options(
            "/api/health",
            headers={
                "Origin": "http://evil.example.com",
                "Access-Control-Request-Method": "GET",
            },
        )

    assert response.status_code == 400
    assert "access-control-allow-origin" not in response.headers


def test_preflight_request_for_configured_origin(client: TestClient) -> None:
    response = client.options(
        "/api/health",
        headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "GET",
            "Access-Control-Request-Headers": "content-type",
        },
    )

    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == "http://localhost:3000"
    assert response.headers.get("access-control-allow-credentials") == "true"
    allowed_methods = response.headers.get("access-control-allow-methods", "")
    assert "GET" in allowed_methods
    allowed_headers = response.headers.get("access-control-allow-headers", "").lower()
    assert "content-type" in allowed_headers

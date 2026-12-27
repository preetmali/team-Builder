"""Tests for the GET /api/health endpoint."""

from fastapi.testclient import TestClient


def test_health_returns_200(client: TestClient) -> None:
    response = client.get("/api/health")
    assert response.status_code == 200


def test_health_returns_healthy_status(client: TestClient) -> None:
    response = client.get("/api/health")
    assert response.json()["status"] == "healthy"


def test_health_returns_application_name(client: TestClient) -> None:
    response = client.get("/api/health")
    assert response.json()["application"] == "Team Builder API"


def test_health_returns_valid_json(client: TestClient) -> None:
    response = client.get("/api/health")
    assert response.headers["content-type"].startswith("application/json")
    body = response.json()
    assert isinstance(body, dict)
    assert body == {"status": "healthy", "application": "Team Builder API"}

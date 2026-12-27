"""Tests for application settings loaded via pydantic-settings."""

import pytest

from app.core.config import Settings


def test_default_settings() -> None:
    settings = Settings(_env_file=None)

    assert settings.app_name == "Team Builder API"
    assert settings.app_version == "0.1.0"
    assert settings.debug is False


def test_settings_loaded_from_environment(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("APP_NAME", "Custom Team API")
    monkeypatch.setenv("APP_VERSION", "2.0.0")
    monkeypatch.setenv("DEBUG", "true")

    settings = Settings(_env_file=None)

    assert settings.app_name == "Custom Team API"
    assert settings.app_version == "2.0.0"
    assert settings.debug is True


def test_cors_origin_parsing_trims_and_skips_empty(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv(
        "CORS_ORIGINS",
        " http://localhost:3000 , ,http://127.0.0.1:3000 , ",
    )

    settings = Settings(_env_file=None)

    assert settings.cors_origin_list == [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ]


def test_multiple_cors_origins(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv(
        "CORS_ORIGINS",
        "http://localhost:3000,http://localhost:4000,https://example.com",
    )

    settings = Settings(_env_file=None)

    assert settings.cors_origin_list == [
        "http://localhost:3000",
        "http://localhost:4000",
        "https://example.com",
    ]


def test_empty_cors_configuration(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("CORS_ORIGINS", "")

    settings = Settings(_env_file=None)

    assert settings.cors_origin_list == []


def test_whitespace_only_cors_configuration(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("CORS_ORIGINS", "   ,  ,  ")

    settings = Settings(_env_file=None)

    assert settings.cors_origin_list == []

from pydantic import ValidationError
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
    )

    database_url: str = (
        "postgresql://financeflow:financeflow@localhost:5432/financeflow"
    )
    cors_origins: str = "http://localhost:5173"
    api_prefix: str = "/api/v1"

    # No default on purpose: a missing secret must fail startup rather
    # than silently falling back to a predictable/hardcoded value.
    jwt_secret_key: str

    @property
    def cors_origins_list(self) -> list[str]:
        return [
            origin.strip()
            for origin in self.cors_origins.split(",")
            if origin.strip()
        ]


try:
    settings = Settings()
except ValidationError as exc:
    if any(error["loc"] == ("jwt_secret_key",) for error in exc.errors()):
        raise RuntimeError(
            "JWT_SECRET_KEY is not set. Generate one with: "
            'python3 -c "import secrets; print(secrets.token_hex(32))" '
            "and add it to backend/.env as JWT_SECRET_KEY=<value>."
        ) from exc
    raise

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Runtime configuration, overridable via environment variables or a .env file."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "sqlite:///./querybase.db"
    cors_origins: list[str] = ["http://localhost:3000"]

    # Crawler limits (used when a site is connected by URL)
    crawl_max_pages: int = 20
    crawl_timeout_seconds: float = 10.0

    # A question is "answered" when the best retrieval score clears this bar.
    # Anything below it is logged as a content gap.
    answer_score_threshold: float = 0.12


settings = Settings()

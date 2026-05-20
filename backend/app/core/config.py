from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    APP_NAME: str = "自在谷AI康养管家"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False

    # Database
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/zizaigu"

    # Redis
    REDIS_URL: str = "redis://localhost:6379/0"

    # JWT
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days

    # Hermes Agent
    HERMES_AGENT_URL: str = "http://localhost:8765"
    HERMES_AGENT_API_KEY: Optional[str] = None

    # SMS (placeholder)
    SMS_API_KEY: Optional[str] = None
    SMS_API_SECRET: Optional[str] = None

    class Config:
        env_file = ".env"


settings = Settings()

"""
Samiksha Backend - Application Configuration
"""
from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""
    
    # App info
    APP_NAME: str = "Samiksha District Dashboard"
    APP_VERSION: str = "1.0.0-poc"
    DEBUG: bool = True
    
    # Database
    DATABASE_URL: str = "postgresql://samiksha:samiksha@localhost:5432/samiksha_db"
    
    # Redis
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # JWT Auth
    SECRET_KEY: str = "samiksha-poc-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 480  # 8 hours
    
    # Gemini AI
    GEMINI_API_KEY: str = ""
    
    # External APIs
    IMD_WEATHER_API_URL: str = "https://api.open-meteo.com/v1/forecast"
    
    # File uploads
    UPLOAD_DIR: str = "/tmp/samiksha_uploads"
    MAX_UPLOAD_SIZE_MB: int = 10
    
    class Config:
        env_file = ".env"
        case_sensitive = True


@lru_cache
def get_settings() -> Settings:
    """Get cached settings instance."""
    return Settings()

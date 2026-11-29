import os
from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    PROJECT_NAME: str = "PulseGuard AI Hospital Assistant API"
    PORT: int = 8000
    HOST: str = "0.0.0.0"
    CORS_ORIGINS: List[str] = [
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://localhost:8000"
    ]
    DATABASE_URL: str = "sqlite:///./hospital.db"
    GEMINI_API_KEY: str = ""
    AI_MODEL: str = "gemini-2.5-flash"

    class Config:
        env_file = ".env"
        extra = "allow"

settings = Settings()

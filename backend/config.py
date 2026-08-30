from pathlib import Path
from typing import List, Union

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Server Configuration
    HOST: str = "127.0.0.1"
    PORT: int = 8000

    # Crawling Limits
    REQUEST_TIMEOUT: float = 15.0
    REQUEST_DELAY: float = 1.0
    MAX_PAGES: int = 100
    MAX_DEPTH: int = 10
    MAX_RETRIES: int = 3
    MAX_CONCURRENCY: int = 5

    # Size Protections (in Bytes)
    MAX_IMAGE_SIZE: int = 10 * 1024 * 1024  # 10 MB
    MAX_RESPONSE_SIZE: int = 50 * 1024 * 1024  # 50 MB

    # Storage & Scope
    SAVE_RAW_HTML: bool = False
    ALLOW_SUBDOMAINS: bool = False
    ALLOW_PRIVATE_IPS: bool = True  # Enable local host (127.0.0.1/localhost) crawling

    # CORS Allowed Origins
    ALLOWED_ORIGINS: Union[List[str], str] = ["http://localhost:8000", "http://127.0.0.1:8000"]

    # Storage Paths
    BASE_DIR: Path = Path(__file__).resolve().parent.parent
    DATA_DIR: Path = BASE_DIR / "data"
    IMAGES_DIR: Path = DATA_DIR / "images"
    OUTPUT_DIR: Path = DATA_DIR / "output"
    LOGS_DIR: Path = DATA_DIR / "logs"
    FRONTEND_DIR: Path = BASE_DIR / "frontend"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

    def create_dirs(self) -> None:
        """Create storage directories if they do not exist."""
        for directory in [self.DATA_DIR, self.IMAGES_DIR, self.OUTPUT_DIR, self.LOGS_DIR]:
            directory.mkdir(parents=True, exist_ok=True)

    def get_allowed_origins_list(self) -> List[str]:
        """Parse ALLOWED_ORIGINS into a clean list of strings."""
        if isinstance(self.ALLOWED_ORIGINS, str):
            return [origin.strip() for origin in self.ALLOWED_ORIGINS.split(",") if origin.strip()]
        return self.ALLOWED_ORIGINS


settings = Settings()

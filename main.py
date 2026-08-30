import os
import socket
import sys

# Ensure project root is in sys.path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import uvicorn

from backend.config import settings


def get_available_port(host: str, port: int) -> int:
    """Return the provided port if it is free, or a fallback port that is available."""
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as probe:
        probe.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            probe.bind((host, port))
        except OSError:
            probe.bind((host, 0))
        return probe.getsockname()[1]


def start_server():
    """Bootstraps the Uvicorn development server on the configured host/port."""
    # Ensure all required directories are verified and created
    settings.create_dirs()

    port = get_available_port(settings.HOST, settings.PORT)

    print("\n" + "=" * 60)
    print("                WEB SCRAPPER BACKEND SYSTEM")
    print("=" * 60)
    print(f"  Server URL:    http://{settings.HOST}:{port}")
    print(f"  API Docs:      http://{settings.HOST}:{port}/docs")
    print(f"  Data Folder:   {settings.DATA_DIR}")
    print("=" * 60 + "\n")

    uvicorn.run(
        "backend.app:app",
        host=settings.HOST,
        port=port,
        reload=False,  # Set to False to prevent duplicate log channels in simple executions
        log_level="info"
    )


if __name__ == "__main__":
    start_server()

import os
import sys

# Ensure root directory is in sys.path for test discovery
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import pytest
from fastapi.testclient import TestClient
from backend.app import app


@pytest.fixture
def client():
    """FastAPI TestClient fixture."""
    return TestClient(app)

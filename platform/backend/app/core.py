"""Local-first settings."""
import os
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[1]
DATA_DIR = Path(os.getenv("EVERYTHING_HUB_DATA_DIR", BACKEND_DIR / "data"))
DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{(DATA_DIR / 'everything_hub.db').as_posix()}")
APP_NAME = "Everything Hub API"
APP_VERSION = "0.1.0"

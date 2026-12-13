"""FastAPI application."""
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from app import models  # register metadata
from app.core import APP_NAME, APP_VERSION
from app.db import Base, engine

@asynccontextmanager
async def lifespan(_: FastAPI):
    # Temporary for the empty scaffold; replace with Alembic migrations before real data.
    Base.metadata.create_all(bind=engine)
    yield

app = FastAPI(title=APP_NAME, version=APP_VERSION, description="Local-first personal dashboard API.", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"],
)

@app.get("/", tags=["system"])
def root():
    return {"name": APP_NAME, "version": APP_VERSION, "docs": "/docs"}

@app.get("/api/v1/health", tags=["system"])
def health():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))
    return {"status": "ok", "database": "connected"}

@app.get("/api/v1/meta", tags=["system"])
def meta():
    return {"name": APP_NAME, "version": APP_VERSION, "stage": "foundation"}

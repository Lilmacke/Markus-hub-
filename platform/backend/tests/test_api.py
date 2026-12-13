from fastapi.testclient import TestClient
from app.main import app

def test_root():
    with TestClient(app) as client:
        response = client.get("/")
    assert response.status_code == 200
    assert response.json()["name"] == "Everything Hub API"

def test_health():
    with TestClient(app) as client:
        response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "database": "connected"}

def test_meta():
    with TestClient(app) as client:
        response = client.get("/api/v1/meta")
    assert response.status_code == 200
    assert response.json()["stage"] == "foundation"

from fastapi.testclient import TestClient
from iqlabs_api.main import app

client = TestClient(app)

def test_health_ok():
    r = client.get("/healthz")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}

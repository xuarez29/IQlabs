from fastapi.testclient import TestClient
from iqlabs_api.main import app
from iqlabs_api.core.settings import settings
import io

client = TestClient(app)

def _fake_pdf_bytes() -> bytes:
    # PDF mínimo válido
    return b"%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF"

def test_upload_ok():
    files = {"file": ("demo.pdf", io.BytesIO(_fake_pdf_bytes()), "application/pdf")}
    r = client.post("/documents/upload", files=files)
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["status"] == "RECEIVED"
    assert body["filename"] == "demo.pdf"
    assert body["content_type"] == "application/pdf"
    assert body["size_bytes"] > 0

def test_upload_wrong_mime():
    files = {"file": ("x.txt", io.BytesIO(b"hello"), "text/plain")}
    r = client.post("/documents/upload", files=files)
    assert r.status_code == 415
    detail = r.json()["detail"]
    assert detail["code"] == "UNSUPPORTED_MEDIA_TYPE"
    assert "Solo PDFs" in detail["msg"]

def test_upload_too_large():
    big_bytes = b"0" * (settings.max_upload_mb * 1024 * 1024 + 1)
    files = {"file": ("big.pdf", io.BytesIO(big_bytes), "application/pdf")}
    r = client.post("/documents/upload", files=files)
    assert r.status_code == 413
    detail = r.json()["detail"]
    assert detail["code"] == "FILE_TOO_LARGE"

from __future__ import annotations

import io
import os
from fastapi.testclient import TestClient

from iqlabs_api.main import app
from iqlabs_api.core.settings import settings

client = TestClient(app)

PDF_MIME = "application/pdf"
UPLOAD_URL = "/documents/upload"


def test_upload_at_size_limit_allows():
    """Un PDF exactamente del tamaño límite debe ser aceptado (200)."""
    limit_mb = settings.max_upload_mb
    size_bytes = limit_mb * 1024 * 1024  # exact boundary
    # Contenido dummy del tamaño exacto
    content = b"%PDF-1.4\n" + b"\x00" * (size_bytes - len(b"%PDF-1.4\n"))
    files = {"file": ("limit.pdf", io.BytesIO(content), PDF_MIME)}

    resp = client.post(UPLOAD_URL, files=files)
    assert resp.status_code == 200, resp.text
    data = resp.json()
    assert data["status"] == "RECEIVED"
    assert data["filename"] == "limit.pdf"
    assert data["size_bytes"] == size_bytes
    assert data["content_type"] == PDF_MIME


def test_upload_empty_pdf_ok_and_reports_zero_bytes():
    """Un PDF vacío (0 bytes) hoy pasa y debe reportar size_bytes=0."""
    files = {"file": ("empty.pdf", io.BytesIO(b""), PDF_MIME)}

    resp = client.post(UPLOAD_URL, files=files)
    assert resp.status_code == 200, resp.text
    data = resp.json()
    assert data["status"] == "RECEIVED"
    assert data["filename"] == "empty.pdf"
    assert data["size_bytes"] == 0
    assert data["content_type"] == PDF_MIME


def test_upload_weird_filename_preserved():
    """Nombres con espacios, unicode y símbolos deben preservarse en la respuesta."""
    weird_name = "R E S Ú L T 🧪 (v1) — análisis final.pdf"
    payload = b"%PDF-1.4\n%%EOF\n"
    files = {"file": (weird_name, io.BytesIO(payload), PDF_MIME)}

    resp = client.post(UPLOAD_URL, files=files)
    assert resp.status_code == 200, resp.text
    data = resp.json()
    # La API devuelve el nombre que recibe
    assert data["filename"] == weird_name
    assert data["size_bytes"] == len(payload)
    assert data["content_type"] == PDF_MIME

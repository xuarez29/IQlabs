"""Orquesta el pipeline de ingestión de documentos.

Esta versión inicial solo realiza validaciones básicas y devuelve resultados simulados.
"""

from __future__ import annotations

import uuid
from dataclasses import dataclass
from pathlib import Path

import structlog
from fastapi import UploadFile

from iqlabs_api.core.settings import settings
from iqlabs_api.models.document import DocumentStatus, UploadResponse
from iqlabs_api.services.catalog import get_version_hash

LOGGER = structlog.get_logger()


@dataclass
class PipelineResult:
    document_id: str
    status: DocumentStatus
    errors: list[str]
    preview_panel: list[dict[str, str]]
    queued: bool = False


async def handle_upload(file: UploadFile) -> UploadResponse:
    """Valida tamaño/MIME y deja listo el flujo de procesamiento."""
    document_id = uuid.uuid4().hex
    errors: list[str] = []

    content_type = file.content_type or "application/octet-stream"
    if content_type not in {"application/pdf"}:
        errors.append("UNSUPPORTED_MIME")

    file_size_mb = await _measure_size_mb(file)
    LOGGER.info(
        "upload_received",
        document_id=document_id,
        filename=file.filename,
        content_type=content_type,
        size_mb=file_size_mb,
    )

    if file_size_mb > settings.max_pdf_size_mb:
        LOGGER.warning(
            "pdf_too_large", document_id=document_id, size_mb=file_size_mb
        )
        return UploadResponse(
            document_id=document_id,
            status=DocumentStatus.QUEUED,
            errors=["PDF_TOO_LARGE"],
        )

    if "UNSUPPORTED_MIME" in errors:
        return UploadResponse(
            document_id=document_id,
            status=DocumentStatus.ERROR,
            errors=errors,
        )

    # TODO: Guardar archivo en Storage y ejecutar pipeline síncrono.
    # Por ahora, devolvemos un stub para permitir avanzar con el frontend.
    preview_panel = [
        {
            "analyte": "GLUCOSA",
            "value": "95",
            "unit": "mg/dL",
            "status": "NORMAL",
            "provenance": "csv_fallback",
        }
    ]

    LOGGER.info(
        "upload_stub_response",
        document_id=document_id,
        preview_panel_count=len(preview_panel),
        rules_version=get_version_hash(),
    )

    return UploadResponse(
        document_id=document_id,
        status=DocumentStatus.PROCESSING,
        preview_panel=preview_panel,
        errors=errors,
    )


async def _measure_size_mb(file: UploadFile) -> float:
    """Calcula el tamaño del archivo en MB sin perder el stream."""
    await file.seek(0, 2)
    size_bytes = file.file.tell()
    await file.seek(0)
    return round(size_bytes / (1024 * 1024), 4)

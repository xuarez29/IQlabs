from datetime import datetime
from enum import Enum
from typing import Any

from pydantic import BaseModel, Field


class DocumentStatus(str, Enum):
    PENDING = "PENDING"
    PROCESSING = "PROCESSING"
    READY = "READY"
    QUEUED = "QUEUED"
    ERROR = "ERROR"


class UploadResponse(BaseModel):
    document_id: str = Field(..., description="Identificador interno del documento")
    status: DocumentStatus = Field(..., description="Estado del procesamiento")
    errors: list[str] = Field(default_factory=list)
    preview_panel: list[dict[str, Any]] = Field(
        default_factory=list,
        description="Vista rápida de los analitos detectados (máx 10)",
    )
    received_at: datetime = Field(default_factory=datetime.utcnow)

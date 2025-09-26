from fastapi import APIRouter, File, UploadFile, HTTPException, status
from iqlabs_api.core.settings import settings

router = APIRouter(tags=["upload"])

PDF_MIME = "application/pdf"

@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    # Valida MIME
    if (file.content_type or "").lower() != PDF_MIME:
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail={"code": "UNSUPPORTED_MEDIA_TYPE", "msg": "Solo PDFs."},
        )

    # Lee bytes y valida tamaño
    blob = await file.read()
    mb = len(blob) / (1024 * 1024)
    if mb > settings.max_upload_mb:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail={"code": "FILE_TOO_LARGE", "msg": f"Máximo {settings.max_upload_mb} MB."},
        )

    # Stub: aún no parseamos, solo devolvemos metadatos mínimos
    return {
        "status": "RECEIVED",
        "filename": file.filename,
        "size_bytes": len(blob),
        "content_type": file.content_type,
    }

"""Codificación centralizada de errores para el pipeline."""

from enum import Enum


class ErrorCode(str, Enum):
    PARSE_NO_TABLE = "PARSE_NO_TABLE"
    PARSE_BAD_LAYOUT = "PARSE_BAD_LAYOUT"
    OCR_TIMEOUT = "OCR_TIMEOUT"
    OCR_LOW_CONF = "OCR_LOW_CONF"
    UNIT_UNKNOWN = "UNIT_UNKNOWN"
    RANGE_MISSING = "RANGE_MISSING"
    ALIAS_NOT_FOUND = "ALIAS_NOT_FOUND"
    PDF_TOO_LARGE = "PDF_TOO_LARGE"
    PROC_TIMEOUT = "PROC_TIMEOUT"
    STORE_FAIL = "STORE_FAIL"


ERROR_MESSAGES_ES = {
    ErrorCode.PARSE_NO_TABLE: {
        "title": "No encontramos la tabla",
        "cta": "Revisa que el PDF contenga la tabla y vuelve a intentarlo.",
    },
    ErrorCode.PARSE_BAD_LAYOUT: {
        "title": "Formato complejo",
        "cta": "Envíalo a revisión manual o sube otra versión con mejor calidad.",
    },
    ErrorCode.OCR_TIMEOUT: {
        "title": "OCR tardó demasiado",
        "cta": "Te avisaremos por correo cuando termine.",
    },
    ErrorCode.OCR_LOW_CONF: {
        "title": "Texto poco legible",
        "cta": "Sube un PDF más nítido o consulta a tu laboratorio.",
    },
    ErrorCode.UNIT_UNKNOWN: {
        "title": "Unidad desconocida",
        "cta": "Actualiza el diccionario o corrige manualmente.",
    },
    ErrorCode.RANGE_MISSING: {
        "title": "Sin rango de referencia",
        "cta": "Agrega el rango en tu diccionario interno.",
    },
    ErrorCode.ALIAS_NOT_FOUND: {
        "title": "Analito no mapeado",
        "cta": "Revisa la tabla de aliases.",
    },
    ErrorCode.PDF_TOO_LARGE: {
        "title": "PDF demasiado grande",
        "cta": "Te avisaremos cuando lo procese el worker.",
    },
    ErrorCode.PROC_TIMEOUT: {
        "title": "Necesitamos más tiempo",
        "cta": "El documento quedó en cola, recibirás una notificación.",
    },
    ErrorCode.STORE_FAIL: {
        "title": "Error al guardar",
        "cta": "Intenta de nuevo más tarde.",
    },
}

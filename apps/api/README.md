# IQlabs API

Backend en FastAPI para el pipeline clínico de IQlabs.

## Requisitos locales

- Python 3.11+
- Poetry o pip
- Tesseract OCR (`brew install tesseract` en macOS)
- Playwright (`pip install playwright && playwright install chromium`)

## Configuración rápida

```bash
cd apps/api
python -m venv .venv
source .venv/bin/activate
pip install -e .[dev]
playwright install chromium
uvicorn iqlabs_api.main:app --reload --port 8080
```

La API expone:

- `GET /healthz` → healthcheck
- `POST /api/documents/upload` → carga de PDFs (responde 202 con vista previa stub por ahora)

## Estructura

- `src/iqlabs_api/core`: configuración, logging y catálogo de errores.
- `src/iqlabs_api/services`: pipeline de extracción (stub) y carga de catálogos CSV.
- `tests/`: pruebas unitarias básicas para healthcheck y validación de tamaño.

## Pendiente inmediato

- Implementar almacenamiento en Supabase Storage.
- Ejecutar extracción real (pdfplumber/OCR) y normalización.
- Generar reportes HTML/PDF con plantillas.

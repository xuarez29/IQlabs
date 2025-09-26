FROM python:3.11-slim AS base

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PATH="/root/.local/bin:$PATH"

WORKDIR /app

RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    tesseract-ocr \
    tesseract-ocr-spa \
    libgl1 \
    libglib2.0-0 \
    libsm6 \
    libxrender1 \
    libxext6 \
    libxml2 \
    libxslt1.1 \
    libjpeg62-turbo \
    libpng16-16 \
    fonts-liberation \
    && rm -rf /var/lib/apt/lists/*

COPY pyproject.toml setup.cfg ./
COPY src ./src

RUN pip install --upgrade pip && \
    pip install .[dev]

# Instala Chromium y dependencias de Playwright
RUN playwright install --with-deps chromium

EXPOSE 8080

CMD ["uvicorn", "iqlabs_api.main:app", "--host", "0.0.0.0", "--port", "8080"]

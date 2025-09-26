SHELL := /bin/bash

# --- Directorios ---
WEB_DIR := apps/web
API_DIR := apps/api
VENV_DIR := $(API_DIR)/.venv
PY := $(VENV_DIR)/bin/python
PIP := $(VENV_DIR)/bin/pip
VENV_ABS := $(strip $(abspath $(VENV_DIR)))   # <- strip elimina espacios accidentales

.DEFAULT_GOAL := help

.PHONY: help setup setup-web setup-api dev-api dev-web test lint playwright clean-venv check

help:
	@echo "Targets disponibles:"
	@echo "  make setup        -> instala deps web y api (incluye playwright)"
	@echo "  make setup-web    -> pnpm install en $(WEB_DIR)"
	@echo "  make setup-api    -> crea venv e instala requirements en $(API_DIR)"
	@echo "  make dev-api      -> levanta FastAPI en :8000 con reload"
	@echo "  make dev-web      -> levanta Next.js en :3000"
	@echo "  make test         -> pytest del backend usando el venv"
	@echo "  make lint         -> next lint en web"
	@echo "  make playwright   -> instala Chromium para Playwright en el venv"
	@echo "  make clean-venv   -> elimina el venv del API"
	@echo "  make check        -> imprime versiones útiles (debug)"

# -------- Setup completo --------
setup: setup-web setup-api

# -------- Web --------
setup-web:
	cd $(WEB_DIR) && pnpm install

dev-web:
	cd $(WEB_DIR) && pnpm dev

lint:
	cd $(WEB_DIR) && pnpm lint

# -------- API --------
# Crea el venv si no existe
$(VENV_DIR):
	python3 -m venv $(VENV_DIR)

# Instala requirements usando rutas ABSOLUTAS (sin cd)
setup-api: $(VENV_DIR)
	$(PIP) install --upgrade pip
	$(PIP) install -r $(API_DIR)/requirements.txt
	$(PY) -m playwright install --with-deps chromium

# Ejecuta Uvicorn apuntando al directorio de la app para resolver iqlabs_api
dev-api:
	@echo "Iniciando API en :8000…"
	+WATCHFILES_FORCE_POLLING=1 \
	WATCHFILES_IGNORE_PATHS="$(API_DIR)/.venv:$(API_DIR)/.venv/lib:$(API_DIR)/.venv/lib/python3.13/site-packages" \
	$(PY) -m uvicorn \
	  --app-dir $(API_DIR)/src \
	  iqlabs_api.main:app \
	  --reload \
	  --reload-dir $(API_DIR)/src \
	  --reload-include "$(API_DIR)/src/**" \
	  --reload-exclude "$(API_DIR)/.venv/**" \
	  --reload-exclude "**/.venv/**" \
	  --reload-exclude "**/site-packages/**" \
	  --host 0.0.0.0 \
	  --port 8000

print-venv:
	@echo "VENV_DIR=$(VENV_DIR)"
	@echo "VENV_ABS=$(VENV_ABS)"

# Pytest con PYTHONPATH apuntando a src
test:
	PYTHONPATH=$(API_DIR)/src $(PY) -m pytest -q $(API_DIR)/tests

# Instalar Chromium manualmente si hace falta
playwright:
	$(PY) -m playwright install --with-deps chromium

# Limpiar venv del API
clean-venv:
	rm -rf $(VENV_DIR)

# Comprobaciones rápidas
check:
	@echo "Node: " && node -v || true
	@echo "pnpm: " && pnpm -v || true
	@echo "Python (host):" && python3 -V || true
	@echo "Python (venv):" && $(PY) -V || true

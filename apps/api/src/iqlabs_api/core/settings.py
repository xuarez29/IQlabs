from typing import Literal
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    # --- entorno ---
    environment: Literal["local", "staging", "prod"] = "local"
    debug: bool = Field(default=True)

    # --- API ---
    app_name: str = "IQlabs API"
    api_prefix: str = Field(default="/documents")  # <- lo que te falta
    port: int = Field(default=8000)

    # --- Supabase ---
    supabase_url: str | None = None
    supabase_service_role_key: str | None = None
    supabase_bucket: str = Field(default="reports")

    # --- límites/parámetros de ingestión ---
    max_upload_mb: int = 5
    sync_timeout_seconds: int = 30
    ocr_timeout_seconds: int = 20
    pdf_tmp_dir: str = Field(default="/tmp")

    model_config = SettingsConfigDict(
        env_file=".env",          # ajusta ruta si tu .env está en otra carpeta
        env_file_encoding="utf-8",
        env_prefix="IQLABS_",
        extra="ignore",
    )

settings = Settings()

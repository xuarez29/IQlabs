from fastapi import FastAPI
from iqlabs_api.api.router import api_router
from iqlabs_api.core.logging import configure_logging
from iqlabs_api.core.settings import settings

configure_logging()

app = FastAPI(title="IQlabs API", debug=settings.debug)
# Aquí se aplica el prefijo global: /documents
app.include_router(api_router, prefix=settings.api_prefix)

@app.get("/healthz", tags=["health"])
def healthcheck() -> dict[str, str]:
    return {"status": "ok"}

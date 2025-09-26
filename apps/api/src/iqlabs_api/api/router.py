from fastapi import APIRouter
from .upload import router as upload_router

api_router = APIRouter()
# No agregues prefijo aquí; el prefijo global viene desde main.py (settings.api_prefix)
api_router.include_router(upload_router)

"""ForgeMind OS — FastAPI application."""

from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.api.routes import router
from app.core.config import get_settings

FRONTEND_DIR = Path(__file__).resolve().parent.parent.parent / "frontend" / "out"


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(
        title=settings.app_name,
        description="The AI Operating System that turns one prompt into a complete product",
        version="0.1.0",
    )

    app.add_middleware(
        CORSMiddleware,
        # Any site may call this public API, but never with cookies or logins.
        allow_origins=["*"],
        allow_credentials=False,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(router)

    @app.get("/health")
    async def health():
        return {"status": "ok", "app": settings.app_name}

    # Serve frontend static files if they exist (production build)
    if FRONTEND_DIR.exists():
        app.mount("/", StaticFiles(directory=str(FRONTEND_DIR), html=True), name="frontend")

    return app


app = create_app()

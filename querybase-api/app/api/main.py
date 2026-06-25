from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.infrastructure.database import init_db
from app.api.routers import insights, sites

@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="Querybase API",
    version="0.1.0",
    description="Answers visitor questions from a site's own content, logs every "
    "question as a demand signal, and surfaces gaps and content recommendations.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(sites.router)
app.include_router(insights.router)


@app.get("/health", tags=["meta"])
def health() -> dict:
    return {"status": "ok"}

from urllib.parse import urlparse

from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, func, select

from app.config import settings
from app.infrastructure.database import get_session
from app.infrastructure.database_models import Chunk, Page, Site
from app.schemas import SiteCreate, SiteOut          # ⚠️ see note — unresolved
from app.infrastructure import indexing
from app.infrastructure.crawler import chunk_text, crawl

router = APIRouter(prefix="/api/sites", tags=["sites"])


def _site_out(session: Session, site: Site) -> SiteOut:
    pages = session.exec(
        select(func.count()).select_from(Page).where(Page.site_id == site.id)
    ).one()
    chunks = session.exec(
        select(func.count()).select_from(Chunk).where(Chunk.site_id == site.id)
    ).one()
    return SiteOut(
        id=site.id,
        name=site.name,
        url=site.url,
        pages=pages,
        chunks=chunks,
        created_at=site.created_at,
    )


@router.post("", response_model=SiteOut, status_code=201)
def connect_site(payload: SiteCreate, session: Session = Depends(get_session)) -> SiteOut:
    """Step 1 — connect a website (by URL to crawl, or by injecting documents)."""
    if not payload.url and not payload.documents:
        raise HTTPException(
            status_code=422,
            detail="Provide either 'url' to crawl or 'documents' to index.",
        )

    name = payload.name or (
        urlparse(payload.url).netloc if payload.url else "Untitled site"
    )
    site = Site(name=name, url=payload.url)
    session.add(site)
    session.commit()
    session.refresh(site)

    if payload.documents:
        docs = [
            {"url": d.url or (payload.url or ""), "title": d.title, "text": d.text}
            for d in payload.documents
        ]
    else:
        docs = crawl(payload.url, settings.crawl_max_pages, settings.crawl_timeout_seconds)
        if not docs:
            raise HTTPException(
                status_code=502,
                detail="Could not fetch any pages from the provided URL.",
            )

    for doc in docs:
        page = Page(site_id=site.id, url=doc["url"], title=doc["title"])
        session.add(page)
        session.commit()
        session.refresh(page)
        for text in chunk_text(doc["text"]):
            session.add(Chunk(site_id=site.id, page_id=page.id, text=text))
        session.commit()

    indexing.build_index(session, site.id)
    return _site_out(session, site)


@router.get("", response_model=list[SiteOut])
def list_sites(session: Session = Depends(get_session)) -> list[SiteOut]:
    sites = session.exec(select(Site).order_by(Site.created_at.desc())).all()
    return [_site_out(session, s) for s in sites]


@router.get("/{site_id}", response_model=SiteOut)
def get_site(site_id: int, session: Session = Depends(get_session)) -> SiteOut:
    site = session.get(Site, site_id)
    if site is None:
        raise HTTPException(status_code=404, detail="Site not found.")
    return _site_out(session, site)

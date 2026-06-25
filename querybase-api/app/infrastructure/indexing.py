from sqlmodel import Session, select

from app.infrastructure.database_models import Chunk, Page
from app.infrastructure import store
from app.pipeline.search import SiteIndex


def build_index(session: Session, site_id: int) -> SiteIndex:
    chunks = session.exec(select(Chunk).where(Chunk.site_id == site_id)).all()
    pages = {
        p.id: p
        for p in session.exec(select(Page).where(Page.site_id == site_id)).all()
    }
    data = [
        {
            "id": c.id,
            "page_id": c.page_id,
            "text": c.text,
            "url": pages[c.page_id].url if c.page_id in pages else "",
            "title": pages[c.page_id].title if c.page_id in pages else "",
        }
        for c in chunks
    ]
    index = SiteIndex(data)
    store.set_index(site_id, index)
    return index


def get_index(session: Session, site_id: int) -> SiteIndex:
    return store.get_index(site_id) or build_index(session, site_id)

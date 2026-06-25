"""Process-local cache of per-site search indexes."""

from app.pipeline.search import SiteIndex

_indexes: dict[int, SiteIndex] = {}


def set_index(site_id: int, index: SiteIndex) -> None:
    _indexes[site_id] = index


def get_index(site_id: int) -> SiteIndex | None:
    return _indexes.get(site_id)


def drop_index(site_id: int) -> None:
    _indexes.pop(site_id, None)

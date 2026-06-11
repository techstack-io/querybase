from datetime import datetime, timezone

from sqlmodel import Field, SQLModel


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class Site(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    name: str
    url: str | None = None
    created_at: datetime = Field(default_factory=utcnow)


class Page(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    site_id: int = Field(index=True, foreign_key="site.id")
    url: str
    title: str = ""
    fetched_at: datetime = Field(default_factory=utcnow)


class Chunk(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    site_id: int = Field(index=True, foreign_key="site.id")
    page_id: int = Field(foreign_key="page.id")
    text: str


class Question(SQLModel, table=True):
    """Every visitor question, logged as a demand signal."""

    id: int | None = Field(default=None, primary_key=True)
    site_id: int = Field(index=True, foreign_key="site.id")
    text: str
    topic: str = ""
    answered: bool = False
    score: float = 0.0
    created_at: datetime = Field(default_factory=utcnow)

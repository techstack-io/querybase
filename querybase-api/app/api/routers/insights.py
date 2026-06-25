from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import Session, select

from app.infrastructure.database import get_session
from app.infrastructure.database_models import Question, Site
from ..schemas import (
    AskRequest,
    AskResponse,
    DemandCluster,
    QuestionOut,
    Recommendation,
)
from app.infrastructure import analytics, indexing
from app.pipeline.answerer import answer_question

router = APIRouter(prefix="/api/sites", tags=["insights"])


def _require_site(session: Session, site_id: int) -> Site:
    site = session.get(Site, site_id)
    if site is None:
        raise HTTPException(status_code=404, detail="Site not found.")
    return site


@router.post("/{site_id}/ask", response_model=AskResponse)
def ask(
    site_id: int,
    payload: AskRequest,
    session: Session = Depends(get_session),
) -> AskResponse:
    """Steps 2-4 — answer from content, and log the question as a signal."""
    _require_site(session, site_id)
    index = indexing.get_index(session, site_id)
    result = answer_question(index, payload.question)

    session.add(
        Question(
            site_id=site_id,
            text=payload.question,
            topic=result["topic"],
            answered=result["answered"],
            score=result["confidence"],
        )
    )
    session.commit()

    return AskResponse(question=payload.question, **result)


@router.get("/{site_id}/questions", response_model=list[QuestionOut])
def list_questions(
    site_id: int,
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    session: Session = Depends(get_session),
) -> list[Question]:
    _require_site(session, site_id)
    return session.exec(
        select(Question)
        .where(Question.site_id == site_id)
        .order_by(Question.created_at.desc())
        .offset(offset)
        .limit(limit)
    ).all()


@router.get("/{site_id}/demand", response_model=list[DemandCluster])
def demand(site_id: int, session: Session = Depends(get_session)) -> list[dict]:
    """Step 5 — demand patterns: questions clustered by topic."""
    _require_site(session, site_id)
    questions = session.exec(
        select(Question).where(Question.site_id == site_id)
    ).all()
    return analytics.demand_clusters(questions)


@router.get("/{site_id}/gaps", response_model=list[QuestionOut])
def gaps(
    site_id: int,
    limit: int = Query(50, ge=1, le=500),
    session: Session = Depends(get_session),
) -> list[Question]:
    """Step 6 — the questions your content couldn't answer."""
    _require_site(session, site_id)
    return session.exec(
        select(Question)
        .where(Question.site_id == site_id, Question.answered == False)  # noqa: E712
        .order_by(Question.created_at.desc())
        .limit(limit)
    ).all()


@router.get("/{site_id}/recommendations", response_model=list[Recommendation])
def recommendations(
    site_id: int, session: Session = Depends(get_session)
) -> list[dict]:
    """Step 7 — recommended content improvements, ranked by unmet demand."""
    _require_site(session, site_id)
    questions = session.exec(
        select(Question).where(Question.site_id == site_id)
    ).all()
    return analytics.recommendations(questions)

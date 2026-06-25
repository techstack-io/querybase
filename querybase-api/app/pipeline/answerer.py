"""Turn a question + the site index into an answer (or flag it as a gap).

Default behaviour is fully offline: it returns the best-matching passage from the
site's own content. To generate a synthesised answer instead, set an LLM provider
key and implement `_llm_answer` — the retrieved passages are the context to pass in.
"""

import re

from app.config import settings
from app.pipeline.search import SiteIndex, fallback_topic


def _first_sentences(text: str, max_chars: int = 320) -> str:
    sentences = re.split(r"(?<=[.!?])\s+", text.strip())
    out = ""
    for sentence in sentences:
        if out and len(out) + len(sentence) + 1 > max_chars:
            break
        out = f"{out} {sentence}".strip()
    return out or text[:max_chars]


def _snippet(text: str, max_chars: int = 160) -> str:
    text = text.strip()
    if len(text) <= max_chars:
        return text
    return text[:max_chars].rsplit(" ", 1)[0] + "…"


def answer_question(index: SiteIndex | None, question: str) -> dict:
    if index is None or index.n == 0:
        return {
            "answer": None,
            "answered": False,
            "confidence": 0.0,
            "topic": fallback_topic(question),
            "sources": [],
        }

    hits = index.search(question, k=3)
    topic = index.topic_for(question)

    if not hits:
        return {
            "answer": None,
            "answered": False,
            "confidence": 0.0,
            "topic": topic,
            "sources": [],
        }

    top_score, top_chunk = hits[0]
    answered = top_score >= settings.answer_score_threshold
    answer = _first_sentences(top_chunk["text"]) if answered else None

    sources = [
        {
            "page_url": chunk["url"],
            "title": chunk["title"],
            "snippet": _snippet(chunk["text"]),
            "score": round(score, 4),
        }
        for score, chunk in hits
    ]

    return {
        "answer": answer,
        "answered": answered,
        "confidence": round(top_score, 4),
        "topic": topic,
        "sources": sources,
    }

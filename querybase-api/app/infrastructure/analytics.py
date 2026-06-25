"""Aggregate logged questions into demand patterns, gaps, and recommendations."""

from collections import defaultdict
from collections.abc import Iterable

from app.infrastructure.database_models import Question


def demand_clusters(questions: Iterable[Question]) -> list[dict]:
    buckets: dict[str, dict] = defaultdict(
        lambda: {"total": 0, "answered": 0, "gaps": 0}
    )
    for q in questions:
        topic = q.topic or "general"
        buckets[topic]["total"] += 1
        if q.answered:
            buckets[topic]["answered"] += 1
        else:
            buckets[topic]["gaps"] += 1

    clusters = [{"topic": topic, **counts} for topic, counts in buckets.items()]
    clusters.sort(key=lambda c: (c["total"], c["gaps"]), reverse=True)
    return clusters


def recommendations(questions: Iterable[Question], limit: int = 5) -> list[dict]:
    gaps: dict[str, list[str]] = defaultdict(list)
    for q in questions:
        if not q.answered:
            gaps[q.topic or "general"].append(q.text)

    recs = [
        {
            "topic": topic,
            "gaps": len(examples),
            "suggestion": (
                f"Add or expand content that answers questions about \u201c{topic}\u201d. "
                f"{len(examples)} recent question(s) couldn't be answered from your "
                "current content."
            ),
            "examples": examples[:3],
        }
        for topic, examples in gaps.items()
    ]
    recs.sort(key=lambda r: r["gaps"], reverse=True)
    return recs[:limit]

"""A small, dependency-free TF-IDF retriever.

Kept deliberately simple so the service runs with no vector DB and no API keys.
Swap this out for embeddings + a vector store when you need better recall.
"""

import math
import re
from collections import Counter

STOPWORDS = set(
    """a an the of to in on at for and or but if is are was were be been being
    this that these those it its as by with from into about over under can could
    will would should do does did has have had you your we our they their i me my
    he she them his her not no yes how what when where which who why don t s
    much many there here get got use used using need needs want make made like
    one also any via per etc out up down off too very just so then than only
    am pm we're you're i'm it's that's does""".split()
)

_TOKEN_RE = re.compile(r"[a-z0-9]+")


def _stem(token: str) -> str:
    """Conservative plural folding only (returns->return, policies->policy), so a
    visitor's plural matches singular content. Intentionally does not touch verb
    forms — naive -ing/-ed stripping creates more noise than it removes."""
    if len(token) <= 3:
        return token
    if token.endswith("ies"):
        return token[:-3] + "y"
    if token.endswith("s") and not token.endswith("ss"):
        return token[:-1]
    return token


def tokenize(text: str) -> list[str]:
    return [
        _stem(t)
        for t in _TOKEN_RE.findall(text.lower())
        if len(t) > 1 and t not in STOPWORDS
    ]


class SiteIndex:
    """Builds TF-IDF vectors for a site's chunks and ranks them against a query."""

    def __init__(self, chunks: list[dict]):
        # chunks: list of {"id", "page_id", "text", "url", "title"}
        self.chunks = chunks
        self.n = len(chunks)

        doc_tokens = [tokenize(c["text"]) for c in chunks]
        df: Counter[str] = Counter()
        for toks in doc_tokens:
            for term in set(toks):
                df[term] += 1

        self.idf = {
            term: math.log((1 + self.n) / (1 + count)) + 1.0
            for term, count in df.items()
        }
        self._default_idf = math.log(self.n + 1) + 1.0

        self.doc_vecs = [self._vectorize(toks) for toks in doc_tokens]
        self.doc_norms = [
            math.sqrt(sum(w * w for w in v.values())) or 1.0 for v in self.doc_vecs
        ]

    def _vectorize(self, tokens: list[str]) -> dict[str, float]:
        if not tokens:
            return {}
        tf = Counter(tokens)
        length = len(tokens)
        return {
            term: (count / length) * self.idf.get(term, self._default_idf)
            for term, count in tf.items()
        }

    def search(self, query: str, k: int = 3) -> list[tuple[float, dict]]:
        q_vec = self._vectorize(tokenize(query))
        if not q_vec:
            return []
        q_norm = math.sqrt(sum(w * w for w in q_vec.values())) or 1.0

        scored: list[tuple[float, int]] = []
        for i, doc_vec in enumerate(self.doc_vecs):
            small, large = (q_vec, doc_vec) if len(q_vec) < len(doc_vec) else (doc_vec, q_vec)
            dot = sum(w * large.get(term, 0.0) for term, w in small.items())
            if dot <= 0:
                continue
            score = dot / (q_norm * self.doc_norms[i])
            scored.append((score, i))

        scored.sort(reverse=True)
        return [(score, self.chunks[i]) for score, i in scored[:k]]

    def topic_for(self, query: str) -> str:
        """Label the question by its most meaningful term.

        Prefer terms that actually appear in the site's content (its real
        vocabulary), ranked by specificity (idf). If none of the query's terms
        appear in the content, fall back to the longest term, which is a decent
        proxy for the most contentful word.
        """
        tokens = tokenize(query)
        if not tokens:
            return "general"
        in_corpus = [t for t in tokens if t in self.idf]
        if in_corpus:
            return max(in_corpus, key=lambda t: (self.idf[t], len(t)))
        return max(tokens, key=len)


def fallback_topic(query: str) -> str:
    tokens = tokenize(query)
    return max(tokens, key=len) if tokens else "general"

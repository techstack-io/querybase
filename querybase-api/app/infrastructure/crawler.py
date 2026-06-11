"""Fetch a website, extract readable text, and split it into chunks."""

import re
from urllib.parse import urldefrag, urljoin, urlparse

import httpx
from bs4 import BeautifulSoup


def clean_html(html: str) -> tuple[str, str]:
    soup = BeautifulSoup(html, "html.parser")
    for tag in soup(["script", "style", "noscript", "template"]):
        tag.decompose()
    title = soup.title.string.strip() if soup.title and soup.title.string else ""
    text = re.sub(r"\s+", " ", soup.get_text(separator=" ")).strip()
    return title, text


def chunk_text(text: str, max_chars: int = 600) -> list[str]:
    sentences = re.split(r"(?<=[.!?])\s+", text.strip())
    chunks: list[str] = []
    current = ""
    for sentence in sentences:
        if current and len(current) + len(sentence) + 1 > max_chars:
            chunks.append(current.strip())
            current = sentence
        else:
            current = f"{current} {sentence}".strip()
    if current.strip():
        chunks.append(current.strip())
    return [c for c in chunks if len(c) > 30]


def _normalize(url: str) -> str:
    url, _ = urldefrag(url)
    return url.rstrip("/") or url


def crawl(start_url: str, max_pages: int, timeout: float) -> list[dict]:
    start = _normalize(start_url)
    domain = urlparse(start).netloc
    seen: set[str] = set()
    queue: list[str] = [start]
    out: list[dict] = []

    headers = {"User-Agent": "QuerybaseBot/0.1 (+https://querybase.example)"}
    with httpx.Client(timeout=timeout, follow_redirects=True, headers=headers) as client:
        while queue and len(out) < max_pages:
            url = queue.pop(0)
            if url in seen:
                continue
            seen.add(url)
            try:
                resp = client.get(url)
            except httpx.HTTPError:
                continue
            if resp.status_code != 200:
                continue
            if "text/html" not in resp.headers.get("content-type", ""):
                continue

            title, text = clean_html(resp.text)
            if text:
                out.append({"url": url, "title": title, "text": text})

            soup = BeautifulSoup(resp.text, "html.parser")
            for anchor in soup.find_all("a", href=True):
                nxt = _normalize(urljoin(url, anchor["href"]))
                if urlparse(nxt).netloc == domain and nxt not in seen:
                    queue.append(nxt)

    return out

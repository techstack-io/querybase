# Querybase API (FastAPI)

The backend for Querybase. It answers visitor questions from a site's own content,
logs every question as a demand signal, and surfaces gaps and content
recommendations — the seven MVP steps from the brief.

## Run it

```bash
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload                       # http://127.0.0.1:8000
```

Interactive API docs: http://127.0.0.1:8000/docs

## Try it without a website (inject content directly)

```bash
# 1. Connect a "site" by injecting documents
curl -s -X POST http://127.0.0.1:8000/api/sites \
  -H "content-type: application/json" \
  -d '{"name":"Demo","documents":[
        {"title":"Pricing","text":"The Pro plan costs twenty dollars per month. Billing is monthly."},
        {"title":"Returns","text":"You can return any product within thirty days for a full refund."}
      ]}'
# -> note the "id" in the response, e.g. 1

# 2. Ask a question (answered from content)
curl -s -X POST http://127.0.0.1:8000/api/sites/1/ask \
  -H "content-type: application/json" \
  -d '{"question":"How much is the Pro plan?"}'

# 3. Ask something the content does not cover (logged as a gap)
curl -s -X POST http://127.0.0.1:8000/api/sites/1/ask \
  -H "content-type: application/json" \
  -d '{"question":"Do you offer SAML single sign-on?"}'

# 4. See demand patterns, gaps, and recommendations
curl -s http://127.0.0.1:8000/api/sites/1/demand
curl -s http://127.0.0.1:8000/api/sites/1/gaps
curl -s http://127.0.0.1:8000/api/sites/1/recommendations
```

To connect a real website instead, POST `{"url":"https://example.com"}` and the
crawler indexes up to `CRAWL_MAX_PAGES` pages from the same domain.

## Endpoints → MVP steps

| Step | Endpoint |
| ---- | -------- |
| 1. Connect a website        | `POST /api/sites` (`url` or `documents`) |
| 2-4. Answer + log question  | `POST /api/sites/{id}/ask` |
| —    List logged questions  | `GET  /api/sites/{id}/questions` |
| 5. Demand patterns          | `GET  /api/sites/{id}/demand` |
| 6. Unanswered questions     | `GET  /api/sites/{id}/gaps` |
| 7. Content recommendations  | `GET  /api/sites/{id}/recommendations` |

## How answering works

Content is chunked and indexed with a small built-in TF-IDF retriever — **no API
keys, no vector database**. A question is answered when the best match clears
`ANSWER_SCORE_THRESHOLD`; otherwise it's recorded as a content gap. To generate
synthesised answers with an LLM, implement the hook noted in
`app/services/answerer.py` and pass the retrieved passages as context.

The `/api/sites/{id}/demand` response (topic, total, answered, gaps) maps directly
onto the "demand field" clusters shown on the landing page.

## Connecting the Next.js frontend

CORS already allows `http://localhost:3000`. From the frontend:

```ts
const res = await fetch(`http://127.0.0.1:8000/api/sites/${siteId}/ask`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ question }),
});
const data = await res.json();
```

## Tests

```bash
pip install -r requirements-dev.txt
pytest -q
```

## Layout

```
app/
  main.py            FastAPI app, CORS, lifespan
  config.py          settings (env-overridable)
  database.py        engine + session
  models.py          Site, Page, Chunk, Question (SQLModel tables)
  schemas.py         request/response models
  routers/
    sites.py         connect + list + get sites
    insights.py      ask, questions, demand, gaps, recommendations
  services/
    crawler.py       fetch + extract + chunk
    search.py        TF-IDF retriever
    indexing.py      build per-site index from the DB
    store.py         in-memory index cache
    answerer.py      extractive answer (+ optional LLM hook)
    analytics.py     demand clusters, gaps, recommendations
tests/
  test_smoke.py
```

import os

os.environ.setdefault("DATABASE_URL", "sqlite:///./_test_querybase.db")

# Start from a clean database for the run.
_db = os.environ["DATABASE_URL"].replace("sqlite:///", "")
if _db and os.path.exists(_db):
    os.remove(_db)

from fastapi.testclient import TestClient  # noqa: E402

from app.api.main import app  # noqa: E402

DOCS = [
    {
        "url": "https://demo.test/pricing",
        "title": "Pricing",
        "text": (
            "Querybase pricing has three plans. The Starter plan is free forever. "
            "The Pro plan costs twenty dollars per month and includes demand "
            "analytics. The Enterprise plan has custom pricing. Billing is monthly "
            "and you can cancel at any time."
        ),
    },
    {
        "url": "https://demo.test/returns",
        "title": "Returns and refunds",
        "text": (
            "You can return any physical product within thirty days for a full "
            "refund. Refunds are issued to the original payment method within five "
            "business days of us receiving the item."
        ),
    },
]


def test_full_flow():
    with TestClient(app) as client:
        assert client.get("/health").json() == {"status": "ok"}

        # Step 1: connect a site by injecting documents (no network needed).
        resp = client.post("/api/sites", json={"name": "Demo", "documents": DOCS})
        assert resp.status_code == 201, resp.text
        site = resp.json()
        site_id = site["id"]
        assert site["pages"] == 2
        assert site["chunks"] >= 2

        # Steps 2-4: a question covered by the content is answered.
        answered = client.post(
            f"/api/sites/{site_id}/ask",
            json={"question": "How much does the Pro plan cost per month?"},
        ).json()
        assert answered["answered"] is True
        assert answered["answer"] is not None
        assert answered["sources"]

        # A question the content does not cover is logged as a gap.
        gap = client.post(
            f"/api/sites/{site_id}/ask",
            json={"question": "Do you support SAML single sign-on for login?"},
        ).json()
        assert gap["answered"] is False
        assert gap["answer"] is None

        # Step 5: demand patterns.
        demand = client.get(f"/api/sites/{site_id}/demand").json()
        assert len(demand) >= 1
        assert sum(c["total"] for c in demand) == 2

        # Step 6: gaps.
        gaps = client.get(f"/api/sites/{site_id}/gaps").json()
        assert len(gaps) == 1

        # Step 7: recommendations point at the unanswered demand.
        recs = client.get(f"/api/sites/{site_id}/recommendations").json()
        assert any(r["gaps"] > 0 for r in recs)

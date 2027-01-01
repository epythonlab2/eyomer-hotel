from app import google_business


def test_google_business_profile_uses_verified_snapshot_without_api_key(monkeypatch):
    monkeypatch.delenv("GOOGLE_PLACES_API_KEY", raising=False)

    profile = google_business.get_google_business_profile()

    assert profile["name"] == "Eyomer Hotel"
    assert profile["rating"] == 3.7
    assert profile["review_count"] == 78
    assert profile["is_live"] is False
    assert profile["source"] == "google_maps_snapshot"


def test_google_business_profile_uses_places_api_when_configured(monkeypatch):
    class FakeResponse:
        def raise_for_status(self):
            return None

        def json(self):
            return {
                "displayName": {"text": "Eyomer Hotel"},
                "rating": 4.2,
                "userRatingCount": 91,
                "formattedAddress": "Verified address, Addis Ababa, Ethiopia",
                "nationalPhoneNumber": "+251 90 409 4444",
                "googleMapsUri": "https://maps.google.com/example",
                "websiteUri": "https://eyomerhotel.com/",
            }

    def fake_get(url, *, headers, timeout):
        assert url.endswith(google_business.PLACE_ID)
        assert headers["X-Goog-Api-Key"] == "test-key"
        assert "rating" in headers["X-Goog-FieldMask"]
        assert timeout == 3.0
        return FakeResponse()

    monkeypatch.setenv("GOOGLE_PLACES_API_KEY", "test-key")
    monkeypatch.setattr(google_business.httpx, "get", fake_get)
    monkeypatch.setattr(google_business, "_cache", None)
    monkeypatch.setattr(google_business, "_cache_at", 0.0)

    profile = google_business.get_google_business_profile()

    assert profile["rating"] == 4.2
    assert profile["review_count"] == 91
    assert profile["is_live"] is True
    assert profile["source"] == "google_places"

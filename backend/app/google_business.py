"""Public Google Places profile data for the Eyomer Hotel website."""

import os
import time
from typing import Any

import httpx

PLACE_ID = "ChIJsQlf11aFSxYRY7hiaXT0FL8"
GOOGLE_MAPS_URL = (
    "https://www.google.com/maps/search/?api=1"
    f"&query=Eyomer+Hotel&query_place_id={PLACE_ID}"
)
FALLBACK_PROFILE: dict[str, Any] = {
    "name": "Eyomer Hotel",
    "rating": 3.7,
    "review_count": 78,
    "address": "XQQP+F4M, Airport Road, Addis Ababa, Ethiopia",
    "phone": "+251 90 409 4444",
    "maps_url": GOOGLE_MAPS_URL,
    "website_url": "https://eyomerhotel.com/",
    "source": "google_maps_snapshot",
    "is_live": False,
}
_FIELD_MASK = ",".join(
    (
        "displayName",
        "rating",
        "userRatingCount",
        "formattedAddress",
        "nationalPhoneNumber",
        "googleMapsUri",
        "websiteUri",
    )
)
_CACHE_SECONDS = 900
_cache: dict[str, Any] | None = None
_cache_at = 0.0


def get_google_business_profile() -> dict[str, Any]:
    """Fetch and cache the Google Places profile; safely fall back without an API key."""
    global _cache, _cache_at
    api_key = os.getenv("GOOGLE_PLACES_API_KEY")
    if not api_key:
        return FALLBACK_PROFILE.copy()

    now = time.monotonic()
    if _cache is not None and now - _cache_at < _CACHE_SECONDS:
        return _cache.copy()

    try:
        response = httpx.get(
            f"https://places.googleapis.com/v1/places/{PLACE_ID}",
            headers={
                "X-Goog-Api-Key": api_key,
                "X-Goog-FieldMask": _FIELD_MASK,
            },
            timeout=3.0,
        )
        response.raise_for_status()
        data = response.json()
        profile = {
            "name": data.get("displayName", {}).get("text", "Eyomer Hotel"),
            "rating": data.get("rating"),
            "review_count": data.get("userRatingCount", 0),
            "address": data.get("formattedAddress", FALLBACK_PROFILE["address"]),
            "phone": data.get("nationalPhoneNumber", FALLBACK_PROFILE["phone"]),
            "maps_url": data.get("googleMapsUri", GOOGLE_MAPS_URL),
            "website_url": data.get("websiteUri", FALLBACK_PROFILE["website_url"]),
            "source": "google_places",
            "is_live": True,
        }
    except (httpx.HTTPError, ValueError, AttributeError):
        return FALLBACK_PROFILE.copy()

    _cache = profile
    _cache_at = now
    return profile.copy()

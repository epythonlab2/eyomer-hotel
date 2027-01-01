# Google Business Profile integration

The public website uses the Eyomer Hotel Google Maps place ID:

`ChIJsQlf11aFSxYRY7hiaXT0FL8`

## Data shown on the website

- Rating and review count, displayed above the navigation, in the guest feedback section, and in the footer.
- Address and phone number from the same Google listing.
- An embedded Google Map pinned to the place ID.
- A direct link to Google Maps for the complete review feed, owner updates, photos, directions, and current listing details.

Google hosts the full review and photo collection. The website links visitors to the original Google listing rather than copying all reviews or images into a separate gallery.

## Enable live rating updates

The backend reads the Google Places API (New) using a server-side key. Set the key in the backend environment; never add it to a `VITE_*` frontend variable:

```dotenv
GOOGLE_PLACES_API_KEY=your_google_places_api_key
```

Enable Places API (New) and billing in the Google Cloud project, then restrict the key to the Places API and the backend's deployment environment. The API requests only the public profile fields required for the website and caches successful results for 60 seconds. The website refreshes this endpoint automatically every 60 seconds while it is open.

Endpoint: `GET /api/public/google-business`.

Without a key or if Google is temporarily unavailable, the endpoint returns the verified listing snapshot collected on 1 January 2027 (3.7 rating, 78 reviews). The response marks this as `is_live: false`; the UI does not label the snapshot as live. Google Places does not provide push updates, so the 60-second refresh is near-live polling, subject to Google's API availability and quota.

Google may change ratings and review counts. The Places API is the source of truth once configured. Keep the map/review link available so visitors can always open the full listing.

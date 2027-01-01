import { useEffect, useState } from 'react'
import { ArrowUpRight, MapPin, Star } from 'lucide-react'

export type GoogleBusinessProfileData = {
  name: string
  rating: number | null
  review_count: number
  address: string
  phone: string
  maps_url: string
  website_url: string
  source: string
  is_live: boolean
}

const fallbackProfile: GoogleBusinessProfileData = {
  name: 'Eyomer Hotel',
  rating: 3.7,
  review_count: 78,
  address: 'XQQP+F4M, Airport Road, Addis Ababa, Ethiopia',
  phone: '+251 90 409 4444',
  maps_url: 'https://www.google.com/maps/search/?api=1&query=Eyomer+Hotel&query_place_id=ChIJsQlf11aFSxYRY7hiaXT0FL8',
  website_url: 'https://eyomerhotel.com/',
  source: 'google_maps_snapshot',
  is_live: false,
}

export function useGoogleBusinessProfile() {
  const [profile, setProfile] = useState(fallbackProfile)

  useEffect(() => {
    const configuredBase = import.meta.env.VITE_API_BASE_URL ?? ''
    const apiBase = configuredBase.endsWith('/') ? configuredBase.slice(0, -1) : configuredBase
    const controller = new AbortController()
    fetch(`${apiBase}/api/public/google-business`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Google profile unavailable')
        return response.json() as Promise<GoogleBusinessProfileData>
      })
      .then((data) => setProfile(data))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        // The verified listing snapshot remains visible when the API is not configured.
      })
    return () => controller.abort()
  }, [])

  return profile
}

function RatingValue({ profile, compact = false }: { profile: GoogleBusinessProfileData; compact?: boolean }) {
  return <span className={compact ? 'inline-flex items-center gap-1.5' : 'flex items-center gap-2'}>
    <Star size={compact ? 13 : 18} fill="currentColor" className="text-[var(--color-gold-light)]" />
    <strong className={compact ? 'text-xs font-semibold' : 'editorial-font text-4xl'}>{profile.rating?.toFixed(1) ?? '—'}</strong>
    <span className={compact ? 'text-[10px] text-white/60' : 'text-xs text-white/60'}> / 5 · {profile.review_count.toLocaleString()} Google reviews</span>
  </span>
}

export function GoogleRatingStrip({ profile }: { profile: GoogleBusinessProfileData }) {
  return <div className="flex min-h-9 flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-[var(--color-obsidian)] px-4 py-2 text-white sm:justify-end sm:px-8 lg:px-20">
    <span className="text-[9px] tracking-[.16em] text-white/50">{profile.is_live ? 'GOOGLE RATING' : 'GOOGLE RATING · SNAPSHOT'}</span>
    <RatingValue profile={profile} compact />
    <a href={profile.maps_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[9px] tracking-wide text-[var(--color-gold-light)] hover:text-white">VIEW ON GOOGLE <ArrowUpRight size={11} /></a>
  </div>
}

export function GoogleReviewsSection({ profile }: { profile: GoogleBusinessProfileData }) {
  return <section id="google-reviews" className="section-pad bg-[var(--color-charcoal)] text-white">
    <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
      <div>
        <p className="eyebrow mb-5 text-[var(--color-gold-light)]">Guest feedback · Google</p>
        <h2 className="editorial-font text-5xl leading-tight sm:text-6xl">Real stays.<br /><em className="font-normal text-[var(--color-gold-light)]">Shared experiences.</em></h2>
        <div className="mt-8 border-y border-white/15 py-6">
          <RatingValue profile={profile} />
          <p className="mt-3 text-[10px] text-white/45">{profile.is_live ? 'Live rating from Google Places' : 'Latest verified Google Maps listing snapshot · Live updates require the Google Places API key'}</p>
        </div>
        <p className="mt-6 max-w-lg text-sm leading-7 text-white/60">Explore guest reviews, current photos and the latest listing information directly on Google. Reviews and photos remain hosted by Google, so visitors always see the original listing.</p>
        <a href={profile.maps_url} target="_blank" rel="noreferrer" className="gold-button mt-8">READ GOOGLE REVIEWS <ArrowUpRight className="ml-3 inline" size={14} /></a>
        <p className="mt-7 flex items-start gap-2 text-xs leading-6 text-white/55"><MapPin size={15} className="mt-1 shrink-0 text-[var(--color-gold-light)]" />{profile.address}</p>
        <a href={`tel:${profile.phone.replaceAll(' ', '')}`} className="mt-2 inline-block text-xs text-white/65 hover:text-[var(--color-gold-light)]">{profile.phone}</a>
      </div>
      <div className="min-h-[320px] overflow-hidden border border-[var(--color-gold)]/25 bg-[var(--color-obsidian)] sm:min-h-[430px]">
        <iframe title="Eyomer Hotel location on Google Maps" src="https://www.google.com/maps?output=embed&q=place_id:ChIJsQlf11aFSxYRY7hiaXT0FL8" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[320px] w-full border-0 sm:h-[430px]" allowFullScreen />
      </div>
    </div>
  </section>
}

export function GoogleFooterRating({ profile }: { profile: GoogleBusinessProfileData }) {
  return <div className="mt-7 border-l border-[var(--color-gold)]/50 pl-4">
    <p className="eyebrow mb-2 text-[var(--color-gold-light)]">{profile.is_live ? "Live Google rating" : "Google rating snapshot"}</p>
    <RatingValue profile={profile} compact />
    <a href={profile.maps_url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-[9px] tracking-wide text-[var(--color-gold-light)] hover:text-white">REVIEWS & PHOTOS <ArrowUpRight size={11} /></a>
  </div>
}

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
    let active = true
    let controller: AbortController | null = null

    const refreshProfile = async () => {
      controller?.abort()
      controller = new AbortController()
      try {
        const response = await fetch(`${apiBase}/api/public/google-business`, {
          signal: controller.signal,
          cache: 'no-store',
        })
        if (!response.ok) throw new Error('Google profile unavailable')
        const data = await response.json() as GoogleBusinessProfileData
        if (active) setProfile(data)
      } catch (error: unknown) {
        if (error instanceof DOMException && error.name === 'AbortError') return
        // Keep the last known profile visible during temporary network/API failures.
      }
    }

    void refreshProfile()
    const refreshTimer = window.setInterval(() => { void refreshProfile() }, 60_000)
    return () => {
      active = false
      window.clearInterval(refreshTimer)
      controller?.abort()
    }
  }, [])
  return profile
}

function RatingValue({ profile, compact = false }: { profile: GoogleBusinessProfileData; compact?: boolean }) {
  return <span className={compact ? 'inline-flex items-center gap-1.5' : 'flex items-center gap-2'}>
    <Star size={compact ? 12 : 19} fill="currentColor" className="text-[var(--color-gold-light)]" />
    <strong className={compact ? 'text-xs font-bold tabular-nums' : 'editorial-font text-4xl'}>{profile.rating?.toFixed(1) ?? '—'}</strong>
    <span className={compact ? 'text-[10px] text-white/65' : 'text-xs text-white/60'}>{compact ? `· ${profile.review_count.toLocaleString()} reviews` : `/ 5 · ${profile.review_count.toLocaleString()} Google reviews`}</span>
  </span>
}

export function GoogleRatingStrip({ profile }: { profile: GoogleBusinessProfileData }) {
  return <div className="relative z-[51] border-b border-[var(--color-gold)]/15 bg-[#0b0a09] text-white">
    <div className="mx-auto flex min-h-[42px] max-w-[1440px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-2 sm:px-9 lg:px-16">
      <span className="hidden items-center gap-2 text-[9px] font-medium tracking-[.2em] text-white/45 sm:inline-flex"><MapPin size={11} className="text-[var(--color-gold-light)]"/> BOLE · ADDIS ABABA · ETHIOPIA</span>
      <div className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:flex-none sm:justify-end">
        <RatingValue profile={profile} compact />
        {profile.is_live && <span className="inline-flex items-center gap-1 text-[8px] font-semibold tracking-[.12em] text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> LIVE</span>}
        <a href={profile.maps_url} target="_blank" rel="noreferrer" className="ml-1 inline-flex items-center gap-1 border-l border-white/15 pl-3 text-[9px] font-semibold tracking-[.12em] text-[var(--color-gold-light)] transition hover:text-white">VIEW ON GOOGLE <ArrowUpRight size={11}/></a>
      </div>
    </div>
  </div>
}

export function GoogleReviewsSection({ profile }: { profile: GoogleBusinessProfileData }) {
  return <section id="google-reviews" className="section-pad bg-[var(--color-charcoal)] text-white">
    <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
      <div>
        <p className="eyebrow mb-5 text-[var(--color-gold-light)]">Guest feedback · Google</p>
        <h2 className="editorial-font text-5xl leading-tight sm:text-6xl">Real stays.<br /><em className="font-normal text-[var(--color-gold-light)]">Shared experiences.</em></h2>
        <div className="mt-8 border-y border-white/15 py-6"><RatingValue profile={profile} /><p className="mt-3 text-[10px] text-white/45">{profile.is_live ? 'Live rating from Google Places' : 'Latest verified Google Maps listing snapshot · Live updates require the Google Places API key'}</p></div>
        <p className="mt-6 max-w-lg text-sm leading-7 text-white/60">Explore guest reviews, current photos and the latest listing information directly on Google. Reviews and photos remain hosted by Google, so visitors always see the original listing.</p>
        <a href={profile.maps_url} target="_blank" rel="noreferrer" className="gold-button mt-8">READ GOOGLE REVIEWS <ArrowUpRight className="ml-3 inline" size={14} /></a>
        <p className="mt-7 flex items-start gap-2 text-xs leading-6 text-white/55"><MapPin size={15} className="mt-1 shrink-0 text-[var(--color-gold-light)]" />{profile.address}</p>
        <a href={`tel:${profile.phone.replaceAll(' ', '')}`} className="mt-2 inline-block text-xs text-white/65 hover:text-[var(--color-gold-light)]">{profile.phone}</a>
      </div>
      <div className="min-h-[320px] overflow-hidden border border-[var(--color-gold)]/25 bg-[var(--color-obsidian)] shadow-2xl shadow-black/20 sm:min-h-[430px]">
        <iframe title="Eyomer Hotel location on Google Maps" src="https://www.google.com/maps?output=embed&q=place_id:ChIJsQlf11aFSxYRY7hiaXT0FL8&z=17" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[320px] w-full border-0 sm:h-[430px]" allowFullScreen />
      </div>
    </div>
  </section>
}

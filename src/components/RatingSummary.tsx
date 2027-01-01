import { Star } from 'lucide-react'

type RatingSummaryProps = {
  averageRating?: number | null
  ratingCount?: number
}

export default function RatingSummary({ averageRating = null, ratingCount = 0 }: RatingSummaryProps) {
  const hasRatings = averageRating !== null && ratingCount > 0

  return (
    <section aria-labelledby="guest-rating-title" className="section-pad bg-[var(--color-ivory)]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 border-y border-[var(--color-line)] py-10 text-center sm:flex-row sm:text-left">
        <div>
          <p className="eyebrow mb-3 text-[var(--color-forest)]">Guest feedback</p>
          <h2 id="guest-rating-title" className="display-font text-3xl text-[var(--color-ink)] sm:text-4xl">Rated by our guests</h2>
          <p className="mt-3 max-w-lg text-sm leading-7 text-[var(--color-muted)]">
            {hasRatings
              ? 'A guest rating built from submitted stays and experiences.'
              : 'Guest ratings will appear here as visitors share feedback about their stay.'}
          </p>
        </div>
        <div className="min-w-52">
          {hasRatings ? (
            <>
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <span className="display-font text-5xl tabular-nums text-[var(--color-forest)]">{averageRating.toFixed(1)}</span>
                <span className="text-xs text-[var(--color-muted)]">/ 5</span>
              </div>
              <div className="mt-2 flex justify-center gap-1 sm:justify-start" aria-label={`Average rating ${averageRating.toFixed(1)} out of 5`}>
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} size={17} fill={index < Math.round(averageRating) ? 'currentColor' : 'none'} className="text-[var(--color-gold)]" />
                ))}
              </div>
              <p className="mt-2 text-xs text-[var(--color-muted)]">{ratingCount} {ratingCount === 1 ? 'rating' : 'ratings'}</p>
            </>
          ) : (
            <>
              <div className="flex justify-center gap-1 sm:justify-start" aria-label="Five-star rating scale">
                {Array.from({ length: 5 }, (_, index) => <Star key={index} size={21} className="text-[var(--color-gold)]" />)}
              </div>
              <p className="mt-3 text-xs text-[var(--color-muted)]">No ratings submitted yet</p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

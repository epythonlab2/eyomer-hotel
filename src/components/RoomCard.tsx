import { ArrowUpRight, BedDouble } from 'lucide-react'

export type Room = {
  name: string
  detail: string
  image: string
}

type RoomCardProps = {
  room: Room
  index: number
  featured?: boolean
  onReserve: (roomName: string) => void
}

export default function RoomCard({ room, index, featured = false, onReserve }: RoomCardProps) {
  return (
    <article className={featured ? 'group lg:col-span-2' : 'group'}>
      <button
        type="button"
        onClick={() => onReserve(room.name)}
        aria-label={`Request a reservation for ${room.name}`}
        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
      >
        <div className="relative isolate overflow-hidden bg-[var(--color-stone)]">
          <img
            src={room.image}
            alt={room.name}
            loading="lazy"
            decoding="async"
            className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] ${featured ? 'h-[280px] sm:h-[390px]' : 'h-[250px] sm:h-[290px]'}`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />
          <span className="absolute left-4 top-4 border border-white/50 bg-[var(--color-ivory)]/95 px-3 py-2 text-[10px] font-semibold tracking-[.12em] text-[var(--color-ink)]">
            {String(index + 1).padStart(2, '0')} <span className="mx-1 text-[var(--color-gold-dark)]">/</span> 05
          </span>
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-[var(--color-obsidian)] px-4 py-3 text-[10px] font-semibold tracking-[.1em] text-white transition-colors group-hover:bg-[var(--color-gold)] group-hover:text-[var(--color-obsidian)]">
            VIEW ROOM <ArrowUpRight size={14} />
          </span>
        </div>
      </button>
      <div className="flex flex-col gap-4 border-b border-[var(--color-line)] py-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="editorial-font text-[1.8rem] leading-tight text-[var(--color-ink)]">{room.name}</h3>
          <p className="mt-2 max-w-md text-[13px] leading-7 text-[var(--color-muted)]">{room.detail}</p>
          <p className="mt-4 flex items-center gap-2 text-[10px] font-semibold tracking-[.1em] text-[var(--color-gold-dark)]">
            <BedDouble size={14} /> PERSONALISE YOUR STAY
          </p>
        </div>
        <button
          type="button"
          onClick={() => onReserve(room.name)}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start border border-[var(--color-gold-dark)] px-4 py-3 text-[10px] font-semibold tracking-[.1em] text-[var(--color-gold-dark)] transition hover:bg-[var(--color-obsidian)] hover:border-[var(--color-obsidian)] hover:text-white"
        >
          REQUEST THIS ROOM <ArrowUpRight size={14} />
        </button>
      </div>
    </article>
  )
}

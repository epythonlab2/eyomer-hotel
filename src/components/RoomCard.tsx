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
      <button type="button" onClick={() => onReserve(room.name)} aria-label={`Reserve ${room.name}`} className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]">
        <div className="relative overflow-hidden bg-[var(--color-ivory)]">
          <img src={room.image} alt={room.name} loading="lazy" decoding="async" className="h-[260px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[310px]" />
          <span className="absolute left-4 top-4 bg-white/95 px-3 py-2 text-[9px] font-bold tracking-[.15em] text-[var(--color-forest)]">0{index + 1} / 05</span>
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-[var(--color-forest-dark)] px-4 py-3 text-[10px] font-bold tracking-[.12em] text-white opacity-100 transition group-hover:bg-[var(--color-gold)] group-hover:text-[var(--color-forest-dark)] sm:opacity-0 sm:group-hover:opacity-100">
            RESERVE THIS ROOM <ArrowUpRight size={14} />
          </span>
        </div>
      </button>
      <div className="flex flex-col gap-4 border-b border-[var(--color-line)] py-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="display-font text-2xl text-[var(--color-ink)]">{room.name}</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-[var(--color-muted)]">{room.detail}</p>
          <p className="mt-3 flex items-center gap-2 text-[10px] font-semibold tracking-[.1em] text-[var(--color-forest)]"><BedDouble size={14} /> REQUEST CURRENT ROOM RATE</p>
        </div>
        <button type="button" onClick={() => onReserve(room.name)} className="inline-flex shrink-0 items-center gap-2 self-start border border-[var(--color-forest)] px-4 py-3 text-[10px] font-bold tracking-[.12em] text-[var(--color-forest)] transition hover:bg-[var(--color-forest)] hover:text-white">
          RESERVE ROOM <ArrowUpRight size={14} />
        </button>
      </div>
    </article>
  )
}

import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

type SiteHeaderProps = {
  onReserve: () => void
}

const links = [
  ['Our hotel', '#story'],
  ['Rooms & suites', '#rooms'],
  ['Experiences', '#experiences'],
  ['Meetings', '#meetings'],
  ['Contact', '#contact'],
]

export default function SiteHeader({ onReserve }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  function reserve() {
    setMenuOpen(false)
    onReserve()
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--color-forest-dark)]/95 text-white shadow-lg shadow-black/5 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[78px] max-w-[1440px] items-center justify-between px-6 sm:px-9 md:px-14 lg:px-20 xl:px-24">
        <a href="#home" aria-label="Eyomer Hotel home" className="flex items-center gap-3">
          <span className="display-font flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold)] text-xl text-[var(--color-gold)]">E</span>
          <span className="leading-none">
            <span className="display-font block text-xl tracking-[.16em]">EYOMER</span>
            <span className="mt-1 block text-[8px] tracking-[.38em] text-white/65">HOTEL · ADDIS ABABA</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-[12px] font-medium text-white/80 transition hover:text-[var(--color-sand)]">{label}</a>
          ))}
          <button type="button" onClick={onReserve} className="inline-flex items-center gap-2 bg-[var(--color-gold)] px-5 py-3 text-[10px] font-bold tracking-[.14em] text-[var(--color-forest-dark)] transition hover:bg-white">
            RESERVE A ROOM <ArrowUpRight size={14} />
          </button>
        </nav>

        <button type="button" onClick={() => setMenuOpen((open) => !open)} className="rounded-full border border-white/30 p-2 xl:hidden" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-white/10 bg-[var(--color-forest-dark)] px-6 py-3 shadow-xl xl:hidden">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-white/10 py-4 text-sm text-white/85">{label}</a>
          ))}
          <button type="button" onClick={reserve} className="mt-4 flex w-full items-center justify-between py-3 text-sm font-semibold text-[var(--color-sand)]">
            Reserve a room <ArrowUpRight size={16} />
          </button>
        </nav>
      )}
    </header>
  )
}

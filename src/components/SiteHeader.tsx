import { useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'

type SiteHeaderProps = { onReserve: () => void; theme: 'light' | 'dark'; onToggleTheme: () => void }
const links = [['Home','#home'],['Our story','#story'],['Rooms & suites','#rooms'],['Dining','#dining'],['Experiences','#experiences'],['Guest reviews','#google-reviews'],['Contact','#contact']]

export default function SiteHeader({ onReserve, theme, onToggleTheme }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  function reserve() {
    setMenuOpen(false)
    onReserve()
  }

  return (
    <header className="sticky top-0 z-[100] border-b border-white/10 bg-[var(--color-obsidian)] text-white">
      <div className="mx-auto flex min-h-[78px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-9 lg:px-16">
        <a href="#home" aria-label="Eyomer Hotel home" onClick={() => setMenuOpen(false)} className="flex shrink-0 items-center gap-3">
          <span className="editorial-font flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold)]/65 text-2xl text-[var(--color-gold-light)]">E</span>
          <span className="leading-none">
            <span className="editorial-font block text-[25px] tracking-[.2em]">EYOMER</span>
            <span className="mt-2 block text-[9px] font-medium tracking-[.22em] text-[var(--color-gold-light)]/85">HOTEL · ADDIS ABABA</span>
          </span>
        </a>

        <div className="flex items-center gap-3">
          <button type="button" onClick={onToggleTheme} aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} title={theme === 'light' ? 'Dark theme' : 'Light theme'} className="flex h-11 w-11 items-center justify-center border border-white/25 text-[var(--color-gold-light)] transition-colors hover:border-[var(--color-gold)] hover:bg-white/5">
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button type="button" onClick={reserve} className="hidden min-h-11 items-center gap-2 border border-[var(--color-gold)] px-5 text-[10px] font-semibold tracking-[.13em] text-[var(--color-gold-light)] transition-colors hover:bg-[var(--color-gold)] hover:text-[var(--color-obsidian)] sm:inline-flex">
            RESERVE ROOM <ArrowUpRight size={14} />
          </button>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold-light)]">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <button type="button" aria-label="Close navigation" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} className={`fixed inset-0 z-[101] bg-black/50 transition-opacity duration-200 ${menuOpen ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'}`} />
      <nav id="mobile-navigation" aria-label="Main navigation" aria-hidden={!menuOpen} className={`fixed right-0 top-0 z-[102] flex h-screen h-[100dvh] w-[min(88vw,430px)] flex-col border-l border-white/10 bg-[var(--color-obsidian)] px-7 pb-7 pt-7 sm:px-9 ${menuOpen ? 'translate-x-0' : 'pointer-events-none translate-x-full'} transition-transform duration-200 ease-out`}>
        <div className="mb-5 flex items-start justify-between border-b border-white/15 pb-5">
          <div>
            <p className="text-[10px] font-medium tracking-[.2em] text-[var(--color-gold-light)]">EYOMER HOTEL</p>
            <p className="editorial-font mt-2 text-3xl text-white">Navigation</p>
          </div>
          <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close navigation" tabIndex={menuOpen ? 0 : -1} className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/25 text-white transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold-light)]">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1} className="flex items-center justify-between border-b border-white/10 py-4 text-[15px] text-white/85 transition-colors hover:text-[var(--color-gold-light)]">
              {label}<ArrowUpRight size={15} className="text-white/35" />
            </a>
          ))}
        </div>
        <button type="button" onClick={onToggleTheme} tabIndex={menuOpen ? 0 : -1} aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} className="mb-3 flex min-h-11 w-full items-center justify-between border border-white/15 px-4 text-[10px] font-semibold tracking-[.13em] text-white/75 transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold-light)]">
          {theme === 'light' ? 'DARK APPEARANCE' : 'LIGHT APPEARANCE'} {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
        </button>
        <button type="button" onClick={reserve} tabIndex={menuOpen ? 0 : -1} className="mt-7 flex min-h-12 w-full items-center justify-between border border-[var(--color-gold)] bg-[var(--color-gold)] px-5 py-4 text-left text-[10px] font-semibold tracking-[.13em] text-[var(--color-obsidian)] transition-colors hover:bg-[var(--color-gold-light)]">
          RESERVE ROOM <ArrowUpRight size={15} />
        </button>
        <p className="mt-5 text-center text-[9px] tracking-[.16em] text-white/40">BOLE · ADDIS ABABA · ETHIOPIA</p>
      </nav>
    </header>
  )
}

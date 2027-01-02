import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

type SiteHeaderProps = { onReserve: () => void }
const links = [['01','Home','#home'],['02','About','#story'],['03','Rooms','#rooms'],['04','Dining','#dining'],['05','Experiences','#experiences'],['06','Reviews','#google-reviews'],['07','Contact','#contact']]

export default function SiteHeader({ onReserve }: SiteHeaderProps) {
  const [menuOpen,setMenuOpen] = useState(false)
  function reserve(){setMenuOpen(false);onReserve()}
  return <header className="sticky top-0 z-50 border-b border-[var(--color-gold)]/25 bg-[rgba(18,16,14,.94)] text-white shadow-[0_12px_35px_rgba(0,0,0,.2)] backdrop-blur-2xl">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)]/80 to-transparent" />
    <div className="mx-auto flex min-h-[82px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-9 lg:px-16">
      <a href="#home" aria-label="Eyomer Hotel home" onClick={()=>setMenuOpen(false)} className="group flex shrink-0 items-center gap-3">
        <span className="editorial-font flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-gold)]/70 bg-[var(--color-gold)]/10 text-2xl text-[var(--color-gold-light)] transition group-hover:bg-[var(--color-gold)]/20">E</span>
        <span className="leading-none"><span className="editorial-font block text-[25px] tracking-[.22em]">EYOMER</span><span className="mt-2 block text-[9px] font-medium tracking-[.24em] text-[var(--color-gold-light)]/85">HOTEL · ADDIS ABABA</span></span>
      </a>
      <div className="flex items-center gap-3">
        <button type="button" onClick={reserve} className="hidden items-center gap-2 rounded-sm border border-[var(--color-gold)] bg-[var(--color-gold)] px-5 py-3 text-[10px] font-bold tracking-[.14em] text-[var(--color-obsidian)] shadow-lg shadow-black/20 transition hover:border-[var(--color-gold-light)] hover:bg-[var(--color-gold-light)] sm:inline-flex">RESERVE ROOM <ArrowUpRight size={13}/></button>
        <button type="button" onClick={()=>setMenuOpen(v=>!v)} aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="group flex h-11 w-11 items-center justify-center border border-white/25 bg-white/[0.03] transition duration-300 hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/10 hover:text-[var(--color-gold-light)]">{menuOpen?<X size={19}/>:<Menu size={19}/>}</button>
      </div>
    </div>
    <button type="button" aria-label="Close navigation overlay" tabIndex={menuOpen?0:-1} onClick={()=>setMenuOpen(false)} className={`fixed inset-x-0 bottom-0 top-[82px] z-40 bg-black/55 backdrop-blur-[2px] transition-opacity duration-300 ${menuOpen?'visible opacity-100':'invisible pointer-events-none opacity-0'}`} />
    <nav id="mobile-navigation" aria-label="Main navigation" aria-hidden={!menuOpen} className={`fixed right-0 top-[82px] z-50 flex h-[calc(100dvh-82px)] w-[min(88vw,420px)] flex-col border-l border-[var(--color-gold)]/25 bg-[#17130f] px-7 pb-8 pt-8 shadow-[-24px_20px_60px_rgba(0,0,0,.4)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] sm:px-9 ${menuOpen?'translate-x-0':'pointer-events-none translate-x-full'}`}>
      <div className="mb-8 flex items-end justify-between border-b border-white/10 pb-5">
        <div><p className="mb-2 text-[9px] font-semibold tracking-[.28em] text-[var(--color-gold-light)]">DISCOVER EYOMER</p><p className="editorial-font text-3xl text-white">Explore</p></div>
        <span className="editorial-font text-sm italic text-white/35">Menu</span>
      </div>
      <div className="flex-1">
        {links.map(([number,label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)} tabIndex={menuOpen?0:-1} className="group flex items-center gap-5 border-b border-white/[0.08] py-[17px] transition-colors hover:border-[var(--color-gold)]/50">
          <span className="text-[10px] tracking-widest text-[var(--color-gold)]/65">{number}</span>
          <span className="editorial-font flex-1 text-[25px] text-white/85 transition group-hover:translate-x-1 group-hover:text-[var(--color-gold-light)]">{label}</span>
          <ArrowUpRight size={16} className="text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-gold-light)]"/>
        </a>)}
      </div>
      <button type="button" onClick={reserve} tabIndex={menuOpen?0:-1} className="mt-7 flex w-full items-center justify-between border border-[var(--color-gold)] bg-[var(--color-gold)] px-5 py-4 text-left text-[10px] font-bold tracking-[.16em] text-[var(--color-obsidian)] transition hover:bg-[var(--color-gold-light)]">RESERVE YOUR STAY <ArrowUpRight size={16}/></button>
      <p className="mt-5 text-center text-[9px] tracking-[.2em] text-white/35">BOLE · ADDIS ABABA · ETHIOPIA</p>
    </nav>
  </header>
}

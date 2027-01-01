import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

type SiteHeaderProps = { onReserve: () => void }
const links = [['Home','#home'],['About','#story'],['Rooms','#rooms'],['Dining','#dining'],['Experiences','#experiences'],['Reviews','#google-reviews'],['Contact','#contact']]

export default function SiteHeader({ onReserve }: SiteHeaderProps) {
  const [menuOpen,setMenuOpen] = useState(false)
  function reserve(){setMenuOpen(false);onReserve()}
  return <header className="sticky top-0 z-50 border-b border-[var(--color-gold)]/25 bg-[rgba(18,16,14,.94)] text-white shadow-[0_12px_35px_rgba(0,0,0,.2)] backdrop-blur-2xl">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)]/80 to-transparent" />
    <div className="mx-auto flex min-h-[82px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-9 lg:px-16">
      <a href="#home" aria-label="Eyomer Hotel home" className="group flex shrink-0 items-center gap-3">
        <span className="editorial-font flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-gold)]/70 bg-[var(--color-gold)]/10 text-2xl text-[var(--color-gold-light)] transition group-hover:bg-[var(--color-gold)]/20">E</span>
        <span className="leading-none"><span className="editorial-font block text-[25px] tracking-[.22em]">EYOMER</span><span className="mt-2 block text-[9px] font-medium tracking-[.24em] text-[var(--color-gold-light)]/85">HOTEL · ADDIS ABABA</span></span>
      </a>
      <nav aria-label="Main navigation" className="hidden items-center gap-5 2xl:flex">{links.map(([label,href])=><a key={label} href={href} className="relative py-2 text-[11px] font-medium tracking-wide text-white/75 transition hover:text-[var(--color-gold-light)] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[var(--color-gold-light)] after:transition-all hover:after:w-full">{label}</a>)}</nav>
      <div className="flex items-center gap-3">
        <a href="#google-reviews" className="hidden items-center gap-2 border-r border-white/15 pr-4 text-[10px] font-semibold tracking-[.12em] text-[var(--color-gold-light)] transition hover:text-white xl:inline-flex"><span className="text-sm">★</span> GOOGLE REVIEWS</a>
        <button type="button" onClick={reserve} className="hidden items-center gap-2 rounded-sm border border-[var(--color-gold)] bg-[var(--color-gold)] px-5 py-3 text-[10px] font-bold tracking-[.14em] text-[var(--color-obsidian)] shadow-lg shadow-black/20 transition hover:border-[var(--color-gold-light)] hover:bg-[var(--color-gold-light)] sm:inline-flex">RESERVE A STAY <ArrowUpRight size={13}/></button>
        <button type="button" onClick={()=>setMenuOpen(v=>!v)} aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="border border-white/25 p-2.5 transition hover:border-[var(--color-gold)] hover:text-[var(--color-gold-light)] 2xl:hidden">{menuOpen?<X size={18}/>:<Menu size={18}/>}</button>
      </div>
    </div>
    {menuOpen&&<nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-[var(--color-gold)]/20 bg-[rgba(18,16,14,.98)] px-6 py-3 shadow-2xl 2xl:hidden">{links.map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)} className="block border-b border-white/10 py-3.5 text-sm font-medium text-white/85 transition-colors hover:text-[var(--color-gold-light)]">{label}</a>)}<button type="button" onClick={reserve} className="mt-4 w-full border border-[var(--color-gold)]/50 px-4 py-3 text-left text-xs font-semibold tracking-wider text-[var(--color-gold-light)]">REQUEST A RESERVATION <ArrowUpRight className="ml-1 inline" size={14}/></button></nav>}
  </header>
}

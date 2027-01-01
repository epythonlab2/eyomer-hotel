import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

type SiteHeaderProps = { onReserve: () => void }
const links = [['Home','#home'],['About','#story'],['Rooms','#rooms'],['Dining','#dining'],['Experiences','#experiences'],['Reviews','#google-reviews'],['Contact','#contact']]

export default function SiteHeader({ onReserve }: SiteHeaderProps) {
  const [menuOpen,setMenuOpen] = useState(false)
  function reserve(){setMenuOpen(false);onReserve()}
  return <header className="sticky top-0 z-50 border-b border-[var(--color-gold)]/20 bg-[rgba(18,16,14,.96)] text-white shadow-lg shadow-black/10 backdrop-blur-xl">
    <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-9 lg:px-20">
      <a href="#home" aria-label="Eyomer Hotel home" className="flex shrink-0 items-center gap-3"><span className="editorial-font flex h-10 w-10 items-center justify-center border border-[var(--color-gold)]/80 text-2xl text-[var(--color-gold-light)]">E</span><span className="leading-none"><span className="editorial-font block text-2xl tracking-[.2em]">EYOMER</span><span className="mt-1 block text-[10px] font-semibold tracking-[.2em] text-[var(--color-gold-light)]">BOLE · ADDIS ABABA</span></span></a>
      <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">{links.map(([label,href])=><a key={label} href={href} className="text-xs font-medium text-white/85 transition hover:text-[var(--color-gold-light)]">{label}</a>)}</nav>
      <div className="flex items-center gap-2"><button type="button" onClick={reserve} className="hidden items-center gap-2 bg-[var(--color-gold)] px-4 py-3 text-[11px] font-bold tracking-[.1em] text-[var(--color-obsidian)] transition hover:bg-[var(--color-gold-light)] sm:inline-flex">RESERVE <ArrowUpRight size={13}/></button><button type="button" onClick={()=>setMenuOpen(v=>!v)} aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="border border-white/25 p-2 xl:hidden">{menuOpen?<X size={18}/>:<Menu size={18}/>}</button></div>
    </div>
    {menuOpen&&<nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-white/10 bg-[var(--color-obsidian)] px-6 py-3 xl:hidden">{links.map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)} className="block border-b border-white/10 py-4 text-sm font-medium text-white/90 transition-colors hover:text-[var(--color-gold-light)]">{label}</a>)}<button type="button" onClick={reserve} className="mt-4 text-xs font-semibold text-[var(--color-gold-light)]">Request reservation <ArrowUpRight className="ml-1 inline" size={14}/></button></nav>}
  </header>
}

import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

type SiteHeaderProps = { onReserve: () => void }
const links = [['Story','#story'],['Suites','#rooms'],['Dining','#dining'],['Experiences','#experiences'],['Reviews','#google-reviews'],['Guest services','#services']]

export default function SiteHeader({ onReserve }: SiteHeaderProps) {
  const [menuOpen,setMenuOpen] = useState(false)
  const [currency,setCurrency] = useState<'USD'|'ETB'>('USD')
  function reserve(){setMenuOpen(false);onReserve()}
  return <header className="sticky top-0 z-50 border-b border-[var(--color-gold)]/20 bg-[rgba(18,16,14,.96)] text-white shadow-lg shadow-black/10 backdrop-blur-xl">
    <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-9 lg:px-20">
      <a href="#home" aria-label="Eyomer Hotel home" className="flex shrink-0 items-center gap-3"><span className="editorial-font flex h-10 w-10 items-center justify-center border border-[var(--color-gold)]/80 text-2xl text-[var(--color-gold-light)]">E</span><span className="leading-none"><span className="editorial-font block text-2xl tracking-[.2em]">EYOMER</span><span className="mt-1 block text-[8px] tracking-[.32em] text-[var(--color-gold-light)]">BOLE · ADDIS ABABA</span></span></a>
      <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">{links.map(([label,href])=><a key={label} href={href} className="text-[11px] text-white/70 transition hover:text-[var(--color-gold-light)]">{label}</a>)}</nav>
      <div className="flex items-center gap-2"><button type="button" onClick={()=>setCurrency(v=>v==='USD'?'ETB':'USD')} className="hidden border border-white/20 px-3 py-2 text-[9px] tracking-wider text-white/70 transition hover:border-[var(--color-gold)] hover:text-[var(--color-gold-light)] sm:block" aria-label="Toggle display currency">{currency}</button><button type="button" onClick={reserve} className="hidden items-center gap-2 bg-[var(--color-gold)] px-4 py-3 text-[9px] font-bold tracking-[.13em] text-[var(--color-obsidian)] transition hover:bg-[var(--color-gold-light)] sm:inline-flex">RESERVE <ArrowUpRight size={13}/></button><button type="button" onClick={()=>setMenuOpen(v=>!v)} aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} className="border border-white/25 p-2 xl:hidden">{menuOpen?<X size={18}/>:<Menu size={18}/>}</button></div>
    </div>
    {menuOpen&&<nav aria-label="Mobile navigation" className="border-t border-white/10 bg-[var(--color-obsidian)] px-6 py-3 xl:hidden">{links.map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)} className="block border-b border-white/10 py-4 text-sm text-white/80">{label}</a>)}<div className="flex items-center justify-between pt-4"><button type="button" onClick={()=>setCurrency(v=>v==='USD'?'ETB':'USD')} className="border border-white/20 px-3 py-2 text-xs text-[var(--color-gold-light)]">Currency: {currency}</button><button type="button" onClick={reserve} className="text-xs font-semibold text-[var(--color-gold-light)]">Request reservation <ArrowUpRight className="ml-1 inline" size={14}/></button></div></nav>}
  </header>
}

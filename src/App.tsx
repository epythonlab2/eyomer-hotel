import { useState } from 'react'
import ReservationForm from './ReservationForm'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Clock3,
  Instagram, MapPin, Menu, Phone, Plane, Sparkles, Waves, X,
} from 'lucide-react'

const photos = {
  hero: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2200&q=88',
  room: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=85',
  dining: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85',
  pool: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1400&q=85',
  wellness: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=85',
  meeting: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1100&q=85',
}

const rooms = [
  { name: 'Standard Room', detail: 'A welcoming retreat for the essential comforts.', rate: 'From $50', image: photos.room },
  { name: 'Standard Double', detail: 'A little more room to settle in together.', rate: 'From $55', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85' },
  { name: 'Deluxe Room', detail: 'Thoughtful details and extra space to unwind.', rate: 'From $60', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85' },
  { name: 'Junior Suite', detail: 'Room to relax, work and make yourself at home.', rate: 'From $80', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85' },
  { name: 'Twin Bed Room', detail: 'A comfortable stay for friends or colleagues.', rate: 'From $80', image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=85' },
]

const experiences = [
  { no: '01', title: 'Rooftop & pool', text: 'Take in the city from our rooftop swimming pool and panoramic lounge.', image: photos.pool, tag: 'A view above the city' },
  { no: '02', title: 'Dining at Eyomer', text: 'Gather over a considered menu, relaxed dining and a welcoming bar.', image: photos.dining, tag: 'Flavours to remember' },
  { no: '03', title: 'Wellness rituals', text: 'Make time for a Moroccan bath, steam, sauna and restorative treatments.', image: photos.wellness, tag: 'Space to reset' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const nav = [
    ['Our hotel', '#story'], ['Rooms', '#rooms'], ['Experiences', '#experiences'],
    ['Meetings', '#meetings'], ['Reservations', '#reservation'], ['Contact', '#contact'],
  ]

  return (
    <main>
      <div className="bg-[var(--color-forest-dark)] px-5 py-2 text-center text-[10px] font-semibold tracking-[.18em] text-white/80 sm:text-[11px]">
        A WARM WELCOME IN THE HEART OF ADDIS ABABA <span className="mx-2 text-[var(--color-gold)]">✦</span> BOLE, ETHIOPIA
      </div>

      <header className="absolute z-30 flex w-full items-center justify-between border-b border-white/20 px-5 py-5 text-white md:px-12 lg:px-20">
        <a href="#home" aria-label="Eyomer Hotel home" className="group flex items-center gap-3">
          <span className="display-font flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-gold)] text-xl text-[var(--color-gold)]">E</span>
          <span className="leading-none">
            <span className="display-font block text-xl tracking-[.16em]">EYOMER</span>
            <span className="mt-1 block text-[8px] tracking-[.38em] text-white/65">HOTEL · ADDIS ABABA</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map(([label, href]) => <a key={label} href={href} className="text-[12px] font-medium text-white/85 transition hover:text-[var(--color-gold)]">{label}</a>)}
          <a href="#contact" className="border border-[var(--color-gold)] px-5 py-3 text-[10px] font-bold tracking-[.16em] text-white transition hover:bg-[var(--color-gold)] hover:text-[var(--color-forest-dark)]">ENQUIRE NOW <ArrowUpRight className="ml-2 inline" size={13} /></a>
        </nav>
        <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-full border border-white/40 p-2 lg:hidden" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {menuOpen && <nav className="absolute inset-x-0 top-[105px] z-40 flex flex-col bg-[var(--color-forest-dark)] px-7 py-5 text-white shadow-xl lg:hidden">
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu} className="border-b border-white/10 py-4 text-sm">{label}</a>)}
        <a href="#contact" onClick={closeMenu} className="py-4 text-sm text-[var(--color-gold)]">Make an enquiry ↗</a>
      </nav>}

      <section id="home" className="relative flex min-h-[760px] items-end overflow-hidden bg-[var(--color-forest-dark)] pb-16 pt-40 text-white sm:min-h-[820px] sm:pb-24">
        <img src={photos.hero} alt="An inviting luxury hotel pool surrounded by greenery" className="absolute inset-0 h-full w-full object-cover" />
        <div className="image-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,28,23,.65),transparent_85%)]" />
        <div className="relative mx-auto w-full max-w-[1320px] px-6 md:px-12">
          <div className="max-w-3xl">
            <p className="eyebrow mb-7 text-[var(--color-sand)]">Your Addis Ababa story begins here</p>
            <h1 className="display-font text-[clamp(3.5rem,8vw,7.6rem)] leading-[.99] tracking-[-.045em]">Stay a little<br /><em className="font-normal text-[var(--color-sand)]">closer</em> to it all.</h1>
            <p className="mt-8 max-w-lg text-sm leading-7 text-white/80 sm:text-base">A welcoming boutique stay in Bole, where thoughtful hospitality, comfortable rooms and the spirit of Addis come together.</p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a href="#contact" className="bg-[var(--color-gold)] px-7 py-4 text-[10px] font-bold tracking-[.18em] text-[var(--color-forest-dark)] transition hover:bg-white">PLAN YOUR STAY <ArrowUpRight className="ml-4 inline" size={14} /></a>
              <a href="#story" className="flex items-center gap-3 text-xs font-medium text-white/85"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50"><ArrowDown size={15} /></span> Discover Eyomer</a>
            </div>
          </div>
          <div className="mt-20 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/25 pt-6 text-[10px] tracking-[.16em] text-white/75">
            <span className="flex items-center gap-2"><MapPin size={14} className="text-[var(--color-sand)]" /> BOLE, ADDIS ABABA</span>
            <span className="flex items-center gap-2"><Plane size={14} className="text-[var(--color-sand)]" /> CLOSE TO THE AIRPORT</span>
            <span className="flex items-center gap-2"><Sparkles size={14} className="text-[var(--color-sand)]" /> SERVING WITH EXCELLENCE</span>
          </div>
        </div>
        <div className="absolute bottom-10 right-8 hidden -rotate-90 text-[9px] tracking-[.3em] text-white/60 xl:block">SCROLL TO EXPLORE</div>
      </section>

      <section id="story" className="section-pad grid gap-14 bg-[var(--color-ivory)] lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-24">
        <div className="relative pb-10 pr-10">
          <img src={photos.pool} alt="Rooftop pool at a boutique hotel" className="h-[470px] w-full object-cover sm:h-[560px]" />
          <div className="absolute -bottom-1 right-0 w-[48%] border-[10px] border-[var(--color-ivory)]">
            <img src={photos.dining} alt="Elegant restaurant dining setting" className="h-40 w-full object-cover sm:h-52" />
          </div>
          <span className="display-font absolute -left-4 top-8 text-6xl text-[var(--color-gold)]/80">E.</span>
        </div>
        <div className="max-w-xl">
          <p className="eyebrow mb-5 text-[var(--color-forest)]">The Eyomer welcome</p>
          <h2 className="display-font text-4xl leading-tight tracking-[-.03em] text-[var(--color-ink)] sm:text-5xl">A place to feel<br /><em className="font-normal text-[var(--color-forest)]">at home,</em> away.</h2>
          <p className="mt-7 text-sm leading-8 text-[var(--color-muted)]">In the lively Bole neighbourhood of Addis Ababa, Eyomer Hotel offers a comfortable base for discovering the city or finding a moment of calm between journeys. Our approach is simple: warm service, thoughtful spaces and hospitality that makes every stay matter.</p>
          <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">Whether you are visiting for business, a city break or a longer stay, our team looks forward to welcoming you.</p>
          <div className="mt-9 flex items-center gap-5 border-t border-[var(--color-line)] pt-7">
            <span className="display-font text-4xl text-[var(--color-gold)]">33</span>
            <span className="text-[10px] font-semibold leading-5 tracking-[.16em] text-[var(--color-muted)]">ROOMS MADE FOR<br />REST AND RECHARGE</span>
          </div>
        </div>
      </section>

      <section id="rooms" className="section-pad bg-white">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="eyebrow mb-4 text-[var(--color-forest)]">Rest well</p><h2 className="display-font text-4xl tracking-[-.03em] sm:text-5xl">Rooms & <em className="font-normal text-[var(--color-forest)]">suites</em></h2></div>
          <p className="max-w-md text-sm leading-7 text-[var(--color-muted)]">Find the space that feels right. From considered essentials to extra room to unwind, every stay begins with comfort.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, index) => <article key={room.name} className={index === 0 ? 'group lg:col-span-2' : 'group'}>
            <div className="relative overflow-hidden">
              <img src={room.image} alt={room.name} className="h-[260px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[300px]" />
              <span className="absolute left-4 top-4 bg-white/90 px-3 py-2 text-[9px] font-bold tracking-[.15em] text-[var(--color-forest)]">0{index + 1} / 05</span>
            </div>
            <div className="flex items-start justify-between gap-3 border-b border-[var(--color-line)] py-5">
              <div><h3 className="display-font text-2xl text-[var(--color-ink)]">{room.name}</h3><p className="mt-2 text-xs leading-6 text-[var(--color-muted)]">{room.detail}</p></div>
              <span className="whitespace-nowrap pt-1 text-[11px] font-semibold text-[var(--color-forest)]">{room.rate}<span className="block pt-1 text-[9px] font-normal text-[var(--color-muted)]">per night*</span></span>
            </div>
          </article>)}
        </div>
        <p className="mt-6 text-[10px] leading-5 text-[var(--color-muted)]">*Rates are indicative of those currently advertised by the hotel and may change. Please contact our reservations team to confirm availability, current rates, taxes and inclusions.</p>
        <div className="mt-9 text-center"><a href="#contact" className="inline-flex items-center gap-3 border border-[var(--color-forest)] px-7 py-4 text-[10px] font-bold tracking-[.16em] text-[var(--color-forest)] transition hover:bg-[var(--color-forest)] hover:text-white">ENQUIRE ABOUT A ROOM <ArrowUpRight size={14} /></a></div>
      </section>

      <section id="experiences" className="section-pad bg-[var(--color-forest-dark)] text-white">
        <div className="mb-12 max-w-2xl"><p className="eyebrow mb-4 text-[var(--color-sand)]">More to experience</p><h2 className="display-font text-4xl leading-tight sm:text-5xl">Make your stay<br /><em className="font-normal text-[var(--color-sand)]">your own.</em></h2></div>
        <div className="grid gap-6 lg:grid-cols-3">
          {experiences.map((item) => <article key={item.no} className="group">
            <div className="relative overflow-hidden"><img src={item.image} alt={item.title} className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute bottom-4 left-4 bg-[var(--color-gold)] px-3 py-2 text-[9px] font-bold tracking-[.12em] text-[var(--color-forest-dark)]">{item.tag}</span></div>
            <div className="flex gap-5 border-b border-white/20 py-6"><span className="text-xs text-[var(--color-gold)]">{item.no}</span><div><h3 className="display-font text-2xl">{item.title}</h3><p className="mt-3 text-xs leading-6 text-white/65">{item.text}</p></div></div>
          </article>)}
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-[10px] tracking-[.12em] text-white/65">
          <span className="flex items-center gap-2"><Waves size={15} className="text-[var(--color-gold)]" /> ROOFTOP SWIMMING POOL</span>
          <span className="flex items-center gap-2"><Sparkles size={15} className="text-[var(--color-gold)]" /> MOROCCAN BATH & WELLNESS</span>
          <span className="flex items-center gap-2"><Clock3 size={15} className="text-[var(--color-gold)]" /> ROOM SERVICE</span>
        </div>
      </section>

      <section id="meetings" className="grid bg-[var(--color-ivory)] lg:grid-cols-2">
        <div className="min-h-[390px]"><img src={photos.meeting} alt="Elegant event and meeting space" className="h-full min-h-[390px] w-full object-cover" /></div>
        <div className="flex flex-col justify-center px-7 py-16 sm:px-16 lg:px-20">
          <p className="eyebrow mb-5 text-[var(--color-forest)]">Gather at Eyomer</p>
          <h2 className="display-font text-4xl leading-tight sm:text-5xl">Good ideas<br />deserve <em className="font-normal text-[var(--color-forest)]">good spaces.</em></h2>
          <p className="mt-6 max-w-md text-sm leading-8 text-[var(--color-muted)]">Bring your people together in our conference and events facilities. Our team can help you discuss the right arrangement for your meeting or gathering.</p>
          <a href="mailto:info@eyomerhotel.com?subject=Meeting%20and%20event%20enquiry" className="mt-8 inline-flex items-center gap-3 text-[10px] font-bold tracking-[.16em] text-[var(--color-forest)]">DISCUSS YOUR EVENT <ArrowRight size={15} /></a>
        </div>
      </section>

      <ReservationForm />

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-4xl text-center">
          <span className="display-font text-5xl text-[var(--color-gold)]">“</span>
          <p className="display-font mt-2 text-3xl leading-snug text-[var(--color-ink)] sm:text-4xl">A thoughtful welcome. A comfortable stay. A little more time to enjoy Addis.</p>
          <p className="eyebrow mt-8 text-[var(--color-forest)]">Serving with excellence</p>
        </div>
      </section>

      <section id="contact" className="section-pad bg-[var(--color-ivory)]">
        <div className="grid gap-14 lg:grid-cols-[1fr_.8fr]">
          <div><p className="eyebrow mb-5 text-[var(--color-forest)]">We look forward to welcoming you</p><h2 className="display-font text-5xl leading-tight sm:text-6xl">Your stay<br /><em className="font-normal text-[var(--color-forest)]">starts here.</em></h2><p className="mt-7 max-w-md text-sm leading-8 text-[var(--color-muted)]">Tell us a little about your plans. Our reservations team will be happy to help with room availability, rates and airport transfer enquiries.</p>
            <a href="#reservation" className="mt-9 inline-flex items-center gap-3 bg-[var(--color-forest)] px-7 py-4 text-[10px] font-bold tracking-[.16em] text-white transition hover:bg-[var(--color-forest-dark)]">REQUEST A RESERVATION <ArrowUpRight size={14} /></a>
          </div>
          <div className="border-t border-[var(--color-line)] pt-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="eyebrow mb-8 text-[var(--color-forest)]">Find us in Addis</p>
            <div className="space-y-7">
              <div className="flex gap-4"><MapPin className="mt-1 text-[var(--color-gold)]" size={19} /><div><p className="text-sm font-semibold">Eyomer Hotel</p><p className="mt-2 text-xs leading-6 text-[var(--color-muted)]">Bole, behind Friendship and beside Chaka Buna<br />Addis Ababa, Ethiopia</p></div></div>
              <div className="flex gap-4"><Phone className="mt-1 text-[var(--color-gold)]" size={18} /><div><p className="text-sm font-semibold">Call our team</p><a href="tel:+251116166387" className="mt-2 block text-xs text-[var(--color-muted)] hover:text-[var(--color-forest)]">+251 11 616 6387</a><a href="tel:+251116166472" className="mt-1 block text-xs text-[var(--color-muted)] hover:text-[var(--color-forest)]">+251 11 616 6472</a></div></div>
              <div className="flex gap-4"><Clock3 className="mt-1 text-[var(--color-gold)]" size={18} /><div><p className="text-sm font-semibold">Email</p><a href="mailto:reservation@eyomerhotel.com" className="mt-2 block text-xs text-[var(--color-muted)] hover:text-[var(--color-forest)]">reservation@eyomerhotel.com</a><a href="mailto:info@eyomerhotel.com" className="mt-1 block text-xs text-[var(--color-muted)] hover:text-[var(--color-forest)]">info@eyomerhotel.com</a></div></div>
            </div>
            <a href="https://maps.google.com/?q=Eyomer+Hotel+Addis+Ababa" target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-2 border-b border-[var(--color-gold)] pb-2 text-[10px] font-bold tracking-[.15em] text-[var(--color-forest)]">GET DIRECTIONS <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </section>

      <footer className="bg-[var(--color-forest-dark)] px-6 py-12 text-white md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-10 border-b border-white/15 pb-10 md:flex-row md:items-end">
          <div><a href="#home" className="display-font text-3xl tracking-[.16em]">EYOMER</a><p className="mt-2 text-[9px] tracking-[.35em] text-white/50">HOTEL · ADDIS ABABA</p><p className="mt-5 text-xs text-white/60">Serving with EXCELLENCE!</p></div>
          <div className="flex flex-wrap gap-x-7 gap-y-3 text-[10px] text-white/65">{nav.map(([label, href]) => <a key={label} href={href} className="hover:text-[var(--color-gold)]">{label}</a>)}</div>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-white/70 hover:text-[var(--color-gold)]"><Instagram size={19} /></a>
        </div>
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-3 pt-6 text-[9px] tracking-[.08em] text-white/40 sm:flex-row"><span>© {new Date().getFullYear()} EYOMER HOTEL. ALL RIGHTS RESERVED.</span><span>BOLE · ADDIS ABABA · ETHIOPIA</span></div>
      </footer>
    </main>
  )
}

export default App

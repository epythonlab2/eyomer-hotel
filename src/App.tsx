import { useState } from 'react'
import ReservationForm from './ReservationForm'
import SiteHeader from './components/SiteHeader'
import RoomCard from './components/RoomCard'
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { GoogleRatingStrip, GoogleReviewsSection, useGoogleBusinessProfile } from './components/GoogleBusinessProfile'

const photos = {
  hero: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2200&q=82',
  story: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=78',
  dining: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=78',
  pool: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1400&q=78',
  wellness: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=78',
  meeting: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1100&q=78',
}
const rooms = [
  { name: 'Standard Room', detail: 'A welcoming retreat with considered essentials and everything you need to settle in.', image: photos.story },
  { name: 'Standard Double', detail: 'A little more room to settle in together, with comfort at every turn.', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=76' },
  { name: 'Deluxe Room', detail: 'Thoughtful details and generous space to unwind after a day in the city.', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=76' },
  { name: 'Junior Suite', detail: 'Room to relax, work and make yourself at home in Bole.', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=76' },
  { name: 'Twin Bed Room', detail: 'A comfortable stay for friends, colleagues and travelling companions.', image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=76' },
]
const experiences = [
  { no: '01', title: 'Rooftop & pool', text: 'Take in the city from our rooftop swimming pool and panoramic lounge.', image: photos.pool, tag: 'A view above the city' },
  { no: '03', title: 'Wellness rituals', text: 'Make time for restorative treatments and a moment of calm.', image: photos.wellness, tag: 'Space to reset' },
]

function App() {
  const googleProfile = useGoogleBusinessProfile()
  const [reservationOpen, setReservationOpen] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState<string | undefined>()
  const openReservation = (roomName?: string) => { setSelectedRoom(roomName); setReservationOpen(true) }

  return (
    <main className="bg-[var(--color-alabaster)] text-[var(--color-ink)]">
      <GoogleRatingStrip profile={googleProfile} />
      <SiteHeader onReserve={() => openReservation()} />
      <section id="home" className="relative flex min-h-[760px] items-end overflow-hidden bg-[var(--color-obsidian)] pb-24 pt-40 text-white sm:min-h-[880px]">
        <img src={photos.hero} alt="A serene hotel pool surrounded by greenery" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-20">
          <div className="max-w-3xl">
            <p className="eyebrow mb-7 text-[var(--color-gold-light)]">Bole, Addis Ababa · Ethiopia</p>
            <h1 className="editorial-font text-[clamp(3.8rem,8vw,7.8rem)] leading-[.88] tracking-[-.045em]">Timeless serenity<br /><em className="font-normal text-[var(--color-gold-light)]">in the heart of Bole.</em></h1>
            <p className="mt-8 max-w-xl text-sm leading-8 text-white/75 sm:text-base">A refined urban sanctuary shaped by contemporary Ethiopian character, intimate hospitality and the warmth of Addis Ababa.</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a href="#rooms" className="gold-button">EXPLORE SUITES <ArrowUpRight className="ml-4 inline" size={15} /></a>
              <a href="#story" className="inline-flex items-center gap-3 text-xs tracking-wide text-white/85"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40"><ArrowDown size={15} /></span> Discover Eyomer</a>
            </div>
          </div>
          <div className="mt-20 flex flex-wrap gap-x-9 gap-y-4 border-t border-white/20 pt-6 text-[10px] tracking-[.16em] text-white/70">
            <span className="flex items-center gap-2"><MapPin size={14} className="text-[var(--color-gold-light)]" /> BOLE · ADDIS ABABA</span>
            <span className="flex items-center gap-2"><Plane size={14} className="text-[var(--color-gold-light)]" /> AIRPORT ARRIVAL CARE</span>
            <span className="flex items-center gap-2"><Sparkles size={14} className="text-[var(--color-gold-light)]" /> ATTENTIVE ETHIOPIAN HOSPITALITY</span>
          </div>
        </div>
        <div className="absolute bottom-10 right-8 hidden -rotate-90 text-[9px] tracking-[.3em] text-white/50 xl:block">SCROLL TO EXPLORE</div>
      </section>

      <section id="story" className="section-pad grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="relative pb-10 pr-10"><img src={photos.story} alt="Warm and welcoming hotel suite" loading="lazy" className="h-[470px] w-full object-cover sm:h-[560px]" /><div className="absolute -bottom-1 right-0 w-[48%] border-[10px] border-[var(--color-alabaster)]"><img src={photos.dining} alt="Restaurant dining" loading="lazy" className="h-40 w-full object-cover sm:h-52" /></div><span className="editorial-font absolute -left-3 top-7 text-7xl text-[var(--color-gold)]">E.</span></div>
        <div className="max-w-xl"><p className="eyebrow mb-5 text-[var(--color-gold-dark)]">Our story</p><h2 className="editorial-font text-5xl leading-[1.05] sm:text-6xl">Crafted for calm,<br /><em className="font-normal text-[var(--color-gold-dark)]">rooted in Addis warmth.</em></h2><p className="mt-7 text-sm leading-8 text-[var(--color-muted)]">Established in 2019, Eyomer Hotel welcomes business and leisure travellers to Bole, Addis Ababa. Accommodation options include Standard, Deluxe, Semi-Deluxe and Junior Suite rooms, complemented by a rooftop swimming pool on the fifth floor, a stylish lounge and a full-service spa.</p><p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">The hotel brings together comfortable accommodation, dining and wellness in one convenient Bole location. Contact the team to confirm current room features, service hours and airport transfer arrangements before your stay.</p><div className="mt-9 grid grid-cols-2 gap-5 border-t border-[var(--color-line)] pt-7"><div><p className="editorial-font text-4xl text-[var(--color-gold-dark)]">24 / 7</p><p className="mt-2 text-[9px] font-semibold tracking-[.15em] text-[var(--color-muted)]">CONCIERGE CARE</p></div><div><p className="editorial-font text-4xl text-[var(--color-gold-dark)]">EN · አማ</p><p className="mt-2 text-[9px] font-semibold tracking-[.15em] text-[var(--color-muted)]">BILINGUAL EXPERIENCE</p></div></div></div>
      </section>

      <section id="rooms" className="section-pad bg-[var(--color-ivory)]">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow mb-4 text-[var(--color-gold-dark)]">Accommodations</p><h2 className="editorial-font text-5xl sm:text-6xl">Rooms & <em className="font-normal text-[var(--color-gold-dark)]">signature suites.</em></h2></div><p className="max-w-md text-sm leading-7 text-[var(--color-muted)]">Find the space that feels right. Our team will share current rates and availability when responding to your enquiry.</p></div>
        <div className="mb-8 flex flex-wrap gap-2">{['All Suites','King & City','Executive','Penthouse'].map(item => <button key={item} type="button" onClick={() => setCollection(item)} className={collection === item ? 'filter-active' : 'filter-button'}>{item}</button>)}</div>
        <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{rooms.map((room,index) => <RoomCard key={room.name} room={room} index={index} featured={index===0} onReserve={openReservation}/>)}</div>
        <p className="mt-7 max-w-3xl text-xs leading-6 text-[var(--color-muted)]">Rates are not displayed as fixed prices. Final pricing, availability and inclusions are provided by Eyomer Hotel reservations.</p>
      </section>

      <section id="dining" className="grid bg-[var(--color-charcoal)] text-white lg:grid-cols-2">
        <div className="min-h-[420px]"><img src={photos.dining} alt="Dining at Eyomer Hotel" loading="lazy" className="h-full min-h-[420px] w-full object-cover"/></div>
        <div className="flex flex-col justify-center px-7 py-16 sm:px-14 lg:px-20"><p className="eyebrow mb-5 text-[var(--color-gold-light)]">Dining</p><h2 className="editorial-font text-5xl leading-tight sm:text-6xl">Good food.<br /><em className="font-normal text-[var(--color-gold-light)]">Warm hospitality.</em></h2><p className="mt-6 max-w-lg text-sm leading-8 text-white/60">For current menus, dining hours and room-service availability, please contact our hotel team.</p><a href="mailto:reservation@eyomerhotel.com?subject=Dining%20enquiry" className="mt-8 inline-flex items-center gap-3 text-[10px] font-bold tracking-[.16em] text-[var(--color-gold-light)]">DINING ENQUIRIES <ArrowRight size={15}/></a></div>
      </section>

      <section id="experiences" className="section-pad bg-[var(--color-alabaster)]">
        <div className="mb-12 max-w-2xl"><p className="eyebrow mb-4 text-[var(--color-gold-dark)]">Life at Eyomer</p><h2 className="editorial-font text-5xl sm:text-6xl">Experiences & <em className="font-normal text-[var(--color-gold-dark)]">gatherings.</em></h2></div>
        <div className="grid gap-6 lg:grid-cols-3">{experiences.map(item=><article key={item.no} className="group"><div className="relative overflow-hidden"><img src={item.image} alt={item.title} loading="lazy" className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-105"/><span className="absolute bottom-4 left-4 bg-[var(--color-obsidian)] px-3 py-2 text-[9px] tracking-[.12em] text-[var(--color-gold-light)]">{item.tag}</span></div><div className="flex gap-5 border-b border-[var(--color-line)] py-6"><span className="text-xs text-[var(--color-gold-dark)]">{item.no}</span><div><h3 className="editorial-font text-2xl">{item.title}</h3><p className="mt-3 text-xs leading-6 text-[var(--color-muted)]">{item.text}</p></div></div></article>)}</div>
      </section>

      <GoogleReviewsSection profile={googleProfile} />

      {reservationOpen&&<ReservationForm selectedRoom={selectedRoom} onClose={()=>setReservationOpen(false)}/>}
      <footer id="contact" className="bg-[var(--color-obsidian)] px-6 py-14 text-white md:px-12 lg:px-20"><div className="mx-auto grid max-w-[1440px] gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.2fr_.8fr_1fr]"><div><a href="#home" className="editorial-font text-4xl tracking-[.18em]">EYOMER</a><p className="mt-2 text-[9px] tracking-[.32em] text-[var(--color-gold-light)]">BOLE · ADDIS ABABA</p><p className="mt-6 max-w-xs text-xs leading-7 text-white/50">Contemporary boutique hospitality in Bole, Addis Ababa. Reservations are confirmed directly by our team, with no online payment.</p></div><div><p className="eyebrow mb-6 text-[var(--color-gold-light)]">Explore</p><div className="grid gap-3 text-xs text-white/60"><a href="#story">Our story</a><a href="#rooms">Rooms & suites</a><a href="#dining">Dining</a><a href="#experiences">Experiences</a></div></div><div><p className="eyebrow mb-6 text-[var(--color-gold-light)]">Reservations & location</p><p className="text-xs leading-7 text-white/60">{googleProfile.address}<br/><a href={`tel:${googleProfile.phone.replaceAll(' ', '')}`} className="hover:text-[var(--color-gold-light)]">{googleProfile.phone}</a><br/><a href="mailto:reservation@eyomerhotel.com" className="hover:text-[var(--color-gold-light)]">reservation@eyomerhotel.com</a><br/><a href="https://eyomerhotel.com/" className="hover:text-[var(--color-gold-light)]">eyomerhotel.com</a></p><a href={googleProfile.maps_url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-[9px] tracking-[.14em] text-[var(--color-gold-light)]">FIND THE HOTEL <ArrowUpRight size={13}/></a></div></div><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 pt-6 text-[9px] tracking-[.1em] text-white/35 sm:flex-row"><span>© {new Date().getFullYear()} EYOMER HOTEL. ALL RIGHTS RESERVED.</span><a href={googleProfile.maps_url} target="_blank" rel="noreferrer" className="hover:text-[var(--color-gold-light)]">VIEW ON GOOGLE MAPS</a></div></footer>
    </main>
  )
}
export default App

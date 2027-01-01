import { useMemo, useState } from 'react'
import ReservationForm from './ReservationForm'
import SiteHeader from './components/SiteHeader'
import RoomCard from './components/RoomCard'
import { ArrowDown, ArrowRight, ArrowUpRight, BedDouble, Coffee, ConciergeBell, Globe2, MapPin, Plane, Sparkles, UtensilsCrossed } from 'lucide-react'
import { GoogleRatingStrip, GoogleReviewsSection, GoogleFooterRating, useGoogleBusinessProfile } from './components/GoogleBusinessProfile'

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
  { no: '02', title: 'Dining at Eyomer', text: 'Gather over a considered menu, relaxed dining and Ethiopian hospitality.', image: photos.dining, tag: 'Flavours to remember' },
  { no: '03', title: 'Wellness rituals', text: 'Make time for restorative treatments and a moment of calm.', image: photos.wellness, tag: 'Space to reset' },
]

function App() {
  const googleProfile = useGoogleBusinessProfile()
  const [reservationOpen, setReservationOpen] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState<string | undefined>()
  const [collection, setCollection] = useState('All Suites')
  const [menuLanguage, setMenuLanguage] = useState<'en' | 'am'>('en')
  const [serviceNotice, setServiceNotice] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const openReservation = (roomName?: string) => { setSelectedRoom(roomName); setReservationOpen(true) }
  const filteredRooms = useMemo(() => collection === 'All Suites' ? rooms : collection === 'King & City' ? rooms.slice(0, 2) : collection === 'Executive' ? rooms.slice(2, 4) : rooms.slice(3, 4), [collection])
  const today = new Date().toISOString().slice(0, 10)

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
              <a href="#dining" className="inline-flex items-center gap-3 text-xs tracking-wide text-white/85"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40"><ArrowDown size={15} /></span> Discover Eyomer</a>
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

      <section className="relative z-10 mx-auto -mt-8 w-[calc(100%-2rem)] max-w-[1200px] border border-[var(--color-gold)]/30 bg-[var(--color-charcoal)] p-5 text-white shadow-2xl sm:p-7">
        <div className="mb-5 flex items-center justify-between gap-4"><p className="eyebrow text-[var(--color-gold-light)]">Plan your stay</p><span className="text-[10px] text-white/50">Reservation requests · No upfront payment</span></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_.8fr_1fr_auto] lg:items-end">
          <label className="booking-label">CHECK-IN<input type="date" min={today} value={checkIn} onChange={e => setCheckIn(e.target.value)} /></label>
          <label className="booking-label">CHECK-OUT<input type="date" min={checkIn || today} value={checkOut} onChange={e => setCheckOut(e.target.value)} /></label>
          <label className="booking-label">GUESTS<select value={guests} onChange={e => setGuests(e.target.value)}><option value="1">1 Guest</option><option value="2">2 Guests</option><option value="3">3 Guests</option><option value="4">4 Guests</option><option value="5">5+ Guests</option></select></label>
          <label className="booking-label">COLLECTION<select value={collection} onChange={e => setCollection(e.target.value)}><option>All Suites</option><option>King & City</option><option>Executive</option><option>Penthouse</option></select></label>
          <button type="button" onClick={() => openReservation()} className="gold-button whitespace-nowrap">CHECK STAY <ArrowUpRight className="ml-2 inline" size={14} /></button>
        </div>
        <p className="mt-4 text-[10px] text-white/45">Your request goes directly to our reservations team. Availability and rates are confirmed by hotel staff.</p>
      </section>

      <section id="story" className="section-pad grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="relative pb-10 pr-10"><img src={photos.story} alt="Warm and welcoming hotel suite" loading="lazy" className="h-[470px] w-full object-cover sm:h-[560px]" /><div className="absolute -bottom-1 right-0 w-[48%] border-[10px] border-[var(--color-alabaster)]"><img src={photos.dining} alt="Restaurant dining" loading="lazy" className="h-40 w-full object-cover sm:h-52" /></div><span className="editorial-font absolute -left-3 top-7 text-7xl text-[var(--color-gold)]">E.</span></div>
        <div className="max-w-xl"><p className="eyebrow mb-5 text-[var(--color-gold-dark)]">Our story</p><h2 className="editorial-font text-5xl leading-[1.05] sm:text-6xl">Crafted for calm,<br /><em className="font-normal text-[var(--color-gold-dark)]">rooted in Addis warmth.</em></h2><p className="mt-7 text-sm leading-8 text-[var(--color-muted)]">Established in 2019, Eyomer Hotel welcomes business and leisure travellers to Bole, Addis Ababa. Accommodation options include Standard, Deluxe, Semi-Deluxe and Junior Suite rooms, complemented by a rooftop swimming pool on the fifth floor, a stylish lounge and a full-service spa.</p><p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">The hotel brings together comfortable accommodation, dining and wellness in one convenient Bole location. Contact the team to confirm current room features, service hours and airport transfer arrangements before your stay.</p><div className="mt-9 grid grid-cols-2 gap-5 border-t border-[var(--color-line)] pt-7"><div><p className="editorial-font text-4xl text-[var(--color-gold-dark)]">24 / 7</p><p className="mt-2 text-[9px] font-semibold tracking-[.15em] text-[var(--color-muted)]">CONCIERGE CARE</p></div><div><p className="editorial-font text-4xl text-[var(--color-gold-dark)]">EN · አማ</p><p className="mt-2 text-[9px] font-semibold tracking-[.15em] text-[var(--color-muted)]">BILINGUAL EXPERIENCE</p></div></div></div>
      </section>

      <section className="section-pad bg-[var(--color-obsidian)] text-white">
        <div className="mb-12 max-w-2xl"><p className="eyebrow mb-4 text-[var(--color-gold-light)]">The Eyomer experience</p><h2 className="editorial-font text-5xl leading-tight sm:text-6xl">Thoughtful details.<br /><em className="font-normal text-[var(--color-gold-light)]">Meaningful moments.</em></h2></div>
        <div className="grid gap-px bg-[var(--color-gold)]/20 sm:grid-cols-2 lg:grid-cols-4">
          {[{icon:Plane,title:'Bole arrival care',text:'Airport pickup arrangements coordinated with your reservation request.'},{icon:Coffee,title:'Buna ceremony',text:'Discover the warmth and ritual of freshly prepared Ethiopian coffee.'},{icon:Globe2,title:'Digital concierge',text:'A bilingual guest-service concept designed around your stay.'},{icon:ConciergeBell,title:'Private gatherings',text:'Considered spaces for meetings, receptions and special occasions.'}].map(item => <article key={item.title} className="bg-[var(--color-charcoal)] p-7"><item.icon className="mb-7 text-[var(--color-gold-light)]" size={23}/><h3 className="editorial-font text-2xl">{item.title}</h3><p className="mt-3 text-xs leading-6 text-white/55">{item.text}</p></article>)}
        </div>
      </section>

      <section id="rooms" className="section-pad bg-[var(--color-ivory)]">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow mb-4 text-[var(--color-gold-dark)]">Accommodations</p><h2 className="editorial-font text-5xl sm:text-6xl">Rooms & <em className="font-normal text-[var(--color-gold-dark)]">signature suites.</em></h2></div><p className="max-w-md text-sm leading-7 text-[var(--color-muted)]">Find the space that feels right. Our team will share current rates and availability when responding to your enquiry.</p></div>
        <div className="mb-8 flex flex-wrap gap-2">{['All Suites','King & City','Executive','Penthouse'].map(item => <button key={item} type="button" onClick={() => setCollection(item)} className={collection === item ? 'filter-active' : 'filter-button'}>{item}</button>)}</div>
        <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{filteredRooms.map((room,index) => <RoomCard key={room.name} room={room} index={index} featured={index===0} onReserve={openReservation}/>)}</div>
        <p className="mt-7 max-w-3xl text-xs leading-6 text-[var(--color-muted)]">Rates are not displayed as fixed prices. Final pricing, availability and inclusions are provided by Eyomer Hotel reservations.</p>
      </section>

      <section id="dining" className="grid bg-[var(--color-charcoal)] text-white lg:grid-cols-2">
        <div className="min-h-[440px]"><img src={photos.dining} alt="A carefully prepared dining table" loading="lazy" className="h-full min-h-[440px] w-full object-cover"/></div>
        <div className="flex flex-col justify-center px-7 py-16 sm:px-14 lg:px-20"><p className="eyebrow mb-5 text-[var(--color-gold-light)]">Dining & digital menu</p><h2 className="editorial-font text-5xl leading-tight sm:text-6xl">A taste of Addis.<br /><em className="font-normal text-[var(--color-gold-light)]">A more effortless order.</em></h2><p className="mt-6 max-w-lg text-sm leading-8 text-white/60">Explore the bilingual restaurant and in-room dining menu concept in English or Amharic. The interactive preview below demonstrates the planned guest experience.</p>
          <div className="mt-8 flex gap-2"><button type="button" onClick={() => setMenuLanguage('en')} className={menuLanguage==='en'?'language-active':'language-button'}>English</button><button type="button" onClick={() => setMenuLanguage('am')} className={menuLanguage==='am'?'language-active':'language-button'}>አማርኛ</button></div>
          <div className="mt-4 border border-[var(--color-gold)]/30 bg-[var(--color-obsidian)] p-6"><div className="flex items-center justify-between"><span className="eyebrow text-[var(--color-gold-light)]">{menuLanguage==='en'?'DIGITAL MENU PREVIEW':'የዲጂታል ምናሌ ቅድመ እይታ'}</span><UtensilsCrossed size={19} className="text-[var(--color-gold-light)]"/></div><h3 className="editorial-font mt-5 text-3xl">{menuLanguage==='en'?'Dining at Eyomer':'በኢዮመር ምግብ'}</h3><p className="mt-2 text-xs leading-6 text-white/55">{menuLanguage==='en'?'A bilingual menu and room-service ordering experience is planned for guest use.':'ለእንግዶች የሁለት ቋንቋ ምናሌ እና የክፍል አገልግሎት ማዘዣ እየተዘጋጀ ነው።'}</p><span className="mt-5 inline-block border-b border-[var(--color-gold)] pb-2 text-[9px] tracking-[.14em] text-[var(--color-gold-light)]">GUEST MENU FEATURE · COMING SOON</span></div>
        </div>
      </section>

      <section id="experiences" className="section-pad bg-[var(--color-alabaster)]">
        <div className="mb-12 max-w-2xl"><p className="eyebrow mb-4 text-[var(--color-gold-dark)]">Life at Eyomer</p><h2 className="editorial-font text-5xl sm:text-6xl">Experiences & <em className="font-normal text-[var(--color-gold-dark)]">gatherings.</em></h2></div>
        <div className="grid gap-6 lg:grid-cols-3">{experiences.map(item=><article key={item.no} className="group"><div className="relative overflow-hidden"><img src={item.image} alt={item.title} loading="lazy" className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-105"/><span className="absolute bottom-4 left-4 bg-[var(--color-obsidian)] px-3 py-2 text-[9px] tracking-[.12em] text-[var(--color-gold-light)]">{item.tag}</span></div><div className="flex gap-5 border-b border-[var(--color-line)] py-6"><span className="text-xs text-[var(--color-gold-dark)]">{item.no}</span><div><h3 className="editorial-font text-2xl">{item.title}</h3><p className="mt-3 text-xs leading-6 text-[var(--color-muted)]">{item.text}</p></div></div></article>)}</div>
      </section>

      <GoogleReviewsSection profile={googleProfile} />

      <section id="services" className="section-pad bg-[var(--color-obsidian)] text-white"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><p className="eyebrow mb-5 text-[var(--color-gold-light)]">In-stay care</p><h2 className="editorial-font text-5xl leading-tight sm:text-6xl">Your room.<br /><em className="font-normal text-[var(--color-gold-light)]">Your comfort.</em></h2><p className="mt-6 text-sm leading-8 text-white/60">A room-specific digital concierge is part of our guest-services roadmap. The controls below are a design preview and do not yet send requests to hotel staff.</p><span className="mt-7 inline-block border border-[var(--color-gold)]/40 px-4 py-2 text-[9px] tracking-[.14em] text-[var(--color-gold-light)]">GUEST PORTAL · COMING SOON</span></div><div className="grid gap-3 sm:grid-cols-2">{[{name:'Housekeeping',detail:'Request room refresh',icon:Sparkles},{name:'Laundry pickup',detail:'Arrange laundry service',icon:ConciergeBell},{name:'Wake-up call',detail:'Plan your morning',icon:BedDouble},{name:'Room service',detail:'Explore dining options',icon:UtensilsCrossed}].map(item=><button type="button" key={item.name} onClick={()=>setServiceNotice(item.name+' will be available when the guest portal launches.')} className="flex items-center gap-4 border border-white/10 bg-[var(--color-charcoal)] p-5 text-left transition hover:border-[var(--color-gold)]/60"><item.icon className="text-[var(--color-gold-light)]" size={22}/><span><strong className="editorial-font block text-xl font-medium">{item.name}</strong><small className="mt-1 block text-[10px] text-white/50">{item.detail}</small></span><ArrowUpRight className="ml-auto text-white/35" size={15}/></button>)}</div></div>{serviceNotice&&<p role="status" className="mt-6 border-l border-[var(--color-gold)] pl-4 text-xs text-[var(--color-gold-light)]">{serviceNotice}</p>}</section>

      <section id="meetings" className="grid bg-[var(--color-ivory)] lg:grid-cols-2"><div className="min-h-[390px]"><img src={photos.meeting} alt="Elegant event and meeting space" loading="lazy" className="h-full min-h-[390px] w-full object-cover"/></div><div className="flex flex-col justify-center px-7 py-16 sm:px-16 lg:px-20"><p className="eyebrow mb-5 text-[var(--color-gold-dark)]">Private salons & events</p><h2 className="editorial-font text-5xl leading-tight sm:text-6xl">Gather well.<br /><em className="font-normal text-[var(--color-gold-dark)]">Connect meaningfully.</em></h2><p className="mt-6 max-w-md text-sm leading-8 text-[var(--color-muted)]">Our team can help shape executive meetings, diplomatic gatherings and intimate receptions around your needs.</p><a href="mailto:info@eyomerhotel.com?subject=Meeting%20and%20event%20enquiry" className="mt-8 inline-flex items-center gap-3 text-[10px] font-bold tracking-[.16em] text-[var(--color-gold-dark)]">DISCUSS YOUR EVENT <ArrowRight size={15}/></a></div></section>

      {reservationOpen&&<ReservationForm selectedRoom={selectedRoom} onClose={()=>setReservationOpen(false)}/>}
      <footer id="contact" className="bg-[var(--color-obsidian)] px-6 py-14 text-white md:px-12 lg:px-20"><div className="mx-auto grid max-w-[1440px] gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.2fr_.8fr_1fr]"><div><a href="#home" className="editorial-font text-4xl tracking-[.18em]">EYOMER</a><p className="mt-2 text-[9px] tracking-[.32em] text-[var(--color-gold-light)]">BOLE · ADDIS ABABA</p><p className="mt-6 max-w-xs text-xs leading-7 text-white/50">Contemporary boutique hospitality in Bole, Addis Ababa. Reservations are confirmed directly by our team, with no online payment.</p><GoogleFooterRating profile={googleProfile} /></div><div><p className="eyebrow mb-6 text-[var(--color-gold-light)]">Explore</p><div className="grid gap-3 text-xs text-white/60"><a href="#story">Our story</a><a href="#rooms">Rooms & suites</a><a href="#dining">Dining & QR menu</a><a href="#experiences">Experiences</a><a href="#google-reviews">Google reviews</a><a href="#services">Guest services</a></div></div><div><p className="eyebrow mb-6 text-[var(--color-gold-light)]">Reservations & location</p><p className="text-xs leading-7 text-white/60">{googleProfile.address}<br/><a href={`tel:${googleProfile.phone.replaceAll(' ', '')}`} className="hover:text-[var(--color-gold-light)]">{googleProfile.phone}</a><br/><a href="mailto:reservation@eyomerhotel.com" className="hover:text-[var(--color-gold-light)]">reservation@eyomerhotel.com</a><br/><a href="https://eyomerhotel.com/" className="hover:text-[var(--color-gold-light)]">eyomerhotel.com</a></p><a href={googleProfile.maps_url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-[9px] tracking-[.14em] text-[var(--color-gold-light)]">FIND THE HOTEL <ArrowUpRight size={13}/></a></div></div><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 pt-6 text-[9px] tracking-[.1em] text-white/35 sm:flex-row"><span>© {new Date().getFullYear()} EYOMER HOTEL. ALL RIGHTS RESERVED.</span><span>BOLE · ADDIS ABABA · ETHIOPIA</span></div></footer>
    </main>
  )
}
export default App

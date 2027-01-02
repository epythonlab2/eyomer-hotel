import { useEffect, useMemo, useState } from 'react'
import ReservationForm from './ReservationForm'
import SiteHeader from './components/SiteHeader'
import RoomCard from './components/RoomCard'
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Search } from 'lucide-react'
import { GoogleRatingStrip, GoogleReviewsSection, useGoogleBusinessProfile } from './components/GoogleBusinessProfile'

const photos = {
  hero: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2200&q=82',
  story: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=78',
  dining: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=78',
  pool: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1400&q=78',
  wellness: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=78',
}
const rooms = [
  { name: 'Standard Room', category: 'Standard', detail: 'A comfortable, air-conditioned room with the essential facilities for a restful visit to Addis Ababa.', image: photos.story },
  { name: 'Standard Double Room', category: 'Standard', detail: 'A welcoming double-room option for couples and guests travelling together.', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=76' },
  { name: 'Deluxe Room', category: 'Deluxe', detail: 'An air-conditioned room designed for a comfortable stay, whether visiting for business or leisure.', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=76' },
  { name: 'Junior Suite', category: 'Suite', detail: 'A suite option offering a more spacious setting for your stay in Bole.', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=76' },
  { name: 'Twin Bed Room', category: 'Standard', detail: 'A twin-bed option suited to friends, colleagues and travelling companions.', image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=76' },
]
const experiences = [
  { no: '01', title: 'Rooftop pool & panoramic lounge', text: 'Enjoy the rooftop swimming pool and a 360-degree panoramic lounge with drinks, cocktails and mocktails.', image: photos.pool, tag: 'A view above Addis' },
  { no: '02', title: 'Moroccan bath & wellness', text: 'Discover traditional hammam, body scrubs, exfoliation, massages, aromatherapy and facial treatments.', image: photos.wellness, tag: 'Moroccan wellness' },
  { no: '03', title: 'Airport shuttle & guest care', text: 'The hotel lists airport pick-up and drop-off shuttle service, a 24-hour front desk and in-house laundry among its guest services.', image: photos.story, tag: 'Here when you need us' },
  { no: '04', title: 'Meetings & celebrations', text: 'A 100-seat conference room, high-speed Wi-Fi and breakfast buffet support business and leisure stays.', image: photos.dining, tag: 'Gather at Eyomer' },
]

function App() {
  const googleProfile = useGoogleBusinessProfile()
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try { return localStorage.getItem('eyomer-theme') === 'dark' ? 'dark' : 'light' } catch { return 'light' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('eyomer-theme', theme) } catch { /* Theme still works for this visit. */ }
  }, [theme])
  const [reservationOpen, setReservationOpen] = useState(false)
  const [reservationKey, setReservationKey] = useState(0)
  const [selectedRoom, setSelectedRoom] = useState<string | undefined>()
  const [roomCategory, setRoomCategory] = useState('All rooms')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('1')
  const today = new Date().toLocaleDateString('en-CA')
  const filteredRooms = useMemo(() => roomCategory === 'All rooms' ? rooms : rooms.filter((room) => room.category === roomCategory), [roomCategory])
  const openReservation = (roomName?: string) => {
    setSelectedRoom(roomName)
    setReservationKey((key) => key + 1)
    setReservationOpen(true)
  }
  const searchStay = () => {
    if (!checkIn || !checkOut || checkOut <= checkIn) return
    setSelectedRoom(undefined)
    setReservationOpen(true)
  }

  return (
    <main className="bg-[var(--color-alabaster)] text-[var(--color-ink)]">
      <GoogleRatingStrip profile={googleProfile} />
      <SiteHeader theme={theme} onToggleTheme={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} onReserve={() => openReservation()} />
      <section id="home" className="relative flex min-h-[600px] items-end overflow-hidden bg-[var(--color-obsidian)] pb-20 pt-32 text-white sm:min-h-[680px]">
        <img src={photos.hero} alt="A serene hotel pool surrounded by greenery" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-20">
          <div className="max-w-3xl">
            <h1 className="editorial-font text-[clamp(3.8rem,8vw,7.8rem)] leading-[.88] tracking-[-.045em]">Timeless serenity<br /><em className="font-normal text-[var(--color-gold-light)]">in the heart of Bole.</em></h1>
            <p className="mt-8 max-w-xl text-sm leading-8 text-white/90 sm:text-base">A refined urban sanctuary shaped by contemporary Ethiopian character, intimate hospitality and the warmth of Addis Ababa.</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a href="#rooms" className="gold-button">EXPLORE SUITES <ArrowUpRight className="ml-4 inline" size={15} /></a>
              <a href="#story" className="inline-flex items-center gap-3 text-xs tracking-wide text-white/95"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40"><ArrowDown size={15} /></span> Discover Eyomer</a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 right-8 hidden -rotate-90 text-[9px] tracking-[.3em] text-white/50 xl:block">SCROLL TO EXPLORE</div>
      </section>

      <section aria-label="Search your stay" className="relative z-10 mx-auto -mt-1 w-full max-w-[1440px] px-5 sm:px-10 lg:px-20">
        <div className="grid gap-4 border border-[var(--color-gold)]/30 bg-[var(--color-obsidian)] p-5 text-white shadow-[0_22px_55px_rgba(18,16,14,.18)] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_.8fr_auto] lg:items-end lg:gap-5 lg:px-7 lg:py-6">
          <label className="booking-label">CHECK IN
            <input aria-label="Check-in date" type="date" min={today} value={checkIn} onChange={(event) => setCheckIn(event.target.value)} />
          </label>
          <label className="booking-label">CHECK OUT
            <input aria-label="Check-out date" type="date" min={checkIn || today} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} />
          </label>
          <label className="booking-label">GUESTS
            <select aria-label="Number of guests" value={guests} onChange={(event) => setGuests(event.target.value)}>
              {['1','2','3','4','5','6'].map((count) => <option key={count} value={count}>{count} {count === '1' ? 'Guest' : 'Guests'}</option>)}
            </select>
          </label>
          <button type="button" onClick={searchStay} disabled={!checkIn || !checkOut || checkOut <= checkIn} className="inline-flex min-h-[47px] items-center justify-center gap-3 bg-[var(--color-gold)] px-6 text-[10px] font-bold tracking-[.14em] text-[var(--color-obsidian)] transition hover:bg-[var(--color-gold-light)] disabled:cursor-not-allowed disabled:opacity-45"><Search size={15}/> CHECK AVAILABILITY</button>
          <p className="text-[10px] leading-5 text-white/60 sm:col-span-2 lg:col-span-4">A stay enquiry only — our reservations team will confirm availability and rates. No online payment.</p>
        </div>
      </section>

      <section id="story" className="section-pad grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="relative pb-10 pr-10"><img src={photos.story} alt="Warm and welcoming hotel suite" loading="lazy" decoding="async" className="h-[470px] w-full object-cover sm:h-[560px]" /><div className="absolute -bottom-1 right-0 w-[48%] border-[10px] border-[var(--color-alabaster)]"><img src={photos.dining} alt="Restaurant dining" loading="lazy" decoding="async" className="h-40 w-full object-cover sm:h-52" /></div></div>
        <div className="max-w-xl"><p className="eyebrow mb-5 text-[var(--color-gold-dark)]">Our story</p><h2 className="editorial-font text-5xl leading-[1.05] sm:text-6xl">Crafted for calm,<br /><em className="font-normal text-[var(--color-gold-dark)]">rooted in Addis warmth.</em></h2><p className="mt-7 text-sm leading-8 text-[var(--color-muted)]">Eyomer is a boutique hotel in Bole, Addis Ababa, approximately one kilometre from Bole International Airport. The hotel describes its offering as an all-in-one stay: air-conditioned accommodation, dining and drinks, traditional Ethiopian coffee, a rooftop pool and panoramic lounge, plus wellness facilities including steam, sauna, massage and gym services.</p><p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">The hotel website lists 33 rooms and highlights complimentary continental breakfast, Wi-Fi, airport shuttle, steam, sauna and swimming-pool access for guests. Please confirm current inclusions with the reservations team when enquiring.</p></div>
      </section>

      <section id="rooms" className="section-pad bg-[var(--color-ivory)]">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow mb-4 text-[var(--color-gold-dark)]">Accommodations</p><h2 className="editorial-font text-5xl sm:text-6xl">Rooms & <em className="font-normal text-[var(--color-gold-dark)]">signature suites.</em></h2></div><p className="max-w-md text-sm leading-7 text-[var(--color-muted)]">Find the space that feels right. Our team will share current rates and availability when responding to your enquiry.</p></div>
        
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter rooms by category">{['All rooms','Standard','Deluxe','Suite'].map((category) => <button key={category} type="button" aria-pressed={roomCategory === category} onClick={() => setRoomCategory(category)} className={roomCategory === category ? 'filter-active' : 'filter-button'}>{category}</button>)}</div>
        <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{filteredRooms.map((room,index) => <RoomCard key={room.name} room={room} index={index} featured={roomCategory === 'All rooms' && index===0} onReserve={openReservation}/>)}</div>
        <p className="mt-7 max-w-3xl text-xs leading-6 text-[var(--color-muted)]">Rates are not displayed as fixed prices. Final pricing, availability and inclusions are provided by Eyomer Hotel reservations.</p>
      </section>

      <section id="dining" className="grid bg-[var(--color-charcoal)] text-white lg:grid-cols-2">
        <div className="min-h-[420px]"><img src={photos.dining} alt="Dining at Eyomer Hotel" loading="lazy" decoding="async" className="h-full min-h-[420px] w-full object-cover"/></div>
        <div className="flex flex-col justify-center px-7 py-16 sm:px-14 lg:px-20"><p className="eyebrow mb-5 text-[var(--color-gold-light)]">Dining</p><h2 className="editorial-font text-5xl leading-tight sm:text-6xl">Good food.<br /><em className="font-normal text-[var(--color-gold-light)]">Warm hospitality.</em></h2><p className="mt-6 max-w-lg text-sm leading-8 text-white/80">Enjoy a varied menu from starters to dessert, alongside alcoholic and non-alcoholic drinks, cocktails and mocktails in the rooftop lounge. The hotel also describes buffet breakfast and 24-hour room service. Contact the team for current menus and service availability.</p><a href="mailto:hoteleyomer@gmail.com?subject=Dining%20enquiry" className="mt-8 inline-flex items-center gap-3 text-[10px] font-bold tracking-[.16em] text-[var(--color-gold-light)]">DINING ENQUIRIES <ArrowRight size={15}/></a></div>
      </section>

      <section id="experiences" className="section-pad bg-[var(--color-alabaster)]">
        <div className="mb-12 max-w-2xl"><p className="eyebrow mb-4 text-[var(--color-gold-dark)]">Life at Eyomer</p><h2 className="editorial-font text-5xl sm:text-6xl">Experiences & <em className="font-normal text-[var(--color-gold-dark)]">gatherings.</em></h2></div>
        <div className="grid gap-6 md:grid-cols-2">{experiences.map(item=><article key={item.no} className="group"><div className="relative overflow-hidden"><img src={item.image} alt={item.title} loading="lazy" decoding="async" className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-105"/><span className="absolute bottom-4 left-4 bg-[var(--color-obsidian)] px-3 py-2 text-[9px] tracking-[.12em] text-[var(--color-gold-light)]">{item.tag}</span></div><div className="flex gap-5 border-b border-[var(--color-line)] py-6"><span className="text-xs text-[var(--color-gold-dark)]">{item.no}</span><div><h3 className="editorial-font text-2xl">{item.title}</h3><p className="mt-3 text-xs leading-6 text-[var(--color-muted)]">{item.text}</p></div></div></article>)}</div>
      </section>

      <GoogleReviewsSection profile={googleProfile} />

      {reservationOpen&&<ReservationForm key={reservationKey} selectedRoom={selectedRoom} initialCheckIn={checkIn} initialCheckOut={checkOut} initialAdults={guests} onClose={()=>setReservationOpen(false)}/> }
      <footer id="contact" className="bg-[var(--color-obsidian)] px-6 py-14 text-white md:px-12 lg:px-20"><div className="mx-auto grid max-w-[1440px] gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.2fr_.8fr_1fr]"><div><a href="#home" className="editorial-font text-4xl tracking-[.18em]">EYOMER</a><p className="mt-2 text-[10px] font-semibold tracking-[.22em] text-[var(--color-gold-light)]">BOLE · ADDIS ABABA</p><p className="mt-6 max-w-xs text-xs leading-7 text-white/75">Contemporary boutique hospitality in Bole, Addis Ababa. Reservations are confirmed directly by our team, with no online payment.</p></div><div><p className="eyebrow mb-6 text-[var(--color-gold-light)]">Explore</p><div className="grid gap-3 text-xs text-white/80"><a href="#story">Our story</a><a href="#rooms">Rooms & suites</a><a href="#dining">Dining</a><a href="#experiences">Experiences</a></div></div><div><p className="eyebrow mb-6 text-[var(--color-gold-light)]">Reservations & location</p><p className="text-xs leading-7 text-white/80">Bole Sub-City, behind Friendship, beside Chaka Buna, Addis Ababa, Ethiopia.<br/><a href="tel:+25192440327" className="hover:text-[var(--color-gold-light)]">+251 924 40327</a><br/><a href="tel:+251116166472" className="hover:text-[var(--color-gold-light)]">+251 11 616 6472</a><br/><a href="tel:+251116166387" className="hover:text-[var(--color-gold-light)]">+251 11 616 6387</a><br/><a href="mailto:hoteleyomer@gmail.com" className="hover:text-[var(--color-gold-light)]">hoteleyomer@gmail.com</a><br/><a href="mailto:eyomerhotel@gmail.com" className="hover:text-[var(--color-gold-light)]">eyomerhotel@gmail.com</a></p><a href={googleProfile.maps_url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[.1em] text-[var(--color-gold-light)]">FIND THE HOTEL <ArrowUpRight size={13}/></a></div></div><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 pt-6 text-[9px] tracking-[.1em] text-white/65 sm:flex-row"><span>© {new Date().getFullYear()} EYOMER HOTEL. ALL RIGHTS RESERVED.</span><a href="https://royalbusinessgroupet.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[var(--color-gold-light)] transition-colors hover:text-white">A ROYAL BUSINESS GROUP COMPANY <ArrowUpRight size={11}/></a></div></footer>
    </main>
  )
}
export default App
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, CalendarDays, CheckCircle2, X } from 'lucide-react'

const roomOptions = ['Standard Room', 'Standard Double', 'Deluxe Room', 'Junior Suite', 'Twin Bed Room']

type ReservationFields = {
  name: string
  email: string
  phone: string
  room: string
  checkIn: string
  checkOut: string
  arrivalTime: string
  adults: string
  children: string
  airportTransfer: boolean
  message: string
}

type ReservationFormProps = {
  selectedRoom?: string
  initialCheckIn?: string
  initialCheckOut?: string
  initialAdults?: string
  onClose: () => void
}

const initialFields = (room: string, checkIn = '', checkOut = '', adults = '1'): ReservationFields => ({
  name: '', email: '', phone: '', room, checkIn, checkOut,
  arrivalTime: '', adults, children: '0', airportTransfer: false, message: '',
})

function localDateValue() {
  const date = new Date()
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset())
  return date.toISOString().slice(0, 10)
}

export default function ReservationForm({ selectedRoom, initialCheckIn, initialCheckOut, initialAdults, onClose }: ReservationFormProps) {
  const [fields, setFields] = useState(() => initialFields(selectedRoom ?? roomOptions[0], initialCheckIn, initialCheckOut, initialAdults))
  const [error, setError] = useState('')
  const [prepared, setPrepared] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const dialogRef = useRef<HTMLElement>(null)
  const today = localDateValue()

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.querySelector<HTMLElement>('input, select, textarea, button')?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )).filter((element) => element.offsetParent !== null)
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [onClose])

  function update<K extends keyof ReservationFields>(key: K, value: ReservationFields[K]) {
    setFields((current) => {
      const next = { ...current, [key]: value }
      if (key === 'checkIn' && next.checkOut && next.checkOut <= String(value)) next.checkOut = ''
      return next
    })
    setError('')
    setPrepared(false)
    setSuccessMessage('')
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!fields.checkIn || !fields.checkOut || fields.checkOut <= fields.checkIn) {
      setError('Please choose a check-out date after your check-in date.')
      return
    }

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '')
    if (apiBaseUrl) {
      setSubmitting(true)
      try {
        const response = await fetch(`${apiBaseUrl}/api/reservations`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            guest_name: fields.name, email: fields.email, phone: fields.phone,
            room_type: fields.room, check_in: fields.checkIn, check_out: fields.checkOut,
            arrival_time: fields.arrivalTime || null, adults: Number(fields.adults),
            children: Number(fields.children), airport_transfer: fields.airportTransfer,
            message: fields.message || null,
          }),
        })
        const result: { reference?: string; message?: string; detail?: string } = await response.json()
        if (!response.ok) throw new Error(result.detail || 'The request could not be submitted. Please try again.')
        setSuccessMessage(`Request ${result.reference ?? ''} received. ${result.message ?? 'The hotel team will contact you to confirm availability.'}`)
      } catch (submissionError) {
        setError(submissionError instanceof Error ? submissionError.message : 'The request could not be submitted.')
      } finally {
        setSubmitting(false)
      }
      return
    }

    const body = [
      'RESERVATION REQUEST', '',
      `Guest name: ${fields.name}`, `Email: ${fields.email}`, `Phone: ${fields.phone}`,
      `Room preference: ${fields.room}`, `Check-in: ${fields.checkIn}`,
      `Check-out: ${fields.checkOut}`, `Arrival time: ${fields.arrivalTime || 'Not specified'}`,
      `Adults: ${fields.adults}`, `Children: ${fields.children}`,
      `Airport transfer requested: ${fields.airportTransfer ? 'Yes' : 'No'}`, '',
      `Special requests: ${fields.message || 'None'}`, '',
      'Please confirm availability and the current rate. I understand this is a request, not a confirmed reservation.',
    ].join('\n')
    const params = new URLSearchParams({ subject: `Room reservation request - ${fields.name} - ${fields.checkIn}`, body })
    window.location.href = `mailto:hoteleyomer@gmail.com?${params.toString()}`
    setPrepared(true)
  }

  const fieldClass = 'mt-2.5 w-full rounded-sm border-0 bg-[var(--color-stone)] px-4 py-3.5 text-[14px] font-normal text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-muted)] hover:bg-[#e8e6e3] focus:bg-[#e8e6e3] focus:ring-1 focus:ring-inset focus:ring-[var(--color-gold-dark)]'
  const labelClass = 'block text-[11px] font-semibold uppercase tracking-[.11em] leading-5 text-[var(--color-muted)]'
  const requiredMark = <span aria-hidden="true" className="ml-1 text-[var(--color-gold-dark)]">*</span>

  return (
    <div
      className="fixed inset-0 z-[120] flex items-end justify-center bg-[#323031]/80 p-0 sm:items-center sm:p-5"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-title"
        aria-describedby="reservation-description"
        tabIndex={-1}
        className="flex max-h-[96dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-xl bg-[var(--color-alabaster)] shadow-2xl outline-none sm:max-h-[92vh] sm:rounded-xl"
      >
        <div className="relative flex shrink-0 items-start justify-between gap-6 bg-[var(--color-obsidian)] px-6 py-7 text-[#fffdfa] sm:px-10 sm:py-9">
          <div className="max-w-2xl">
            <p className="eyebrow text-[var(--color-gold-light)]">EYOMER HOTEL · ROOM ENQUIRY</p>
            <h2 id="reservation-title" className="editorial-font mt-2 text-[2.65rem] leading-[.98] sm:text-6xl">Request a room.</h2>
            <p id="reservation-description" className="mt-3 max-w-xl text-[13px] leading-6 text-white/65 sm:text-sm">
              Share your dates and details. Our reservations team will confirm availability and the current room rate with you.
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close reservation dialog" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-white/75 transition-colors hover:border-[var(--color-gold-light)] hover:bg-white/10 hover:text-white">
            <X size={18} />
          </button>
          <span aria-hidden="true" className="absolute bottom-0 left-6 h-px w-20 bg-[var(--color-gold-light)] sm:left-10" />
        </div>

        <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="hidden flex-col justify-between bg-[var(--color-charcoal)] p-7 text-[#fffdfa] md:flex">
            <div>
              <p className="text-[9px] font-semibold tracking-[.2em] text-[var(--color-gold-light)]">YOUR ENQUIRY</p>
              <div className="mt-7 border-b border-white/10 pb-6">
                <p className="text-[10px] tracking-[.13em] text-white/45">ROOM PREFERENCE</p>
                <p className="editorial-font mt-2 text-3xl leading-tight">{fields.room}</p>
              </div>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-[10px] tracking-[.13em] text-white/45">CHECK-IN</p>
                  <p className="mt-1 text-sm">{fields.checkIn || 'Choose your date'}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[.13em] text-white/45">CHECK-OUT</p>
                  <p className="mt-1 text-sm">{fields.checkOut || 'Choose your date'}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[.13em] text-white/45">GUESTS</p>
                  <p className="mt-1 text-sm">{fields.adults} adults · {fields.children} children</p>
                </div>
              </div>
            </div>
            <p className="border-t border-white/10 pt-5 text-[11px] leading-5 text-white/50">No payment is taken online. Your room is confirmed only after our team contacts you.</p>
          </aside>

          <form onSubmit={submit} className="min-h-0 px-5 py-6 sm:px-9 sm:py-8">
            <div className="mb-7 flex items-center justify-between gap-4 border-b border-[var(--color-line)] pb-4 md:hidden">
              <div>
                <p className="text-[9px] font-semibold tracking-[.16em] text-[var(--color-gold-dark)]">ROOM PREFERENCE</p>
                <p className="editorial-font mt-1 text-2xl text-[var(--color-ink)]">{fields.room}</p>
              </div>
              <p className="max-w-[125px] text-right text-[10px] leading-4 text-[var(--color-muted)]">Rates confirmed by our team</p>
            </div>

            <section aria-labelledby="stay-details-title" className="pb-7">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-[var(--color-gold-dark)]">01 / THE VISIT</p>
                  <h3 id="stay-details-title" className="editorial-font mt-1 text-[2rem] leading-tight text-[var(--color-ink)]">When will you join us?</h3>
                </div>
                <p className="pb-1 text-[10px] text-[var(--color-muted)]"><span className="text-[var(--color-gold-dark)]">*</span> Required</p>
              </div>
              <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                <label className={labelClass}>Room preference{requiredMark}
                  <select className={fieldClass} required value={fields.room} onChange={(e) => update('room', e.target.value)}>
                    {roomOptions.map((room) => <option key={room}>{room}</option>)}
                  </select>
                </label>
                <label className={labelClass}>Estimated arrival <span className="font-normal normal-case tracking-normal text-[var(--color-muted)]">(optional)</span>
                  <input className={fieldClass} type="time" value={fields.arrivalTime} onChange={(e) => update('arrivalTime', e.target.value)} />
                </label>
                <label className={labelClass}>Check-in date{requiredMark}
                  <input className={fieldClass} type="date" min={today} required value={fields.checkIn} onChange={(e) => update('checkIn', e.target.value)} />
                </label>
                <label className={labelClass}>Check-out date{requiredMark}
                  <input className={fieldClass} type="date" min={fields.checkIn || today} required value={fields.checkOut} onChange={(e) => update('checkOut', e.target.value)} />
                </label>
                <div className="grid grid-cols-2 gap-4 sm:col-span-2 sm:max-w-sm">
                  <label className={labelClass}>Adults
                    <input className={fieldClass} type="number" min="1" max="12" required value={fields.adults} onChange={(e) => update('adults', e.target.value)} />
                  </label>
                  <label className={labelClass}>Children
                    <input className={fieldClass} type="number" min="0" max="12" required value={fields.children} onChange={(e) => update('children', e.target.value)} />
                  </label>
                </div>
              </div>
            </section>

            <section aria-labelledby="guest-details-title" className="border-t border-[var(--color-line)] py-7">
              <p className="eyebrow text-[var(--color-gold-dark)]">02 / CONTACT</p>
              <h3 id="guest-details-title" className="editorial-font mt-1 text-[2rem] leading-tight text-[var(--color-ink)]">Your details</h3>
              <div className="mt-5 grid gap-x-5 gap-y-5 sm:grid-cols-2">
                <label className={labelClass}>Full name{requiredMark}
                  <input className={fieldClass} autoComplete="name" required value={fields.name} onChange={(e) => update('name', e.target.value)} placeholder="Your full name" />
                </label>
                <label className={labelClass}>Email address{requiredMark}
                  <input className={fieldClass} type="email" autoComplete="email" required value={fields.email} onChange={(e) => update('email', e.target.value)} placeholder="name@example.com" />
                </label>
                <label className={labelClass}>Phone number{requiredMark}
                  <input className={fieldClass} type="tel" autoComplete="tel" required value={fields.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+251 ..." />
                </label>
              </div>
            </section>

            <section aria-labelledby="preferences-title" className="border-t border-[var(--color-line)] py-7">
              <p className="eyebrow text-[var(--color-gold-dark)]">03 / PREFERENCES</p>
              <h3 id="preferences-title" className="editorial-font mt-1 text-[2rem] leading-tight text-[var(--color-ink)]">A few finishing details</h3>
              <div className="mt-5 grid gap-5">
                <label className="flex cursor-pointer items-start gap-3 rounded-sm bg-[var(--color-stone)] p-4 text-[13px] leading-6 text-[var(--color-ink)] transition-colors hover:bg-[#ece7de]">
                  <input type="checkbox" checked={fields.airportTransfer} onChange={(e) => update('airportTransfer', e.target.checked)} className="mt-1 h-4 w-4 accent-[var(--color-gold-dark)]" />
                  <span><span className="block text-[11px] font-semibold uppercase tracking-[.1em]">Airport transfer</span><span className="text-xs text-[var(--color-muted)]">Please contact me about transfer arrangements.</span></span>
                </label>
                <label className={labelClass}>Special requests <span className="font-normal normal-case tracking-normal text-[var(--color-muted)]">(optional)</span>
                  <textarea className={fieldClass} rows={3} value={fields.message} onChange={(e) => update('message', e.target.value)} placeholder="Let us know how we can make your visit more comfortable." />
                </label>
              </div>
            </section>

            {error && <p role="alert" className="mb-4 rounded-sm bg-red-50 px-4 py-3 text-xs leading-5 text-red-800">{error}</p>}
            {prepared && <p role="status" className="mb-4 flex items-center gap-2 text-xs text-[var(--color-gold-dark)]"><CheckCircle2 size={16} /> Your email application should open with the request. Send it to contact the hotel.</p>}
            {successMessage && <p role="status" className="mb-4 flex items-start gap-2 rounded-sm bg-[var(--color-stone)] px-4 py-3 text-xs leading-6 text-[var(--color-gold-dark)]"><CheckCircle2 className="mt-1 shrink-0" size={16} /> {successMessage}</p>}

            <div className="flex flex-col gap-4 border-t border-[var(--color-line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex max-w-sm items-start gap-2 text-[11px] leading-5 text-[var(--color-muted)]">
                <CalendarDays className="mt-0.5 shrink-0 text-[var(--color-gold-dark)]" size={15} />
                Your enquiry is not a confirmed reservation. Our team will contact you to confirm availability.
              </p>
              <button type="submit" disabled={submitting} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-[var(--color-obsidian)] px-7 py-4 text-[10px] font-semibold tracking-[.13em] text-white transition-colors hover:bg-[var(--color-gold-dark)] disabled:cursor-wait disabled:opacity-60">
                {submitting ? 'SENDING REQUEST…' : 'SEND ROOM ENQUIRY'} <ArrowUpRight size={15} />
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CalendarDays, CheckCircle2 } from 'lucide-react'

const roomOptions = [
  'Standard Room',
  'Standard Double',
  'Deluxe Room',
  'Junior Suite',
  'Twin Bed Room',
]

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

const initialFields: ReservationFields = {
  name: '',
  email: '',
  phone: '',
  room: roomOptions[0],
  checkIn: '',
  checkOut: '',
  arrivalTime: '',
  adults: '1',
  children: '0',
  airportTransfer: false,
  message: '',
}

function ReservationForm() {
  const [fields, setFields] = useState(initialFields)
  const [error, setError] = useState('')
  const [prepared, setPrepared] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const today = new Date().toISOString().slice(0, 10)

  function update<K extends keyof ReservationFields>(key: K, value: ReservationFields[K]) {
    setFields((current) => ({ ...current, [key]: value }))
    setError('')
    setPrepared(false)
    setSuccessMessage('')
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (fields.checkOut <= fields.checkIn) {
      setError('Check-out must be later than check-in.')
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
      'RESERVATION REQUEST',
      '',
      `Guest name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone}`,
      `Room preference: ${fields.room}`,
      `Check-in: ${fields.checkIn}`,
      `Check-out: ${fields.checkOut}`,
      `Arrival time: ${fields.arrivalTime || 'Not specified'}`,
      `Adults: ${fields.adults}`,
      `Children: ${fields.children}`,
      `Airport transfer requested: ${fields.airportTransfer ? 'Yes' : 'No'}`,
      '',
      `Additional details: ${fields.message || 'None'}`,
      '',
      'Please confirm availability and the current rate. I understand this is a request, not a confirmed reservation.',
    ].join('\n')

    const params = new URLSearchParams({
      subject: `Reservation request - ${fields.name} - ${fields.checkIn}`,
      body,
    })
    window.location.href = `mailto:reservation@eyomerhotel.com?${params.toString()}`
    setPrepared(true)
  }

  const fieldClass = 'mt-2 w-full border border-[var(--color-line)] bg-white px-4 py-3.5 text-sm text-[var(--color-ink)] outline-none transition focus:border-[var(--color-forest)]'
  const labelClass = 'text-[10px] font-bold tracking-[.12em] text-[var(--color-forest)]'

  return (
    <section id="reservation" className="section-pad bg-white">
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-5 text-[var(--color-forest)]">A few details, then we take it from here</p>
          <h2 className="display-font text-4xl leading-tight tracking-[-.03em] sm:text-5xl">Make a stay<br /><em className="font-normal text-[var(--color-forest)]">request.</em></h2>
          <p className="mt-7 text-sm leading-8 text-[var(--color-muted)]">Share your preferred dates and room. Our reservations team will respond to confirm availability, the applicable rate and the next steps.</p>
          <div className="mt-9 border-l-2 border-[var(--color-gold)] pl-5">
            <p className="text-xs font-semibold text-[var(--color-ink)]">No online payment required</p>
            <p className="mt-2 text-xs leading-6 text-[var(--color-muted)]">This form prepares an email request to the hotel. Your stay is not confirmed until the reservations team replies.</p>
          </div>
          <div className="mt-10 flex items-center gap-3 text-xs text-[var(--color-muted)]"><CalendarDays size={17} className="text-[var(--color-gold)]" /> Flexible dates? Call +251 11 616 6387</div>
        </div>

        <form onSubmit={submit} className="border border-[var(--color-line)] bg-[var(--color-ivory)] p-6 sm:p-9">
          <div className="mb-7 flex items-center justify-between border-b border-[var(--color-line)] pb-5">
            <div><p className="eyebrow text-[var(--color-forest)]">Reservation enquiry</p><p className="mt-2 text-xs text-[var(--color-muted)]">Fields marked with * are required.</p></div>
            <span className="display-font text-3xl text-[var(--color-gold)]">E.</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>FULL NAME *
              <input className={fieldClass} autoComplete="name" required value={fields.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" />
            </label>
            <label className={labelClass}>EMAIL ADDRESS *
              <input className={fieldClass} type="email" autoComplete="email" required value={fields.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" />
            </label>
            <label className={labelClass}>PHONE NUMBER *
              <input className={fieldClass} type="tel" autoComplete="tel" required value={fields.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+251 ..." />
            </label>
            <label className={labelClass}>ROOM PREFERENCE *
              <select className={fieldClass} value={fields.room} onChange={(e) => update('room', e.target.value)}>
                {roomOptions.map((room) => <option key={room}>{room}</option>)}
              </select>
            </label>
            <label className={labelClass}>CHECK-IN *
              <input className={fieldClass} type="date" min={today} required value={fields.checkIn} onChange={(e) => update('checkIn', e.target.value)} />
            </label>
            <label className={labelClass}>CHECK-OUT *
              <input className={fieldClass} type="date" min={fields.checkIn || today} required value={fields.checkOut} onChange={(e) => update('checkOut', e.target.value)} />
            </label>
            <label className={labelClass}>ARRIVAL TIME
              <input className={fieldClass} type="time" value={fields.arrivalTime} onChange={(e) => update('arrivalTime', e.target.value)} />
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className={labelClass}>ADULTS
                <input className={fieldClass} type="number" min="1" max="12" required value={fields.adults} onChange={(e) => update('adults', e.target.value)} />
              </label>
              <label className={labelClass}>CHILDREN
                <input className={fieldClass} type="number" min="0" max="12" required value={fields.children} onChange={(e) => update('children', e.target.value)} />
              </label>
            </div>
            <label className="sm:col-span-2 flex cursor-pointer items-start gap-3 border border-[var(--color-line)] bg-white p-4 text-xs leading-5 text-[var(--color-muted)]">
              <input type="checkbox" checked={fields.airportTransfer} onChange={(e) => update('airportTransfer', e.target.checked)} className="mt-1 accent-[var(--color-forest)]" />
              I would like the hotel to contact me about airport transfer arrangements.
            </label>
            <label className={`${labelClass} sm:col-span-2`}>ADDITIONAL DETAILS
              <textarea className={fieldClass} rows={3} value={fields.message} onChange={(e) => update('message', e.target.value)} placeholder="Any requests or information that may help our team..." />
            </label>
          </div>
          {error && <p role="alert" className="mt-5 text-xs font-medium text-red-700">{error}</p>}
          {prepared && <p role="status" className="mt-5 flex items-center gap-2 text-xs text-[var(--color-forest)]"><CheckCircle2 size={16} /> Your email app should open with the request details. Send the email to contact the hotel.</p>}
          {successMessage && <p role="status" className="mt-5 flex items-start gap-2 text-xs leading-6 text-[var(--color-forest)]"><CheckCircle2 className="mt-1 shrink-0" size={16} /> {successMessage}</p>}
          <button type="submit" disabled={submitting} className="mt-7 inline-flex w-full items-center justify-center gap-3 bg-[var(--color-forest)] px-6 py-4 text-[10px] font-bold tracking-[.16em] text-white transition hover:bg-[var(--color-forest-dark)]">{submitting ? 'SENDING REQUEST...' : import.meta.env.VITE_API_BASE_URL ? 'SEND RESERVATION REQUEST' : 'CONTINUE TO EMAIL'} <ArrowUpRight size={15} /></button>
          <p className="mt-4 text-center text-[10px] leading-5 text-[var(--color-muted)]">Submitting opens your email application. No payment details are collected.</p>
        </form>
      </div>
    </section>
  )
}

export default ReservationForm

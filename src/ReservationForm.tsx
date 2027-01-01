import { useEffect, useState, type FormEvent } from 'react'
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
  onClose: () => void
}

const initialFields = (room: string): ReservationFields => ({
  name: '', email: '', phone: '', room, checkIn: '', checkOut: '',
  arrivalTime: '', adults: '1', children: '0', airportTransfer: false, message: '',
})

export default function ReservationForm({ selectedRoom, onClose }: ReservationFormProps) {
  const [fields, setFields] = useState(() => initialFields(selectedRoom ?? roomOptions[0]))
  const [error, setError] = useState('')
  const [prepared, setPrepared] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const today = new Date().toISOString().slice(0, 10)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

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
      'RESERVATION REQUEST', '',
      `Guest name: ${fields.name}`, `Email: ${fields.email}`, `Phone: ${fields.phone}`,
      `Room preference: ${fields.room}`, `Check-in: ${fields.checkIn}`,
      `Check-out: ${fields.checkOut}`, `Arrival time: ${fields.arrivalTime || 'Not specified'}`,
      `Adults: ${fields.adults}`, `Children: ${fields.children}`,
      `Airport transfer requested: ${fields.airportTransfer ? 'Yes' : 'No'}`, '',
      `Additional details: ${fields.message || 'None'}`, '',
      'Please confirm availability and the current rate. I understand this is a request, not a confirmed reservation.',
    ].join('\\n')
    const params = new URLSearchParams({ subject: `Room reservation request - ${fields.name} - ${fields.checkIn}`, body })
    window.location.href = `mailto:reservation@eyomerhotel.com?${params.toString()}`
    setPrepared(true)
  }

  const fieldClass = 'mt-2.5 w-full rounded-lg border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-normal text-[var(--color-ink)] outline-none transition placeholder:text-slate-400 focus:border-[var(--color-forest)] focus:ring-2 focus:ring-[var(--color-forest)]/10'
  const labelClass = 'block text-xs font-medium leading-5 tracking-[.01em] text-[var(--color-ink)]'

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[rgba(8,20,17,.72)] p-0 backdrop-blur-sm sm:items-center sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="reservation-title" className="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-[var(--color-ivory)] shadow-2xl sm:rounded-2xl">
        <div className="flex items-start justify-between border-b border-[var(--color-line)] bg-white px-5 py-5 sm:px-8">
          <div>
            <p className="eyebrow text-[var(--color-forest)]">Eyomer Hotel · Addis Ababa</p>
            <h2 id="reservation-title" className="display-font mt-2 text-3xl text-[var(--color-ink)]">Reserve a room</h2>
            <p className="mt-2 text-xs text-[var(--color-muted)]">Share your stay details. Our team will confirm availability and the current rate.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close reservation dialog" className="rounded-full border border-[var(--color-line)] p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-ivory)] hover:text-[var(--color-ink)]"><X size={18} /></button>
        </div>

        <form onSubmit={submit} className="overflow-y-auto px-5 py-6 sm:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-line)] bg-white p-4">
            <div><p className="text-[10px] font-semibold tracking-[.1em] text-[var(--color-muted)]">YOUR ROOM SELECTION</p><p className="display-font mt-1 text-xl text-[var(--color-ink)]">{fields.room}</p></div>
            <p className="text-xs text-[var(--color-muted)]">Our reservations team will share the current rate.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>Full name <span className="text-[var(--color-forest)]">*</span>
              <input className={fieldClass} autoComplete="name" required value={fields.name} onChange={(e) => update('name', e.target.value)} placeholder="Enter your full name" />
            </label>
            <label className={labelClass}>Email address <span className="text-[var(--color-forest)]">*</span>
              <input className={fieldClass} type="email" autoComplete="email" required value={fields.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" />
            </label>
            <label className={labelClass}>Phone number <span className="text-[var(--color-forest)]">*</span>
              <input className={fieldClass} type="tel" autoComplete="tel" required value={fields.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+251 ..." />
            </label>
            <label className={labelClass}>Room preference <span className="text-[var(--color-forest)]">*</span>
              <select className={fieldClass} required value={fields.room} onChange={(e) => update('room', e.target.value)}>
                {roomOptions.map((room) => <option key={room}>{room}</option>)}
              </select>
            </label>
            <label className={labelClass}>Check-in <span className="text-[var(--color-forest)]">*</span>
              <input className={fieldClass} type="date" min={today} required value={fields.checkIn} onChange={(e) => update('checkIn', e.target.value)} />
            </label>
            <label className={labelClass}>Check-out <span className="text-[var(--color-forest)]">*</span>
              <input className={fieldClass} type="date" min={fields.checkIn || today} required value={fields.checkOut} onChange={(e) => update('checkOut', e.target.value)} />
            </label>
            <label className={labelClass}>Estimated arrival time
              <input className={fieldClass} type="time" value={fields.arrivalTime} onChange={(e) => update('arrivalTime', e.target.value)} />
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className={labelClass}>Adults
                <input className={fieldClass} type="number" min="1" max="12" required value={fields.adults} onChange={(e) => update('adults', e.target.value)} />
              </label>
              <label className={labelClass}>Children
                <input className={fieldClass} type="number" min="0" max="12" required value={fields.children} onChange={(e) => update('children', e.target.value)} />
              </label>
            </div>
            <label className="sm:col-span-2 flex cursor-pointer items-start gap-3 rounded-lg border border-[var(--color-line)] bg-white p-4 text-xs leading-5 text-[var(--color-muted)]">
              <input type="checkbox" checked={fields.airportTransfer} onChange={(e) => update('airportTransfer', e.target.checked)} className="mt-1 accent-[var(--color-forest)]" />
              I would like the team to contact me about airport transfer arrangements.
            </label>
            <label className={`${labelClass} sm:col-span-2`}>Special requests <span className="font-normal text-[var(--color-muted)]">(optional)</span>
              <textarea className={fieldClass} rows={3} value={fields.message} onChange={(e) => update('message', e.target.value)} placeholder="Share any preferences or arrangements that would make your stay more comfortable." />
            </label>
          </div>
          {error && <p role="alert" className="mt-5 text-xs font-medium text-red-700">{error}</p>}
          {prepared && <p role="status" className="mt-5 flex items-center gap-2 text-xs text-[var(--color-forest)]"><CheckCircle2 size={16} /> Your email application should open with the request. Send it to contact the hotel.</p>}
          {successMessage && <p role="status" className="mt-5 flex items-start gap-2 text-xs leading-6 text-[var(--color-forest)]"><CheckCircle2 className="mt-1 shrink-0" size={16} /> {successMessage}</p>}
          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[var(--color-line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-sm text-[10px] leading-5 text-[var(--color-muted)]"><CalendarDays className="mr-1 inline" size={13} /> No online payment is required. Your stay is confirmed only after our team contacts you.</p>
            <button type="submit" disabled={submitting} className="inline-flex items-center justify-center gap-3 rounded-lg bg-[var(--color-forest)] px-6 py-4 text-[10px] font-bold tracking-[.14em] text-white transition hover:bg-[var(--color-forest-dark)] disabled:cursor-wait disabled:opacity-60">
              {submitting ? 'SENDING REQUEST…' : 'SUBMIT RESERVATION REQUEST'} <ArrowUpRight size={15} />
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

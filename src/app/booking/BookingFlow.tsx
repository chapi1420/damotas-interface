'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { clinic, dentists, etb, mapsUrl, visits, type Dentist, type Visit } from '@/lib/clinic'
import { fmtTime, longDate, slotsFor, upcomingDays, type Day } from '@/lib/schedule'

const STEPS = ['Treatment', 'Dentist', 'Date & time', 'Your details'] as const
const ANY = 'any'
const DAYS_AHEAD = 14

type Booking = {
  ref: string
  visit: Visit
  dentist: Dentist
  day: Day
  start: number
  name: string
  phone: string
  note: string
  createdAt: string
}

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ')

function normalizePhone(raw: string) {
  const digits = raw.replace(/[\s\-()]/g, '')
  const m = digits.match(/^(?:\+?251|0)?([79]\d{8})$/)
  return m ? `+251 ${m[1].slice(0, 3)} ${m[1].slice(3, 6)} ${m[1].slice(6)}` : null
}

function makeRef(day: Day) {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `DS-${day.iso.slice(5).replace('-', '')}-${rand}`
}

function icsFor(b: Booking) {
  const [y, m, d] = b.day.iso.split('-').map(Number)
  // Addis Ababa is UTC+3 all year.
  const startUtc = new Date(Date.UTC(y, m - 1, d, 0, b.start - 180))
  const endUtc = new Date(startUtc.getTime() + b.visit.minutes * 60_000)
  const stamp = (dt: Date) => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Damotas Dental//Booking//EN',
    'BEGIN:VEVENT',
    `UID:${b.ref}@damotadentalclinic.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(startUtc)}`,
    `DTEND:${stamp(endUtc)}`,
    `SUMMARY:${b.visit.name} · Damotas Dental`,
    `LOCATION:${clinic.address.line1}\\, ${clinic.address.line2}\\, ${clinic.address.city}`,
    `DESCRIPTION:With ${b.dentist.name}. Ref ${b.ref}. Call ${clinic.phones[0].display} to change.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export default function BookingFlow() {
  const [step, setStep] = useState(0)
  const [reached, setReached] = useState(0)
  const [visitId, setVisitId] = useState<string | null>(null)
  const [dentistId, setDentistId] = useState<string>(ANY)
  const [dayIso, setDayIso] = useState<string | null>(null)
  const [start, setStart] = useState<number | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [touched, setTouched] = useState(false)
  const [booking, setBooking] = useState<Booking | null>(null)
  const [days, setDays] = useState<Day[]>([])
  const panelRef = useRef<HTMLDivElement>(null)

  // Client-only: dates depend on "now", and deep links come from the query string.
  useEffect(() => {
    setDays(upcomingDays(DAYS_AHEAD))
    const params = new URLSearchParams(window.location.search)
    const s = params.get('service')
    const d = params.get('dentist')
    if (d && dentists.some((x) => x.id === d)) setDentistId(d)
    if (s && visits.some((v) => v.id === s)) {
      setVisitId(s)
      setStep(1)
      setReached(1)
    }
  }, [])

  const visit = visits.find((v) => v.id === visitId) ?? null
  const eligible = useMemo(
    () => (visit ? dentists.filter((d) => visit.dentists.includes(d.id)) : dentists),
    [visit]
  )
  const shownVisits = useMemo(() => {
    if (dentistId === ANY) return visits
    return [...visits].sort(
      (a, b) => Number(b.dentists.includes(dentistId)) - Number(a.dentists.includes(dentistId))
    )
  }, [dentistId])

  // Per-day slots; "any dentist" merges eligible dentists and remembers who is free.
  const slotTable = useMemo(() => {
    const table = new Map<string, { start: number; free: boolean; who: string | null }[]>()
    if (!visit) return table
    const pool = dentistId === ANY ? eligible.map((d) => d.id) : [dentistId]
    for (const day of days) {
      const perDentist = pool.map((id) => ({ id, slots: slotsFor(day, id, visit.minutes) }))
      const base = perDentist[0]?.slots ?? []
      table.set(
        day.iso,
        base.map((s, i) => {
          const who = perDentist.find((p) => p.slots[i]?.free)?.id ?? null
          return { start: s.start, free: who !== null, who }
        })
      )
    }
    return table
  }, [days, visit, dentistId, eligible])

  const freeCount = (iso: string) => slotTable.get(iso)?.filter((s) => s.free).length ?? 0
  const daySlots = dayIso ? slotTable.get(dayIso) ?? [] : []
  const chosenSlot = daySlots.find((s) => s.start === start && s.free) ?? null
  const day = days.find((d) => d.iso === dayIso) ?? null
  const assigned =
    dentistId !== ANY
      ? dentists.find((d) => d.id === dentistId) ?? null
      : chosenSlot?.who
        ? dentists.find((d) => d.id === chosenSlot.who) ?? null
        : null

  // Pick the first day with free slots whenever the schedule changes.
  useEffect(() => {
    if (!visit || days.length === 0) return
    if (dayIso && freeCount(dayIso) > 0) return
    const first = days.find((d) => d.open && freeCount(d.iso) > 0)
    setDayIso(first?.iso ?? null)
    setStart(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slotTable])

  const phoneOk = normalizePhone(phone) !== null
  const nameOk = name.trim().length >= 2
  const canContinue = [!!visit, true, !!chosenSlot, nameOk && phoneOk][step]

  function go(to: number) {
    setStep(to)
    setReached((r) => Math.max(r, to))
    requestAnimationFrame(() => {
      const top = panelRef.current?.getBoundingClientRect().top ?? 0
      if (top < 0) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  function chooseVisit(id: string) {
    setVisitId(id)
    const v = visits.find((x) => x.id === id)
    if (v && dentistId !== ANY && !v.dentists.includes(dentistId)) setDentistId(ANY)
    setStart(null)
    go(1)
  }

  function chooseDentist(id: string) {
    setDentistId(id)
    setStart(null)
    go(2)
  }

  function submit() {
    setTouched(true)
    if (!visit || !day || !chosenSlot || !assigned || !nameOk || !phoneOk) return
    const b: Booking = {
      ref: makeRef(day),
      visit,
      dentist: assigned,
      day,
      start: chosenSlot.start,
      name: name.trim(),
      phone: normalizePhone(phone)!,
      note: note.trim(),
      createdAt: new Date().toISOString(),
    }
    try {
      const key = 'damotas.bookings'
      const saved = JSON.parse(localStorage.getItem(key) ?? '[]')
      localStorage.setItem(key, JSON.stringify([...saved, b]))
    } catch {
      /* storage unavailable: booking still shown */
    }
    setBooking(b)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function next() {
    if (!canContinue) {
      if (step === 3) setTouched(true)
      return
    }
    if (step === 3) submit()
    else go(step + 1)
  }

  function downloadIcs() {
    if (!booking) return
    const url = URL.createObjectURL(new Blob([icsFor(booking)], { type: 'text/calendar' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `damotas-${booking.ref}.ics`
    a.click()
    URL.revokeObjectURL(url)
  }

  function reset() {
    setBooking(null)
    setStep(0)
    setReached(0)
    setVisitId(null)
    setDentistId(ANY)
    setStart(null)
    setNote('')
    setTouched(false)
  }

  if (booking) return <Confirmation booking={booking} onIcs={downloadIcs} onAgain={reset} />

  const summaryRows: [string, string | null, number][] = [
    ['Treatment', visit?.name ?? null, 0],
    ['Dentist', dentistId === ANY ? (assigned ? `${assigned.name} (first available)` : 'First available') : assigned?.name ?? null, 1],
    ['When', day && chosenSlot ? `${longDate(day.iso)}, ${fmtTime(chosenSlot.start)}` : null, 2],
    ['Patient', nameOk ? name.trim() : null, 3],
  ]

  return (
    <div className="wrap grid gap-8 pb-32 pt-8 lg:grid-cols-[1fr_20rem] lg:gap-12 lg:pb-16 lg:pt-12">
      <div ref={panelRef} className="min-w-0 scroll-mt-32">
        <h1 className="h2">Book an appointment</h1>

        {/* Stepper */}
        <ol className="mt-8 grid grid-cols-4 gap-2" aria-label="Booking steps">
          {STEPS.map((label, i) => {
            const active = i === step
            const done = i < step || (i <= reached && i !== step && summaryRows[i][1])
            return (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => i <= reached && go(i)}
                  disabled={i > reached}
                  aria-current={active ? 'step' : undefined}
                  className="group w-full text-left disabled:cursor-default"
                >
                  <span
                    className={cx(
                      'block h-1 rounded-full transition-colors',
                      active ? 'bg-brand' : done ? 'bg-ink' : 'bg-line'
                    )}
                  />
                  <span
                    className={cx(
                      'mt-2 block text-xs font-semibold sm:text-sm',
                      active ? 'text-ink' : i <= reached ? 'text-ink-soft group-hover:text-ink' : 'text-ink-mute/70'
                    )}
                  >
                    <span className="num mr-1.5 hidden sm:inline">{i + 1}</span>
                    {label}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        <div className="mt-8">
          {step === 0 && (
            <fieldset>
              <legend className="text-lg font-semibold">What do you need?</legend>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {shownVisits.map((v) => {
                  const selected = v.id === visitId
                  return (
                    <li key={v.id}>
                      <button
                        type="button"
                        onClick={() => chooseVisit(v.id)}
                        aria-pressed={selected}
                        className={cx(
                          'flex h-full w-full items-start justify-between gap-4 rounded-md border px-4 py-3.5 text-left transition-colors',
                          selected ? 'border-brand bg-brand-tint ring-1 ring-brand' : 'border-line hover:border-ink'
                        )}
                      >
                        <span>
                          <span className="block font-semibold">{v.name}</span>
                          <span className="mt-0.5 block text-sm text-ink-mute">{v.detail}</span>
                        </span>
                        <span className="shrink-0 text-right text-sm">
                          <span className="num block font-semibold">ETB {etb(v.from)}</span>
                          <span className="num block text-ink-mute">{v.minutes} min</span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <p className="mt-4 text-sm text-ink-mute">
                Prices are starting fees. Not sure? Choose a consultation and the dentist will plan
                treatment with you.
              </p>
            </fieldset>
          )}

          {step === 1 && (
            <fieldset>
              <legend className="text-lg font-semibold">Who would you like to see?</legend>
              <ul className="mt-4 grid gap-2">
                <li>
                  <DentistOption
                    selected={dentistId === ANY}
                    title="First available dentist"
                    sub="Most open times. We match you to the right specialist."
                    onClick={() => chooseDentist(ANY)}
                  />
                </li>
                {eligible.map((d) => (
                  <li key={d.id}>
                    <DentistOption
                      selected={dentistId === d.id}
                      title={d.name}
                      sub={d.title}
                      extra={d.areas.join(' · ')}
                      onClick={() => chooseDentist(d.id)}
                    />
                  </li>
                ))}
              </ul>
            </fieldset>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-lg font-semibold">Pick a day</h2>
              <div className="-mx-5 mt-4 overflow-x-auto px-5 sm:mx-0 sm:px-0">
                <ul className="flex gap-2 pb-2 sm:grid sm:grid-cols-7">
                  {days.map((d) => {
                    const free = d.open ? freeCount(d.iso) : 0
                    const disabled = free === 0
                    const selected = d.iso === dayIso
                    return (
                      <li key={d.iso} className="shrink-0">
                        <button
                          type="button"
                          disabled={disabled}
                          onClick={() => {
                            setDayIso(d.iso)
                            setStart(null)
                          }}
                          aria-pressed={selected}
                          aria-label={`${longDate(d.iso)}${d.open ? `, ${free} times free` : ', closed'}`}
                          className={cx(
                            'flex w-[4.25rem] flex-col items-center rounded-md border py-2.5 transition-colors sm:w-full',
                            selected && 'border-ink bg-ink text-white',
                            !selected && !disabled && 'border-line hover:border-ink',
                            disabled && 'border-transparent bg-[#f4f6f8] text-ink-mute/60'
                          )}
                        >
                          <span className="text-xs font-medium">{d.dow}</span>
                          <span className="num mt-0.5 text-xl font-semibold">{d.day}</span>
                          <span className={cx('text-[0.7rem]', selected ? 'text-white/70' : 'text-ink-mute')}>
                            {!d.open ? 'Closed' : free === 0 ? 'Full' : d.month}
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>

              {day && (
                <div className="mt-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-lg font-semibold">{longDate(day.iso)}</h2>
                    <span className="num text-sm text-ink-mute">{freeCount(day.iso)} open</span>
                  </div>
                  {(['Morning', 'Afternoon'] as const).map((part) => {
                    const list = daySlots.filter((s) => (part === 'Morning' ? s.start < 12 * 60 : s.start >= 12 * 60))
                    if (list.length === 0) return null
                    return (
                      <div key={part} className="mt-5">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-mute">{part}</h3>
                        <ul className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-6">
                          {list.map((s) => {
                            const selected = s.start === start && s.free
                            return (
                              <li key={s.start}>
                                <button
                                  type="button"
                                  disabled={!s.free}
                                  onClick={() => setStart(s.start)}
                                  aria-pressed={selected}
                                  className={cx(
                                    'num w-full rounded-md border py-2.5 text-sm font-semibold transition-colors',
                                    selected && 'border-brand bg-brand text-white',
                                    !selected && s.free && 'border-line hover:border-ink',
                                    !s.free && 'border-transparent bg-[#f4f6f8] font-normal text-ink-mute/50 line-through'
                                  )}
                                >
                                  {fmtTime(s.start)}
                                </button>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    )
                  })}
                </div>
              )}

              {days.length > 0 && !day && (
                <p className="mt-6 text-ink-soft">
                  No open times in the next two weeks. Call{' '}
                  <a className="font-semibold underline" href={`tel:${clinic.phones[0].tel}`}>
                    {clinic.phones[0].display}
                  </a>{' '}
                  and the front desk will fit you in.
                </p>
              )}
            </div>
          )}

          {step === 3 && (
            <form
              className="grid max-w-lg gap-5"
              onSubmit={(e) => {
                e.preventDefault()
                next()
              }}
              noValidate
            >
              <Field
                id="name"
                label="Full name"
                value={name}
                onChange={setName}
                autoComplete="name"
                error={touched && !nameOk ? 'Enter your name.' : null}
              />
              <Field
                id="phone"
                label="Phone number"
                value={phone}
                onChange={setPhone}
                autoComplete="tel"
                inputMode="tel"
                placeholder="09xx xxx xxx"
                hint="The front desk calls this number to confirm."
                error={touched && !phoneOk ? 'Enter an Ethiopian mobile number, e.g. 0911 234 567.' : null}
              />
              <div>
                <label htmlFor="note" className="text-sm font-semibold">
                  Anything we should know? <span className="font-normal text-ink-mute">Optional</span>
                </label>
                <textarea
                  id="note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Pain, allergies, insurance or company plan…"
                  className="mt-2 w-full rounded-md border border-line px-3 py-2.5 outline-none placeholder:text-ink-mute focus:border-brand"
                />
              </div>
              <button type="submit" className="hidden" aria-hidden tabIndex={-1} />
            </form>
          )}
        </div>
      </div>

      {/* Summary: sidebar on desktop, bottom bar on mobile */}
      <aside className="hidden lg:block">
        <div className="sticky top-32 rounded-md border border-line p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-mute">Your visit</h2>
          <dl className="mt-3">
            {summaryRows.map(([label, value, i]) => (
              <div key={label} className="border-b border-line py-3 last:border-0">
                <dt className="flex justify-between text-xs text-ink-mute">
                  {label}
                  {value && i !== step && (
                    <button type="button" className="font-semibold text-brand-dark hover:underline" onClick={() => go(i)}>
                      Change
                    </button>
                  )}
                </dt>
                <dd className={cx('mt-1 text-sm', value ? 'font-semibold' : 'text-ink-mute/70')}>{value ?? '—'}</dd>
              </div>
            ))}
          </dl>
          {visit && (
            <p className="num mt-2 flex justify-between border-t border-ink pt-3 text-sm">
              <span>From</span>
              <span className="font-semibold">ETB {etb(visit.from)}</span>
            </p>
          )}
          <NavButtons step={step} canContinue={canContinue} onBack={() => go(step - 1)} onNext={next} />
          <p className="mt-4 text-xs leading-5 text-ink-mute">
            Prototype: requests are saved on this device only. To book now, call{' '}
            <a href={`tel:${clinic.phones[0].tel}`} className="num underline">
              {clinic.phones[0].display}
            </a>
            .
          </p>
        </div>
      </aside>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 backdrop-blur lg:hidden">
        <div className="wrap py-3">
          <p className="truncate text-xs text-ink-mute">
            {[visit?.name, day && chosenSlot ? `${day.dow} ${day.day} ${day.month}, ${fmtTime(chosenSlot.start)}` : null]
              .filter(Boolean)
              .join(' · ') || 'Choose a treatment to start'}
          </p>
          <NavButtons step={step} canContinue={canContinue} onBack={() => go(step - 1)} onNext={next} compact />
        </div>
      </div>
    </div>
  )
}

function NavButtons({
  step,
  canContinue,
  onBack,
  onNext,
  compact = false,
}: {
  step: number
  canContinue: boolean
  onBack: () => void
  onNext: () => void
  compact?: boolean
}) {
  const label = step === 3 ? 'Request appointment' : 'Continue'
  return (
    <div className={cx('flex gap-2', compact ? 'mt-2' : 'mt-5')}>
      {step > 0 && (
        <button type="button" onClick={onBack} className="btn-ghost px-4">
          Back
        </button>
      )}
      <button
        type="button"
        onClick={onNext}
        aria-disabled={!canContinue}
        className={cx('btn-primary flex-1', !canContinue && 'opacity-40')}
      >
        {label}
      </button>
    </div>
  )
}

function DentistOption({
  selected,
  title,
  sub,
  extra,
  onClick,
}: {
  selected: boolean
  title: string
  sub: string
  extra?: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cx(
        'flex w-full items-center justify-between gap-4 rounded-md border px-4 py-3.5 text-left transition-colors',
        selected ? 'border-brand bg-brand-tint ring-1 ring-brand' : 'border-line hover:border-ink'
      )}
    >
      <span>
        <span className="block font-semibold">{title}</span>
        <span className="mt-0.5 block text-sm text-ink-soft">{sub}</span>
        {extra && <span className="mt-1 block text-xs text-ink-mute">{extra}</span>}
      </span>
      <span
        aria-hidden
        className={cx(
          'h-4 w-4 shrink-0 rounded-full border',
          selected ? 'border-[5px] border-brand' : 'border-line'
        )}
      />
    </button>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  ...rest
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error: string | null
  hint?: string
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'id'>) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={cx(
          'mt-2 w-full rounded-md border px-3 py-2.5 outline-none placeholder:text-ink-mute focus:border-brand',
          error ? 'border-red-600' : 'border-line'
        )}
        {...rest}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-ink-mute">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

function Confirmation({ booking, onIcs, onAgain }: { booking: Booking; onIcs: () => void; onAgain: () => void }) {
  const rows: [string, string][] = [
    ['Treatment', booking.visit.name],
    ['Dentist', booking.dentist.name],
    ['Date', longDate(booking.day.iso)],
    ['Time', `${fmtTime(booking.start)} – ${fmtTime(booking.start + booking.visit.minutes)}`],
    ['Patient', booking.name],
    ['Phone', booking.phone],
    ['Starting fee', `ETB ${etb(booking.visit.from)}`],
  ]
  return (
    <div className="wrap max-w-2xl py-12 lg:py-16">
      <p className="eyebrow">Request received</p>
      <h1 className="h2 mt-3">See you on {longDate(booking.day.iso).split(',')[0]}</h1>
      <p className="mt-3 text-ink-soft">
        The front desk will call <span className="num font-semibold text-ink">{booking.phone}</span> to
        confirm. Please arrive 10 minutes early.
      </p>

      <div className="mt-8 rounded-md border border-line">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <span className="text-sm text-ink-mute">Reference</span>
          <span className="num font-mono text-lg font-semibold tracking-wider">{booking.ref}</span>
        </div>
        <dl className="px-5">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 border-b border-line py-3 text-sm last:border-0">
              <dt className="text-ink-mute">{k}</dt>
              <dd className="num text-right font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={onIcs} className="btn-primary">
          Add to calendar
        </button>
        <a href={mapsUrl} target="_blank" rel="noreferrer" className="btn-ghost">
          Directions
        </a>
        <a href={`tel:${clinic.phones[0].tel}`} className="btn-ghost">
          Call to change
        </a>
      </div>

      <div className="mt-10 border-t border-line pt-6 text-sm text-ink-soft">
        <p>
          <span className="font-semibold text-ink">{clinic.address.line1}</span>, {clinic.address.line2},{' '}
          {clinic.address.city}
        </p>
        <div className="mt-4 flex gap-5">
          <button type="button" onClick={onAgain} className="font-semibold text-brand-dark hover:underline">
            Book another visit
          </button>
          <Link href="/" className="font-semibold text-brand-dark hover:underline">
            Back to home
          </Link>
        </div>
        <p className="mt-6 text-xs text-ink-mute">
          Prototype: this request is stored on this device only and has not been sent to the clinic.
        </p>
      </div>
    </div>
  )
}

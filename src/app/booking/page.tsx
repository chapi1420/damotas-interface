'use client'

import { useEffect, useMemo, useState, useTransition } from 'react'

type Service = {
  id: string
  name: string
  icon: string
  duration: string
  price: string
  blurb: string
}

type Dentist = {
  id: string
  name: string
  specialty: string
  focus: string
  rating: number
  nextAvailable: string
  recommendedFor: string[]
}

type Slot = {
  time: string
  available: boolean
  recommended?: boolean
  traffic: 'Low traffic' | 'Peak time'
}

const steps = [
  { id: 1, name: 'Service', description: 'Choose the care you need' },
  { id: 2, name: 'Dentist', description: 'Pick a specialist' },
  { id: 3, name: 'Schedule', description: 'Select an open slot' },
  { id: 4, name: 'Confirm', description: 'Review and finish' },
]

const services: Service[] = [
  {
    id: 'checkup',
    name: 'General Checkup',
    icon: 'Spark',
    duration: '20 min',
    price: 'ETB 700',
    blurb: 'A quick oral exam and preventive care review.',
  },
  {
    id: 'cleaning',
    name: 'Teeth Cleaning',
    icon: 'Wave',
    duration: '40 min',
    price: 'ETB 1,100',
    blurb: 'Professional cleaning with stain and plaque removal.',
  },
  {
    id: 'braces',
    name: 'Orthodontic Review',
    icon: 'Align',
    duration: '35 min',
    price: 'ETB 1,500',
    blurb: 'Ideal for braces follow-ups and bite assessment.',
  },
  {
    id: 'whitening',
    name: 'Smile Whitening',
    icon: 'Glow',
    duration: '50 min',
    price: 'ETB 2,200',
    blurb: 'Brightening session with sensitivity-conscious care.',
  },
]

const dentists: Dentist[] = [
  {
    id: 'dr-liya',
    name: 'Dr. Liya Bekele',
    specialty: 'General & Preventive Dentistry',
    focus: 'Great for first-time visits and routine care.',
    rating: 4.9,
    nextAvailable: 'Today at 10:30',
    recommendedFor: ['checkup', 'cleaning', 'whitening'],
  },
  {
    id: 'dr-samuel',
    name: 'Dr. Samuel Tadesse',
    specialty: 'Restorative Dentistry',
    focus: 'Known for calm consultations and detailed explanations.',
    rating: 4.8,
    nextAvailable: 'Today at 14:00',
    recommendedFor: ['checkup', 'cleaning'],
  },
  {
    id: 'dr-hana',
    name: 'Dr. Hana Alem',
    specialty: 'Orthodontics',
    focus: 'Best fit for braces, alignment, and bite concerns.',
    rating: 5.0,
    nextAvailable: 'Tomorrow at 09:00',
    recommendedFor: ['braces'],
  },
]

const dates = [
  { value: '2026-04-12', label: 'Sun, Apr 12', available: true },
  { value: '2026-04-13', label: 'Mon, Apr 13', available: true },
  { value: '2026-04-14', label: 'Tue, Apr 14', available: false },
  { value: '2026-04-15', label: 'Wed, Apr 15', available: true },
  { value: '2026-04-16', label: 'Thu, Apr 16', available: true },
]

const slotsByDate: Record<string, Slot[]> = {
  '2026-04-12': [
    { time: '09:00', available: false, traffic: 'Peak time' },
    { time: '10:30', available: true, recommended: true, traffic: 'Low traffic' },
    { time: '12:00', available: true, traffic: 'Low traffic' },
    { time: '14:00', available: true, traffic: 'Peak time' },
    { time: '16:30', available: false, traffic: 'Peak time' },
  ],
  '2026-04-13': [
    { time: '09:00', available: true, recommended: true, traffic: 'Low traffic' },
    { time: '11:00', available: true, traffic: 'Low traffic' },
    { time: '13:30', available: false, traffic: 'Peak time' },
    { time: '15:00', available: true, traffic: 'Peak time' },
    { time: '17:00', available: true, traffic: 'Low traffic' },
  ],
  '2026-04-15': [
    { time: '08:30', available: false, traffic: 'Peak time' },
    { time: '10:00', available: true, recommended: true, traffic: 'Low traffic' },
    { time: '12:30', available: true, traffic: 'Low traffic' },
    { time: '14:30', available: true, traffic: 'Peak time' },
    { time: '16:00', available: false, traffic: 'Peak time' },
  ],
  '2026-04-16': [
    { time: '09:30', available: true, recommended: true, traffic: 'Low traffic' },
    { time: '11:30', available: true, traffic: 'Low traffic' },
    { time: '13:00', available: false, traffic: 'Peak time' },
    { time: '15:30', available: true, traffic: 'Peak time' },
    { time: '17:30', available: true, traffic: 'Low traffic' },
  ],
}

const initialDate = dates.find((date) => date.available)?.value ?? ''

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ')
}

function iconForService(icon: string) {
  if (icon === 'Wave') return '≈'
  if (icon === 'Align') return '||'
  if (icon === 'Glow') return '✦'
  return '✳'
}

export default function Booking() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(services[0]?.id ?? null)
  const [selectedDentistId, setSelectedDentistId] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState(initialDate)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [bookingReference, setBookingReference] = useState('')
  const [error, setError] = useState('')
  const [isDentistLoading, setIsDentistLoading] = useState(false)
  const [isSlotLoading, setIsSlotLoading] = useState(false)
  const [isPending, startTransition] = useTransition()

  const recommendedDentists = useMemo(() => {
    if (!selectedServiceId) return dentists
    return [...dentists].sort((a, b) => {
      const aRecommended = a.recommendedFor.includes(selectedServiceId) ? 1 : 0
      const bRecommended = b.recommendedFor.includes(selectedServiceId) ? 1 : 0
      return bRecommended - aRecommended
    })
  }, [selectedServiceId])

  const selectedService =
    services.find((service) => service.id === selectedServiceId) ?? null
  const selectedDentist =
    dentists.find((dentist) => dentist.id === selectedDentistId) ?? null
  const availableSlots = slotsByDate[selectedDate] ?? []
  const selectedDateLabel =
    dates.find((date) => date.value === selectedDate)?.label ?? 'Choose a date'

  useEffect(() => {
    setIsDentistLoading(true)
    setSelectedDentistId(null)
    const timer = window.setTimeout(() => setIsDentistLoading(false), 450)
    return () => window.clearTimeout(timer)
  }, [selectedServiceId])

  useEffect(() => {
    setSelectedTime(null)
    setIsSlotLoading(true)
    const timer = window.setTimeout(() => setIsSlotLoading(false), 450)
    return () => window.clearTimeout(timer)
  }, [selectedDate, selectedDentistId])

  const canVisitStep = (stepId: number) => stepId <= currentStep

  function goToStep(stepId: number) {
    if (!canVisitStep(stepId)) return
    startTransition(() => {
      setCurrentStep(stepId)
      setError('')
    })
  }

  function handleContinue() {
    if (currentStep === 1 && !selectedServiceId) {
      setError('Select a service to keep moving.')
      return
    }

    if (currentStep === 2 && !selectedDentistId) {
      setError('Choose a dentist before continuing.')
      return
    }

    if (currentStep === 3) {
      if (!selectedDate || !dates.find((date) => date.value === selectedDate && date.available)) {
        setError('Pick an available appointment day.')
        return
      }

      const selectedSlot = availableSlots.find((slot) => slot.time === selectedTime)
      if (!selectedSlot || !selectedSlot.available) {
        setError('Choose an available time slot to continue.')
        return
      }
    }

    if (currentStep === 4) {
      setBookingReference(`DM-${Date.now().toString().slice(-6)}`)
      return
    }

    setError('')
    startTransition(() => setCurrentStep((step) => Math.min(step + 1, steps.length)))
  }

  function handleBack() {
    setError('')
    startTransition(() => setCurrentStep((step) => Math.max(step - 1, 1)))
  }

  function handleDateSelect(dateValue: string, isAvailable: boolean) {
    if (!isAvailable) {
      setError('That day is fully booked. Try one of the highlighted open dates.')
      return
    }

    setError('')
    setSelectedDate(dateValue)
  }

  function handleSlotSelect(slot: Slot) {
    if (!slot.available) {
      setError('That time is no longer available. Please choose another slot.')
      return
    }

    setError('')
    setSelectedTime(slot.time)
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#0b2cff_0%,#06187c_28%,#020617_100%)] px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 lg:grid lg:grid-cols-[1.1fr_0.75fr]">
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.28),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(37,99,235,0.34),transparent_30%),linear-gradient(145deg,#020617_0%,#081132_48%,#0b2cff_100%)] shadow-[0_24px_80px_rgba(2,6,23,0.38)] backdrop-blur">
          <div className="border-b border-white/10 px-5 py-6 sm:px-8">
            <div className="flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div className="max-w-xl">
                  <p className="text-sm font-medium uppercase tracking-[0.28em] text-blue-200">
                    Damota Special Dental Clinic
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Book a visit in under 30 seconds
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100/80 sm:text-base">
                    A guided, mobile-first flow with smart recommendations, clear availability,
                    and a confirmation summary before you book.
                  </p>
                </div>
                <a
                  href="/"
                  className="hidden rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 sm:inline-flex"
                >
                  Home
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {steps.map((step) => {
                  const active = step.id === currentStep
                  const complete = step.id < currentStep || bookingReference

                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => goToStep(step.id)}
                      disabled={!canVisitStep(step.id)}
                      className={cn(
                        'rounded-2xl border px-3 py-3 text-left transition',
                        active && 'border-blue-300 bg-white/12 shadow-sm',
                        complete && !active && 'border-blue-400/60 bg-blue-500/20',
                        !active && !complete && 'border-white/10 bg-white/5',
                        !canVisitStep(step.id) && 'cursor-not-allowed opacity-60'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            'flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold',
                            active && 'bg-white text-[#0b2cff]',
                            complete && !active && 'bg-[#0b2cff] text-white',
                            !active && !complete && 'bg-black/30 text-blue-100'
                          )}
                        >
                          {complete ? '✓' : step.id}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{step.name}</p>
                          <p className="text-xs text-blue-100/70">{step.description}</p>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="px-5 py-6 sm:px-8 sm:py-8">
            {currentStep === 1 && (
              <section className="space-y-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-200">
                    Step 1
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">
                    Select your service
                  </h2>
                  <p className="mt-2 text-sm text-blue-100/78">
                    Tap a card to choose one service. Pricing and duration stay visible so there
                    is no guesswork.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {services.map((service) => {
                    const selected = selectedServiceId === service.id
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          setSelectedServiceId(service.id)
                          setError('')
                        }}
                        className={cn(
                          'rounded-[1.6rem] border p-5 text-left transition duration-200 hover:-translate-y-0.5',
                          selected
                            ? 'border-blue-300 bg-white/14 shadow-[0_16px_40px_rgba(37,99,235,0.24)]'
                            : 'border-white/10 bg-black/20 hover:border-blue-300/60'
                        )}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-lg font-semibold text-[#0b2cff]">
                            {iconForService(service.icon)}
                          </div>
                          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
                            {service.duration}
                          </span>
                        </div>
                        <h3 className="mt-5 text-lg font-semibold text-white">{service.name}</h3>
                        <p className="mt-2 text-sm leading-6 text-blue-100/76">{service.blurb}</p>
                        <div className="mt-4 flex items-center justify-between">
                          <p className="text-sm font-semibold text-white">{service.price}</p>
                          <span
                            className={cn(
                              'text-sm font-medium',
                              selected ? 'text-blue-100' : 'text-blue-100/65'
                            )}
                          >
                            {selected ? 'Selected' : 'Tap to choose'}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>
            )}

            {currentStep === 2 && (
              <section className="space-y-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-200">
                      Step 2
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                      Choose your dentist
                    </h2>
                    <p className="mt-2 text-sm text-blue-100/78">
                      Specialists recommended for {selectedService?.name.toLowerCase()} rise to the
                      top. You can still choose anyone.
                    </p>
                  </div>
                  <div className="rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-blue-100">
                    Filter: {selectedService?.name ?? 'Any service'}
                  </div>
                </div>

                {isDentistLoading ? (
                  <div className="grid gap-3">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="h-32 animate-pulse rounded-[1.6rem] border border-white/10 bg-white/10"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-3">
                    {recommendedDentists.map((dentist) => {
                      const selected = selectedDentistId === dentist.id
                      const recommended = !!selectedServiceId &&
                        dentist.recommendedFor.includes(selectedServiceId)
                      return (
                        <button
                          key={dentist.id}
                          type="button"
                          onClick={() => {
                            setSelectedDentistId(dentist.id)
                            setError('')
                          }}
                          className={cn(
                            'rounded-[1.6rem] border p-5 text-left transition duration-200 hover:-translate-y-0.5',
                            selected
                              ? 'border-blue-300 bg-white/14 shadow-[0_16px_40px_rgba(37,99,235,0.24)]'
                              : 'border-white/10 bg-black/20 hover:border-blue-300/60'
                          )}
                        >
                          <div className="flex items-start gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#ffffff,#bfdbfe)] text-lg font-semibold text-[#0b2cff]">
                              {dentist.name
                                .split(' ')
                                .slice(0, 2)
                                .map((part) => part[0])
                                .join('')}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-lg font-semibold text-white">
                                  {dentist.name}
                                </h3>
                                {recommended && (
                                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0b2cff]">
                                    Recommended
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-sm font-medium text-blue-100">
                                {dentist.specialty}
                              </p>
                              <p className="mt-2 text-sm leading-6 text-blue-100/76">
                                {dentist.focus}
                              </p>
                              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-blue-100/82">
                                <span className="rounded-full bg-white/10 px-3 py-1">
                                  Rating {dentist.rating.toFixed(1)}
                                </span>
                                <span className="rounded-full bg-white/10 px-3 py-1">
                                  Next: {dentist.nextAvailable}
                                </span>
                              </div>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </section>
            )}

            {currentStep === 3 && (
              <section className="space-y-5">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-200">
                    Step 3
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">
                    Pick a day and time
                  </h2>
                  <p className="mt-2 text-sm text-blue-100/78">
                    Fully booked dates are disabled. Recommended low-traffic slots are highlighted
                    so scheduling feels easier.
                  </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="rounded-[1.6rem] border border-white/10 bg-black/20 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-100/70">
                        Calendar
                      </h3>
                      <span className="text-sm font-medium text-blue-100">
                        {selectedDateLabel}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                      {dates.map((date) => {
                        const selected = selectedDate === date.value
                        return (
                          <button
                            key={date.value}
                            type="button"
                            onClick={() => handleDateSelect(date.value, date.available)}
                            className={cn(
                              'rounded-2xl border px-3 py-4 text-left transition',
                              selected && date.available && 'border-blue-300 bg-white/14',
                              !selected && date.available && 'border-white/10 bg-white/5 hover:border-blue-300/60',
                              !date.available && 'cursor-not-allowed border-white/10 bg-black/30 text-blue-100/35'
                            )}
                          >
                            <p className="text-sm font-semibold">{date.label}</p>
                            <p className="mt-1 text-xs">
                              {date.available ? 'Open appointments' : 'Fully booked'}
                            </p>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="rounded-[1.6rem] border border-white/10 bg-black/20 p-4">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-100/70">
                          Time Slots
                        </h3>
                        <p className="mt-1 text-sm text-blue-100/78">
                          Live availability for {selectedDentist?.name ?? 'your selected dentist'}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="rounded-full bg-white px-3 py-1 font-medium text-[#0b2cff]">
                          Recommended
                        </span>
                        <span className="rounded-full bg-white/10 px-3 py-1 font-medium text-blue-100">
                          Peak time
                        </span>
                      </div>
                    </div>

                    {isSlotLoading ? (
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                          <div
                            key={item}
                            className="h-24 animate-pulse rounded-2xl border border-white/10 bg-white/10"
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {availableSlots.map((slot) => {
                          const selected = selectedTime === slot.time
                          return (
                            <button
                              key={slot.time}
                              type="button"
                              onClick={() => handleSlotSelect(slot)}
                              className={cn(
                                'rounded-2xl border px-3 py-4 text-left transition',
                                slot.available && 'hover:-translate-y-0.5',
                                selected && 'border-blue-300 bg-white/14',
                                !selected && slot.available && 'border-white/10 bg-white/5',
                                !slot.available && 'cursor-not-allowed border-white/10 bg-black/30 text-blue-100/35'
                              )}
                            >
                              <p className="text-base font-semibold">{slot.time}</p>
                              <p className="mt-1 text-xs">{slot.available ? 'Available' : 'Booked'}</p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {slot.recommended && slot.available && (
                                  <span className="rounded-full bg-white px-2 py-1 text-[11px] font-semibold text-[#0b2cff]">
                                    Best pick
                                  </span>
                                )}
                                <span
                                  className={cn(
                                    'rounded-full px-2 py-1 text-[11px] font-semibold',
                                    slot.traffic === 'Low traffic'
                                      ? 'bg-blue-100 text-[#0b2cff]'
                                      : 'bg-white/10 text-blue-100'
                                  )}
                                >
                                  {slot.traffic}
                                </span>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}

            {currentStep === 4 && (
              <section className="space-y-5">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-200">
                    Step 4
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">
                    Review and confirm
                  </h2>
                  <p className="mt-2 text-sm text-blue-100/78">
                    Double-check the summary, then confirm your appointment. You can still return
                    to earlier steps.
                  </p>
                </div>

                <div
                  className={cn(
                    'rounded-[1.8rem] border p-6 transition-all duration-500',
                    bookingReference
                      ? 'border-blue-300 bg-white/12 shadow-[0_20px_50px_rgba(37,99,235,0.24)]'
                      : 'border-white/10 bg-black/20'
                  )}
                >
                  {bookingReference ? (
                    <div className="space-y-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl text-[#0b2cff] animate-[pulse_1.8s_ease-in-out_2]">
                        ✓
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold text-white">
                          Booking confirmed
                        </h3>
                        <p className="mt-2 text-sm text-blue-100/80">
                          Your appointment has been reserved. Keep this reference handy when you
                          arrive.
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/12 px-4 py-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-100/75">
                          Reference ID
                        </p>
                        <p className="mt-2 text-2xl font-semibold tracking-[0.18em] text-white">
                          {bookingReference}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid gap-3 sm:grid-cols-3">
                        <SummaryCard label="Service" value={selectedService?.name ?? 'Not selected'} />
                        <SummaryCard label="Dentist" value={selectedDentist?.name ?? 'Not selected'} />
                        <SummaryCard
                          label="Date & Time"
                          value={
                            selectedTime ? `${selectedDateLabel}, ${selectedTime}` : 'Not selected'
                          }
                        />
                      </div>
                      <div className="rounded-2xl bg-white/10 p-4 text-sm text-blue-100/78">
                        No payment is required to reserve this appointment. Confirming will create
                        your booking reference instantly.
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {error && (
              <div className="mt-5 rounded-2xl border border-blue-300/40 bg-blue-500/10 px-4 py-3 text-sm text-blue-100">
                {error}
              </div>
            )}
          </div>

          <div className="sticky bottom-0 border-t border-white/10 bg-black/25 px-5 py-4 backdrop-blur sm:px-8">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleBack}
                disabled={currentStep === 1 || !!bookingReference || isPending}
                className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-45"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleContinue}
                disabled={!!bookingReference || isPending}
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0b2cff] transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {bookingReference
                  ? 'Booked'
                  : currentStep === 4
                    ? 'Confirm Booking'
                    : isPending
                      ? 'Moving...'
                      : 'Continue'}
              </button>
            </div>
          </div>
        </section>

        <aside className="lg:sticky lg:top-6 lg:h-fit">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.38),transparent_42%),linear-gradient(160deg,#020617_0%,#081132_52%,#0b2cff_100%)] text-white shadow-[0_24px_60px_rgba(2,6,23,0.35)]">
            <div className="p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-200">
                Live Summary
              </p>
              <h2 className="mt-3 text-2xl font-semibold">Your booking snapshot</h2>
              <p className="mt-2 text-sm leading-6 text-blue-100/78">
                Review your choices at every step and make edits before final confirmation.
              </p>
            </div>

            <div className="space-y-4 p-6">
              <DarkSummary label="Selected service" value={selectedService?.name ?? 'Choose one'} />
              <DarkSummary
                label="Preferred dentist"
                value={selectedDentist?.name ?? 'Choose one'}
              />
              <DarkSummary label="Appointment day" value={selectedDateLabel} />
              <DarkSummary label="Time slot" value={selectedTime ?? 'Choose one'} />

              <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-100/70">
                  Smart Tips
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-blue-100/78">
                  <li>Low-traffic slots usually reduce waiting time at the clinic.</li>
                  <li>Recommended dentists are matched to the service you selected.</li>
                  <li>Unavailable days and times stay disabled to prevent booking errors.</li>
                </ul>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100/70">{label}</p>
      <p className="mt-3 text-base font-semibold text-white">{value}</p>
    </div>
  )
}

function DarkSummary({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.4rem] border border-white/10 bg-black/20 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100/70">{label}</p>
      <p className="mt-3 text-base font-semibold text-white">{value}</p>
    </div>
  )
}

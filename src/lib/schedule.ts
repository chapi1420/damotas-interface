import { hours } from './clinic'

const TZ = 'Africa/Addis_Ababa'

/** Current wall-clock time in Addis Ababa. */
export function addisNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const date = `${get('year')}-${get('month')}-${get('day')}`
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { date, weekday, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export const fmtTime = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

/** "Open now · closes 17:30" style status. */
export function openStatus(now = new Date()) {
  const { weekday, minutes } = addisNow(now)
  const today = hours[weekday]
  if (today && minutes >= today.open && minutes < today.close) {
    return { open: true, text: `Open now · closes ${fmtTime(today.close)}` }
  }
  for (let i = 0; i < 8; i++) {
    const wd = (weekday + i) % 7
    const h = hours[wd]
    if (!h || (i === 0 && minutes >= h.open)) continue
    const day = i === 0 ? 'today' : i === 1 ? 'tomorrow' : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][wd]
    return { open: false, text: `Closed · opens ${day} ${fmtTime(h.open)}` }
  }
  return { open: false, text: 'Closed' }
}

export type Day = { iso: string; weekday: number; dow: string; day: number; month: string; open: boolean }

/** The next `count` calendar days starting today (Addis time). */
export function upcomingDays(count: number, now = new Date()): Day[] {
  const { date } = addisNow(now)
  const [y, m, d] = date.split('-').map(Number)
  return Array.from({ length: count }, (_, i) => {
    const dt = new Date(Date.UTC(y, m - 1, d + i))
    const weekday = dt.getUTCDay()
    return {
      iso: dt.toISOString().slice(0, 10),
      weekday,
      dow: dt.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }),
      day: dt.getUTCDate(),
      month: dt.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }),
      open: hours[weekday] !== null,
    }
  })
}

export function longDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) / 4294967295
}

export type Slot = { start: number; free: boolean }

/**
 * Bookable start times for a day, in 30-minute steps, ending before closing.
 * Without a backend, occupancy is simulated deterministically so the grid is stable between visits.
 */
export function slotsFor(day: Day, dentistId: string, minutes: number, now = new Date()): Slot[] {
  const h = hours[day.weekday]
  if (!h) return []
  const current = addisNow(now)
  const slots: Slot[] = []
  for (let t = h.open; t + minutes <= h.close; t += 30) {
    const past = day.iso === current.date && t <= current.minutes + 30
    const taken = hash(`${day.iso}|${dentistId}|${t}`) < 0.38
    slots.push({ start: t, free: !past && !taken })
  }
  return slots
}

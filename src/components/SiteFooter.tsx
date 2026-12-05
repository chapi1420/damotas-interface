import Link from 'next/link'
import { clinic, hoursRows, mapsUrl } from '@/lib/clinic'
import Wordmark from './Wordmark'

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-sm text-white/70">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Wordmark light />
          <p className="mt-5 max-w-xs leading-6">
            Private specialist dental clinic in Addis Ababa, caring for families and corporate
            patients since {clinic.founded}.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white">Visit</h3>
          <address className="mt-3 not-italic leading-6">
            {clinic.address.line1}
            <br />
            {clinic.address.line2}
            <br />
            {clinic.address.city}
          </address>
          <a href={mapsUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-white hover:underline">
            Open in Maps
          </a>
        </div>

        <div>
          <h3 className="font-semibold text-white">Hours</h3>
          <dl className="mt-3 space-y-1.5">
            {hoursRows.map((r) => (
              <div key={r.days} className="flex justify-between gap-4">
                <dt>{r.days}</dt>
                <dd className="num text-white">{r.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="font-semibold text-white">Contact</h3>
          <ul className="mt-3 space-y-1.5">
            {clinic.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="num hover:text-white">
                  {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${clinic.email}`} className="hover:text-white">
                {clinic.email}
              </a>
            </li>
            <li className="flex gap-4 pt-1">
              <a href={clinic.telegram} target="_blank" rel="noreferrer" className="text-white hover:underline">
                Telegram
              </a>
              <a href={clinic.facebook} target="_blank" rel="noreferrer" className="text-white hover:underline">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 text-xs sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {clinic.name}</span>
          <span className="flex gap-5">
            <Link href="/prices/" className="hover:text-white">Price list</Link>
            <Link href="/booking/" className="hover:text-white">Book online</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}

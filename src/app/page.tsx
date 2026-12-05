import Link from 'next/link'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import {
  asset,
  clinic,
  dentists,
  etb,
  hoursRows,
  mapsUrl,
  partners,
  priceList,
  teamCounts,
  visits,
} from '@/lib/clinic'

const facts = [
  { value: String(clinic.founded), label: 'Caring for Addis since' },
  { value: `${clinic.rating}`, label: `Google rating · ${clinic.reviews} reviews` },
  { value: String(clinic.units), label: 'Fully equipped dental units' },
  { value: '10+', label: 'Corporate partner organizations' },
]

const facility = [
  { src: '/images/treatment-room.jpg', title: 'Treatment rooms', text: 'Six modern dental units' },
  { src: '/images/panoramic-xray.jpg', title: 'Imaging on site', text: 'Periapical, panoramic and CBCT' },
  { src: '/images/sterilization.jpg', title: 'Sterilization', text: 'Autoclave-processed instruments' },
  { src: '/images/kids-corner.jpg', title: 'Kids’ corner', text: 'A play area for young patients' },
]

const commonFees = [
  ['Dental consultation', 600],
  ['Panoramic X-ray (OPG)', 2000],
  ['Scaling', 4000],
  ['Composite filling', 5000],
  ['Root canal treatment', 12000],
  ['Wisdom tooth extraction', 3500],
  ['Zirconia crown', 20000],
  ['Implant', 102000],
] as const

const priceCount = priceList.reduce((n, g) => n + g.items.length, 0)

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="border-b border-line">
          <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.15fr] lg:py-16">
            <div>
              <p className="eyebrow">Sengatera, Addis Ababa · Since {clinic.founded}</p>
              <h1 className="mt-4 max-w-xl font-serif text-[2.6rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl">
                {clinic.tagline}.
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-8 text-ink-soft">
                Implants, oral and maxillofacial surgery, orthodontics and everyday dental care,
                under one roof, from a team led by specialists.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/booking/" className="btn-primary px-6">
                  Book an appointment
                </Link>
                <a href={`tel:${clinic.phones[0].tel}`} className="btn-ghost px-6">
                  <span>Call</span>
                  <span className="num">{clinic.phones[0].display}</span>
                </a>
              </div>
              <p className="mt-5 text-sm text-ink-mute">
                Consultation <span className="num font-semibold text-ink">ETB 600</span> · Emergency
                visits <span className="num font-semibold text-ink">ETB 800</span>
              </p>
            </div>

            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset('/images/reception.jpg')}
                alt="Damotas reception desk with the clinic logo on a marble wall"
                className="aspect-[4/3] w-full rounded-md object-cover"
                fetchPriority="high"
              />
            </div>
          </div>

          <div className="border-t border-line">
            <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
              {facts.map((f, i) => (
                <div
                  key={f.label}
                  className={`py-6 ${i % 2 ? 'pl-5 sm:pl-8' : ''} ${i > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''} ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''}`}
                >
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="num font-serif text-3xl font-semibold text-ink">{f.value}</span>
                    <span className="mt-1 block text-sm text-ink-mute">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Treatments */}
        <section id="treatments" className="scroll-mt-28 py-16 lg:py-20">
          <div className="wrap">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Treatments</p>
                <h2 className="h2 mt-3">What we treat</h2>
              </div>
              <Link href="/prices/" className="text-sm font-semibold text-brand-dark hover:underline">
                Full price list ({priceCount} items) →
              </Link>
            </div>

            <ul className="mt-10 grid border-t border-line md:grid-cols-2 md:gap-x-12">
              {visits.map((v) => (
                <li key={v.id} className="border-b border-line">
                  <Link
                    href={`/booking/?service=${v.id}`}
                    className="group flex items-baseline justify-between gap-6 py-5"
                  >
                    <span>
                      <span className="block text-lg font-semibold text-ink group-hover:text-brand-dark">
                        {v.name}
                      </span>
                      <span className="mt-1 block text-sm text-ink-mute">{v.detail}</span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-xs text-ink-mute">from</span>
                      <span className="num block font-semibold text-ink">ETB {etb(v.from)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Facility */}
        <section className="bg-brand-tint py-16 lg:py-20">
          <div className="wrap">
            <p className="eyebrow">The clinic</p>
            <h2 className="h2 mt-3 max-w-2xl">Built for specialist care</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {facility.map((f) => (
                <figure key={f.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(f.src)}
                    alt={f.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-md object-cover"
                  />
                  <figcaption className="mt-3">
                    <span className="block font-semibold">{f.title}</span>
                    <span className="block text-sm text-ink-soft">{f.text}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="scroll-mt-28 py-16 lg:py-20">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="eyebrow">Dentists</p>
              <h2 className="h2 mt-3">A team of specialists</h2>
              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line">
                {teamCounts.map((t) => (
                  <div key={t.label} className="bg-white p-4">
                    <dt className="text-sm text-ink-mute">{t.label}</dt>
                    <dd className="num mt-1 font-serif text-2xl font-semibold">{t.n}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <ul className="border-t border-line">
              {dentists.map((d) => (
                <li key={d.id} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8">
                  <div>
                    <h3 className="font-serif text-xl font-semibold">{d.name}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{d.title}</p>
                    <p className="mt-2 text-sm text-ink-mute">{d.areas.join(' · ')}</p>
                  </div>
                  <Link
                    href={`/booking/?dentist=${d.id}`}
                    className="text-sm font-semibold text-brand-dark hover:underline sm:pt-1"
                  >
                    Book with {d.name.split(' ')[1]} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Prices */}
        <section className="border-y border-line bg-[#f7f9fb] py-16 lg:py-20">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow">Prices</p>
              <h2 className="h2 mt-3">Clear fees, before you sit in the chair</h2>
              <p className="mt-4 max-w-md leading-7 text-ink-soft">
                Sterilization and consumables are included. Your dentist confirms the final cost
                after the exam.
              </p>
              <Link href="/prices/" className="btn-ghost mt-8">
                See all {priceCount} prices
              </Link>
            </div>
            <table className="w-full text-left">
              <caption className="sr-only">Common fees in Ethiopian birr</caption>
              <thead>
                <tr className="border-b border-ink text-xs uppercase tracking-wider text-ink-mute">
                  <th className="py-3 font-semibold">Service</th>
                  <th className="py-3 text-right font-semibold">ETB</th>
                </tr>
              </thead>
              <tbody>
                {commonFees.map(([name, fee]) => (
                  <tr key={name} className="border-b border-line">
                    <td className="py-3.5">{name}</td>
                    <td className="num py-3.5 text-right font-semibold">{etb(fee)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Corporate */}
        <section id="corporate" className="scroll-mt-28 py-16 lg:py-20">
          <div className="wrap grid gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Corporate dental care</p>
              <h2 className="h2 mt-3">Dental plans for your staff</h2>
              <ul className="mt-8 space-y-4">
                {[
                  ['Annual screening', 'On-site or in-clinic check-ups for every employee'],
                  ['Priority access', 'Dedicated scheduling and shorter waiting times'],
                  ['Discounted treatment', 'Agreed rates across all specialties'],
                  ['Oral health education', 'Awareness sessions and prevention campaigns'],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-4">
                    <span aria-hidden className="mt-2.5 h-px w-5 shrink-0 bg-brand" />
                    <span>
                      <span className="font-semibold">{t}</span>
                      <span className="block text-sm text-ink-soft">{d}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${clinic.email}?subject=${encodeURIComponent('Corporate dental plan enquiry')}`}
                className="btn-primary mt-8"
              >
                Talk to us about a plan
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-ink-mute">Trusted by teams at</h3>
              <ul className="mt-4 grid grid-cols-1 border-t border-line sm:grid-cols-2 sm:gap-x-8">
                {partners.map((p) => (
                  <li key={p} className="border-b border-line py-3.5 font-medium">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Visit */}
        <section id="visit" className="scroll-mt-28 bg-brand-tint py-16 lg:py-20">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.25fr]">
            <div>
              <p className="eyebrow">Visit</p>
              <h2 className="h2 mt-3">Find us in Sengatera</h2>
              <address className="mt-6 not-italic leading-7">
                <span className="font-semibold">{clinic.address.line1}</span>
                <br />
                {clinic.address.line2}, {clinic.address.city}
              </address>

              <table className="mt-6 w-full max-w-sm text-left text-sm">
                <caption className="sr-only">Opening hours</caption>
                <tbody>
                  {hoursRows.map((r) => (
                    <tr key={r.days} className="border-b border-ink/10">
                      <th scope="row" className="py-2.5 font-medium">{r.days}</th>
                      <td className="num py-2.5 text-right">{r.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={mapsUrl} target="_blank" rel="noreferrer" className="btn-primary">
                  Get directions
                </a>
                <a href={clinic.telegram} target="_blank" rel="noreferrer" className="btn-ghost">
                  Message on Telegram
                </a>
              </div>
              <ul className="mt-6 space-y-1 text-sm">
                {clinic.phones.map((p) => (
                  <li key={p.tel}>
                    <span className="inline-block w-14 text-ink-mute">{p.label}</span>
                    <a href={`tel:${p.tel}`} className="num font-semibold hover:underline">
                      {p.display}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-[0.8fr_1fr]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset('/images/building.jpg')}
                alt="Sengatera Traders Union building with the Damotas Dental Clinic sign on the roof"
                loading="lazy"
                className="h-full min-h-[18rem] w-full rounded-md object-cover"
              />
              <iframe
                title="Map showing the clinic location"
                className="h-full min-h-[18rem] w-full rounded-md border border-line bg-white"
                loading="lazy"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${clinic.geo.lng - 0.006}%2C${clinic.geo.lat - 0.004}%2C${clinic.geo.lng + 0.006}%2C${clinic.geo.lat + 0.004}&layer=mapnik&marker=${clinic.geo.lat}%2C${clinic.geo.lng}`}
              />
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-16">
          <div className="wrap flex flex-col items-start justify-between gap-6 border-t border-line pt-12 sm:flex-row sm:items-center">
            <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
              Book your visit in under a minute.
            </h2>
            <Link href="/booking/" className="btn-primary px-6">
              Book an appointment
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}

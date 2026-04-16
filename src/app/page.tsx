const services = [
  {
    name: 'Implants',
    description: 'Permanent replacements designed for comfort, function, and confidence.',
  },
  {
    name: 'Braces',
    description: 'Clear treatment planning for alignment, bite correction, and follow-up care.',
  },
  {
    name: 'Whitening',
    description: 'Smile-brightening sessions with sensitivity-aware clinical care.',
  },
  {
    name: 'Checkups',
    description: 'Fast preventive visits with practical guidance and early issue detection.',
  },
]

const stats = [
  { value: '99%', label: 'Patient satisfaction' },
  { value: '4.9', label: 'Average clinic rating' },
  { value: '1000+', label: 'Smiles restored' },
]

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[linear-gradient(180deg,#0b2cff_0%,#071a8e_34%,#020617_100%)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between rounded-full border border-white/15 bg-white/10 px-4 py-3 backdrop-blur md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg font-semibold">
              D
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.24em] text-blue-100">DAMOTA</p>
              <p className="text-xs text-white/65">Special Dental Clinic</p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex">
            <a href="#services" className="transition hover:text-white">
              Services
            </a>
            <a href="#why-damota" className="transition hover:text-white">
              Why Damota
            </a>
            <a href="/booking" className="transition hover:text-white">
              Booking
            </a>
          </nav>

          <a
            href="/booking"
            className="rounded-full border border-white/20 bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-100"
          >
            Book Appointment
          </a>
        </header>

        <section className="relative mt-6 overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(circle_at_15%_30%,rgba(37,99,235,0.34),transparent_25%),radial-gradient(circle_at_70%_52%,rgba(59,130,246,0.45),transparent_24%),linear-gradient(135deg,#020617_0%,#020b2d_55%,#0b2cff_100%)] px-6 py-8 shadow-[0_36px_120px_rgba(2,6,23,0.45)] sm:px-8 lg:px-10 lg:py-10">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute left-[18%] top-[22%] h-56 w-56 rounded-full bg-blue-500 blur-[110px]" />
            <div className="absolute bottom-[12%] right-[8%] h-64 w-64 rounded-full bg-blue-300 blur-[130px]" />
          </div>

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.1fr_0.55fr]">
            <div className="max-w-md">
              <p className="font-serif text-4xl italic leading-tight text-white sm:text-5xl">
                Smile Brighter With
              </p>
              <h1 className="mt-4 text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl">
                Expert
                <br />
                Dental Care
              </h1>
              <p className="mt-5 max-w-md text-sm leading-7 text-blue-100/85 sm:text-base">
                A cleaner, faster appointment experience for Damota patients with guided booking,
                modern treatment discovery, and a confident blue-white-black brand system.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/booking"
                  className="rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-blue-100"
                >
                  Make An Appointment
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Explore Services
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 text-xs text-blue-50/90">
                {['Oral Surgery', 'Orthodontics', 'Restorative', 'Whitening', 'Pediatric Care'].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 backdrop-blur"
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="relative mx-auto flex min-h-[420px] w-full max-w-[540px] items-center justify-center">
              <div className="absolute h-[340px] w-[340px] rounded-full border border-white/20 bg-[radial-gradient(circle,#ffffff_0%,#dbeafe_26%,rgba(191,219,254,0.18)_42%,rgba(255,255,255,0.04)_68%,transparent_74%)] shadow-[0_0_120px_rgba(59,130,246,0.65)]" />
              <div className="absolute h-[380px] w-[260px] rounded-[48%] border border-white/20 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.9),rgba(255,255,255,0.08)_58%,transparent_66%)] opacity-85" />
              <div className="absolute left-1/2 top-1/2 h-[300px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-[46%_46%_38%_38%/48%_48%_42%_42%] bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_38%,#dbeafe_68%,#eff6ff_100%)] shadow-[inset_0_-18px_40px_rgba(148,163,184,0.45),0_18px_60px_rgba(255,255,255,0.35)]">
                <div className="absolute bottom-[-28px] left-[28px] h-32 w-14 rounded-b-[60px] rounded-t-[36px] border border-white/55 bg-[linear-gradient(180deg,#ffffff,#dbeafe)] rotate-[6deg]" />
                <div className="absolute bottom-[-28px] right-[28px] h-32 w-14 rounded-b-[60px] rounded-t-[36px] border border-white/55 bg-[linear-gradient(180deg,#ffffff,#dbeafe)] -rotate-[6deg]" />
                <div className="absolute bottom-[18px] left-1/2 h-20 w-10 -translate-x-1/2 rounded-b-[24px] rounded-t-[16px] border border-white/45 bg-[linear-gradient(180deg,#ffffff,#e0f2fe)]" />
              </div>
              <div className="absolute h-[430px] w-[430px] rounded-full border border-dashed border-white/25" />
              <div className="absolute left-[14%] top-[46%] h-3 w-3 rounded-full bg-white shadow-[0_0_24px_10px_rgba(255,255,255,0.55)]" />
              <div className="absolute right-[14%] top-[28%] h-4 w-4 rounded-full bg-white shadow-[0_0_30px_12px_rgba(255,255,255,0.45)]" />
              <div className="absolute right-[24%] bottom-[22%] h-3 w-3 rounded-full bg-white shadow-[0_0_24px_10px_rgba(255,255,255,0.4)]" />
            </div>

            <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-black/20 p-5 backdrop-blur md:max-w-sm lg:ml-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="border-b border-white/10 pb-5 last:border-b-0 last:pb-0">
                  <p className="text-3xl font-semibold tracking-tight text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-blue-100/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="services"
          className="relative mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="rounded-[2.25rem] bg-white px-6 py-8 text-slate-950 shadow-[0_28px_80px_rgba(2,6,23,0.16)] sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">
              Treatments
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              What we can do for your teeth
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
              The site now has a cleaner brand direction built around blue, white, and black,
              while keeping the information easy to scan on mobile and desktop.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {services.map((service, index) => (
                <article
                  key={service.name}
                  className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-blue-500"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0b2cff,#020617)] text-lg font-semibold text-white">
                    {index + 1}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{service.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
                  <a
                    href="/booking"
                    className="mt-4 inline-flex text-sm font-semibold text-blue-700 transition hover:text-black"
                  >
                    Book this service
                  </a>
                </article>
              ))}
            </div>
          </div>

          <div
            id="why-damota"
            className="overflow-hidden rounded-[2.25rem] border border-white/10 bg-[linear-gradient(145deg,#dbeafe_0%,#eff6ff_26%,#ffffff_100%)] text-slate-950 shadow-[0_28px_80px_rgba(2,6,23,0.18)]"
          >
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">
                  Damota Experience
                </p>
                <h2 className="mt-3 text-4xl font-semibold tracking-tight leading-tight">
                  We care about your smile with a clearer digital journey
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600">
                  The homepage now mirrors the modern references you shared, and the booking flow
                  uses the same visual language so the product feels cohesive from first click to
                  confirmation.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="/booking"
                    className="rounded-full bg-[#0b2cff] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-black"
                  >
                    Book an appointment
                  </a>
                  <a
                    href="#services"
                    className="rounded-full border border-slate-300 px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:border-[#0b2cff] hover:text-[#0b2cff]"
                  >
                    Meet our services
                  </a>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3 text-sm">
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-2xl font-semibold text-[#0b2cff]">500+</p>
                    <p className="mt-1 text-slate-600">Happy patients</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-2xl font-semibold text-[#0b2cff]">20+</p>
                    <p className="mt-1 text-slate-600">Years combined care</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-2xl font-semibold text-[#0b2cff]">24/7</p>
                    <p className="mt-1 text-slate-600">Online booking</p>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,#bfdbfe_0%,#ffffff_100%)]">
                <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 text-xs font-semibold text-slate-700">
                  <span className="rounded-full bg-white px-3 py-1 shadow-sm">DentLab</span>
                  <span className="rounded-full bg-[#0b2cff] px-3 py-1 text-white">Request a call</span>
                </div>
                <div className="absolute bottom-0 right-0 h-[88%] w-[68%] rounded-tl-[140px] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.85),rgba(191,219,254,0.55)_45%,transparent_70%)]" />
                <div className="absolute bottom-0 right-2 h-[78%] w-[54%] rounded-tl-[110px] bg-[linear-gradient(180deg,#93c5fd_0%,#dbeafe_100%)] opacity-70" />
                <div className="absolute bottom-0 right-10 h-[74%] w-[42%] rounded-t-[120px] rounded-b-none bg-[linear-gradient(180deg,#ffffff_0%,#dbeafe_100%)] shadow-[0_-8px_30px_rgba(148,163,184,0.28)]" />
                <div className="absolute bottom-[18%] right-[22%] h-14 w-14 rounded-full bg-white shadow-[0_0_0_10px_rgba(255,255,255,0.38)]" />
                <div className="absolute left-6 top-20 max-w-[250px]">
                  <h3 className="text-4xl font-semibold leading-tight text-slate-900">
                    We care about your smile
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    High-trust visuals, fast calls to action, and a cleaner path into the booking
                    flow.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

import Link from 'next/link'

export default function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex flex-col leading-none" aria-label="Damotas Speciality Dental Clinic, home">
      <span className={`text-[1.35rem] font-extrabold tracking-[0.08em] ${light ? 'text-white' : 'text-brand'}`}>
        DAMOTAS
      </span>
      <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em] ${light ? 'text-white/70' : 'text-ink-soft'}`}>
        Speciality Dental Clinic
      </span>
    </Link>
  )
}

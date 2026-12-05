'use client'

import Link from 'next/link'
import { useState } from 'react'
import { clinic } from '@/lib/clinic'
import OpenStatus from './OpenStatus'
import Wordmark from './Wordmark'

const nav = [
  { href: '/#treatments', label: 'Treatments' },
  { href: '/prices/', label: 'Prices' },
  { href: '/#team', label: 'Dentists' },
  { href: '/#corporate', label: 'Corporate' },
  { href: '/#visit', label: 'Visit' },
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const phone = clinic.phones[0]

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="bg-ink text-[0.8rem] text-white/80">
        <div className="wrap flex h-9 items-center justify-between gap-4">
          <OpenStatus />
          <div className="hidden items-center gap-5 sm:flex">
            <span className="num">{clinic.address.line1}</span>
            <a href={`tel:${phone.tel}`} className="num font-semibold text-white hover:underline">
              {phone.display}
            </a>
          </div>
        </div>
      </div>

      <div className="wrap flex h-[4.25rem] items-center justify-between gap-6">
        <Wordmark />

        <nav className="hidden items-center gap-7 text-sm font-medium text-ink-soft md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/booking/" className="btn-primary hidden py-2.5 sm:inline-flex">
            Book appointment
          </Link>
          <button
            type="button"
            className="btn-ghost px-3 py-2.5 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-line md:hidden">
          <div className="wrap flex flex-col py-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 text-base font-medium last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/booking/" className="btn-primary my-3" onClick={() => setOpen(false)}>
              Book appointment
            </Link>
            <a href={`tel:${phone.tel}`} className="btn-ghost mb-3">
              Call {phone.display}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

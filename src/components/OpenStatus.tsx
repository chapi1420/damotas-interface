'use client'

import { useEffect, useState } from 'react'
import { openStatus } from '@/lib/schedule'

export default function OpenStatus({ className = '' }: { className?: string }) {
  const [status, setStatus] = useState<{ open: boolean; text: string } | null>(null)

  useEffect(() => {
    const tick = () => setStatus(openStatus())
    tick()
    const id = window.setInterval(tick, 60_000)
    return () => window.clearInterval(id)
  }, [])

  if (!status) return <span className={className}>Mon–Fri 08:00–17:30 · Sat 08:00–14:30</span>

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full ${status.open ? 'bg-emerald-400' : 'bg-slate-400'}`}
      />
      {status.text}
    </span>
  )
}

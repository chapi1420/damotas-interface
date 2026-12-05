'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { etb, priceList, priceNotes } from '@/lib/clinic'

export default function PriceTable() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('all')

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return priceList
      .filter((g) => group === 'all' || g.id === group)
      .map((g) => ({ ...g, items: q ? g.items.filter(([name]) => name.toLowerCase().includes(q)) : g.items }))
      .filter((g) => g.items.length > 0)
  }, [query, group])

  const shown = groups.reduce((n, g) => n + g.items.length, 0)

  return (
    <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[14rem_1fr]">
      <aside className="min-w-0 lg:sticky lg:top-36 lg:self-start">
        <label htmlFor="price-search" className="text-sm font-semibold">
          Search
        </label>
        <input
          id="price-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. root canal"
          className="mt-2 w-full rounded-md border border-line px-3 py-2.5 text-sm outline-none placeholder:text-ink-mute focus:border-brand"
        />

        <div className="mt-6 text-sm font-semibold">Category</div>
        <div className="mt-2 flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {[{ id: 'all', name: 'All' }, ...priceList].map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroup(g.id)}
              aria-pressed={group === g.id}
              className={`shrink-0 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                group === g.id ? 'bg-ink text-white' : 'text-ink-soft hover:bg-brand-tint'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>
      </aside>

      <div>
        <p className="text-sm text-ink-mute" aria-live="polite">
          {shown} {shown === 1 ? 'item' : 'items'} · prices in Ethiopian birr (ETB)
        </p>

        {groups.length === 0 && (
          <p className="mt-10 text-ink-soft">
            Nothing matches “{query}”. Call the clinic and we’ll quote it for you.
          </p>
        )}

        {groups.map((g) => (
          <table key={g.id} className="mt-8 w-full text-left">
            <caption className="border-b border-ink pb-3 text-left font-serif text-xl font-semibold">
              {g.name}
            </caption>
            <tbody>
              {g.items.map(([name, fee]) => (
                <tr key={name} className="border-b border-line">
                  <td className="py-3 pr-4">{name}</td>
                  <td className="num w-28 py-3 text-right font-semibold">{etb(fee)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}

        <ul className="mt-10 space-y-1 text-sm text-ink-mute">
          {priceNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/booking/" className="btn-primary">
            Book a consultation
          </Link>
        </div>
      </div>
    </div>
  )
}

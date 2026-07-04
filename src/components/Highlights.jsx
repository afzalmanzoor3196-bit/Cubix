import { useState } from 'react'

const TABS = ['Recommendations', 'Meet Up', 'Life at Cubix']

export default function Highlights() {
  const [tab, setTab] = useState('Recommendations')

  return (
    <section className="bg-ink py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="font-display mb-14 text-4xl font-extrabold text-white sm:text-5xl">
          Our <span className="text-brand">highlights</span>
        </h2>

        <div className="grid gap-10 lg:grid-cols-[220px_1fr_1fr]">
          <ul className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-2 lg:overflow-visible">
            {TABS.map((t) => (
              <li key={t}>
                <button
                  onClick={() => setTab(t)}
                  className={`w-full whitespace-nowrap rounded-full px-5 py-3 text-left text-sm font-semibold transition-colors ${
                    tab === t ? 'bg-brand/15 text-brand' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {t}
                </button>
              </li>
            ))}
          </ul>

          <div className="animate-pulse">
            <div className="aspect-[4/3] w-full rounded-3xl bg-white/10" />
            <div className="mt-4 h-5 w-3/4 rounded bg-white/10" />
            <div className="mt-2 h-5 w-1/2 rounded bg-white/10" />
          </div>

          <div className="grid gap-6">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex flex-col animate-pulse">
                <div className="aspect-video w-full rounded-2xl bg-white/10" />
                <div className="mt-3 h-4 w-3/4 rounded bg-white/10" />
                <div className="mt-2 h-4 w-1/2 rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

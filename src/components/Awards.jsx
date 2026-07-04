import { Star } from 'lucide-react'

export default function Awards() {
  return (
    <section className="bg-ink py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
          Our awards and <span className="text-brand">recognitions</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg text-white/60">
          Recognized globally for our industry-leading development expertise and innovative
          solutions. Creating innovative, user-friendly, and life-changing products is what we do!
        </p>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="rounded-2xl bg-panel p-6 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="h-5 w-24 rounded bg-white/10" />
                <div className="h-5 w-10 rounded bg-white/10" />
              </div>
              <div className="mt-6 h-3 w-full rounded bg-white/10" />
              <div className="mt-2 h-3 w-5/6 rounded bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

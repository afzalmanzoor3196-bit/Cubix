import { Star } from 'lucide-react'

export default function Testimonials() {
  return (
    <section className="bg-ink py-24">
      <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
        <h2 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
          Our clients simply love <span className="text-brand">what we do</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">
          Proud to serve as the innovation partner for industry leaders who have experienced our
          expertise and excellence firsthand.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-8 animate-pulse">
          <div className="flex items-center gap-2 text-white/40">
            <Star size={18} fill="currentColor" strokeWidth={0} />
            <Star size={18} fill="currentColor" strokeWidth={0} />
            <Star size={18} fill="currentColor" strokeWidth={0} />
            <Star size={18} fill="currentColor" strokeWidth={0} />
            <Star size={18} fill="currentColor" strokeWidth={0} />
            <span className="ml-2 text-sm font-semibold h-4 w-16 bg-white/10 rounded" />
          </div>
          <div className="flex items-center gap-2 text-white/40">
            <Star size={18} fill="currentColor" strokeWidth={0} />
            <Star size={18} fill="currentColor" strokeWidth={0} />
            <Star size={18} fill="currentColor" strokeWidth={0} />
            <Star size={18} fill="currentColor" strokeWidth={0} />
            <Star size={18} fill="currentColor" strokeWidth={0} />
            <span className="ml-2 text-sm font-semibold h-4 w-16 bg-white/10 rounded" />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl gap-6 px-6 lg:px-10">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-3xl border border-white/10 bg-panel p-8 sm:p-10 animate-pulse"
          >
            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-white/10" />
              <div className="h-4 w-5/6 rounded bg-white/10" />
              <div className="h-4 w-2/3 rounded bg-white/10" />
            </div>
            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-white/10" />
                <div className="space-y-2">
                  <div className="h-4 w-24 rounded bg-white/10" />
                  <div className="h-3 w-16 rounded bg-white/10" />
                </div>
              </div>
              <div className="h-4 w-16 rounded bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

import { ArrowUpRight } from 'lucide-react'

export default function Blogs() {
  return (
    <section id="company" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-extrabold text-ink sm:text-5xl">Our blogs</h2>
          <a href="#company" className="flex items-center gap-2 text-base font-semibold text-ink hover:text-brand-dark">
            View All <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[4/3] w-full rounded-2xl bg-neutral-200" />
              <div className="mt-5 h-4 w-1/4 rounded bg-neutral-200" />
              <div className="mt-3 h-6 w-3/4 rounded bg-neutral-200" />
              <div className="mt-2 h-6 w-1/2 rounded bg-neutral-200" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

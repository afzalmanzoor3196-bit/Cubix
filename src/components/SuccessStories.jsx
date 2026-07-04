import { ArrowUpRight } from 'lucide-react'

export default function SuccessStories() {
  return (
    <section id="work" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
            Our success stories
          </h2>
          <a
            href="#work"
            className="flex items-center gap-2 text-base font-semibold text-ink hover:text-brand-dark"
          >
            More case studies <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[4/3] w-full rounded-3xl bg-neutral-200" />
              <div className="mt-6 h-4 w-1/4 rounded bg-neutral-200" />
              <div className="mt-3 h-6 w-3/4 rounded bg-neutral-200" />
              <div className="mt-2 h-4 w-5/6 rounded bg-neutral-200" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

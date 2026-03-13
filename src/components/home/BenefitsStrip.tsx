import { Award, MapPinned, Truck } from 'lucide-react'

import { brandHighlights, quickStats } from '../../data/brand'

const icons = [Award, Truck, MapPinned]

export const BenefitsStrip = () => (
  <section className="px-4 pb-10 sm:px-6 lg:px-8">
    <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="grid gap-4 rounded-[2rem] border border-brand-red/10 bg-white p-5 shadow-soft sm:grid-cols-3">
        {brandHighlights.map((item, index) => {
          const Icon = icons[index]

          return (
            <article key={item} className="rounded-[1.5rem] bg-brand-cream p-5">
              <Icon className="text-brand-red" size={28} />
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-brand-black">
                {item}
              </p>
            </article>
          )
        })}
      </div>

      <div className="rounded-[2rem] border border-brand-red/10 bg-brand-black p-5 text-white shadow-soft">
        <p className="text-sm uppercase tracking-[0.28em] text-brand-gold">Lectura rápida</p>
        <div className="mt-4 space-y-4">
          {quickStats.map((stat) => (
            <div key={stat.label} className="border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
              <p className="text-xs uppercase tracking-[0.24em] text-stone-400">{stat.label}</p>
              <p className="mt-2 font-display text-2xl uppercase tracking-[0.08em] text-white">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

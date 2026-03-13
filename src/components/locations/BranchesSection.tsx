import { Clock3, MapPinHouse, Truck } from 'lucide-react'

import { branches } from '../../data/branches'
import { SectionHeading } from '../ui/SectionHeading'

export const BranchesSection = () => (
  <section id="sucursales" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Sucursales y cobertura"
        title="Puntos de venta listos para comunicar expansión"
        description="La sección deja claro dónde opera hoy la marca y cómo puede crecer a nuevas zonas sin cambiar el diseño general del sitio."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {branches.map((branch) => (
          <article
            key={branch.id}
            className="flex h-full flex-col rounded-[2rem] border border-brand-red/10 bg-white p-6 shadow-soft"
          >
            <span className="inline-flex rounded-full bg-brand-cream px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-brand-red">
              {branch.zone}
            </span>
            <div className="mt-6 min-h-[144px] space-y-4">
              <div className="flex items-start gap-3">
                <MapPinHouse className="mt-0.5 text-brand-red" size={18} />
                <p className="text-sm leading-6 text-stone-600">{branch.address}</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 text-brand-red" size={18} />
                <p className="text-sm leading-6 text-stone-600">{branch.hours}</p>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 text-brand-red" size={18} />
                <p className="text-sm leading-6 text-stone-600">{branch.coverage}</p>
              </div>
            </div>
            <div className="mt-auto pt-6">
              <div className="rounded-[1.5rem] bg-brand-black p-4 text-sm leading-6 text-stone-200">
              {branch.note}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

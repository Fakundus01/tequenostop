import { ArrowRight, ChevronLeft, ChevronRight, MapPin, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

import { heroSlides } from '../../data/heroSlides'

const actions = [
  { label: 'Ver catálogo', href: '#catalogo', variant: 'primary' as const, icon: ArrowRight },
  {
    label: 'Pedir por WhatsApp',
    href: 'https://wa.me/5491123292154',
    variant: 'secondary' as const,
    icon: MessageCircle,
    external: true,
  },
  { label: 'Ver sucursales', href: '#sucursales', variant: 'ghost' as const, icon: MapPin },
]

export const HeroCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    // El carrusel rota solo para dar sensación de sitio terminado sin sumar librerías extra.
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  const activeSlide = heroSlides[activeIndex]

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-10">
      <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_top,rgba(255,191,73,0.28),transparent_52%)]" />
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-red/10 bg-brand-black px-6 py-8 text-white shadow-hero sm:px-8 lg:min-h-[620px] lg:px-10 lg:py-10">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(183,28,28,0.92),rgba(17,17,17,0.82)_55%,rgba(17,17,17,0.95))]" />
          <div className="absolute -right-16 top-14 h-48 w-48 rounded-full bg-brand-gold/20 blur-3xl" />
          <div className="absolute -left-10 bottom-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="relative z-10 flex h-full flex-col">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-gold">
                Propuesta visual 2026
              </span>
              <div className="hidden items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs uppercase tracking-[0.24em] text-stone-100 sm:flex">
                <span className="h-2 w-2 rounded-full bg-brand-gold" />
                {activeSlide.accent}
              </div>
            </div>

            <div className="mt-10 max-w-2xl">
              <p className="text-sm uppercase tracking-[0.35em] text-brand-gold">{activeSlide.eyebrow}</p>
              <h1 className="mt-5 font-display text-5xl uppercase leading-[0.95] tracking-[0.08em] sm:text-6xl xl:text-7xl">
                {activeSlide.title}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-stone-200 sm:text-lg">{activeSlide.description}</p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {actions.map(({ label, href, variant, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className={
                    variant === 'primary'
                      ? 'inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] text-brand-black transition hover:translate-y-[-1px]'
                      : variant === 'secondary'
                        ? 'inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:bg-white/15'
                        : 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] text-stone-200 transition hover:text-white'
                  }
                >
                  {label}
                  <Icon size={16} />
                </a>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between pt-8">
              <div className="flex items-center gap-3">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition ${
                      index === activeIndex ? 'w-10 bg-brand-gold' : 'w-2.5 bg-white/35'
                    }`}
                    aria-label={`Ir al slide ${index + 1}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((current) => (current - 1 + heroSlides.length) % heroSlides.length)
                  }
                  className="inline-flex rounded-full border border-white/15 bg-white/10 p-3 text-white"
                  aria-label="Slide anterior"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((current) => (current + 1) % heroSlides.length)}
                  className="inline-flex rounded-full border border-white/15 bg-white/10 p-3 text-white"
                  aria-label="Slide siguiente"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-brand-red/10 bg-brand-cream p-5 shadow-soft">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(183,28,28,0.12),transparent_50%)]" />
            <img
              src={activeSlide.image}
              alt={activeSlide.title}
              className="relative h-[360px] w-full rounded-[1.5rem] object-cover sm:h-[420px] lg:h-[430px]"
            />
          </div>

          <div className="grid gap-4 rounded-[2rem] border border-brand-red/10 bg-white p-5 shadow-soft sm:grid-cols-3">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-brand-red">Marca</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Presencia propia para mostrar mejor el menú, las zonas y la propuesta visual.
              </p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-brand-red">Venta</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                CTA directos a WhatsApp y plataformas externas sin complejidad técnica.
              </p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-brand-red">Escala</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Estructura preparada para catálogo ampliado, sucursales y futuros anuncios.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

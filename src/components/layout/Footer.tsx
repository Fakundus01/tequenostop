import { Instagram, MapPin, MessageCircle, Truck } from 'lucide-react'

export const Footer = () => (
  <footer className="border-t border-white/10 bg-brand-black px-4 py-12 text-white sm:px-6 lg:px-8">
    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <img
          src="/images/logo-tequenostop.png"
          alt="TequeñoStop"
          className="h-24 w-auto max-w-[360px] object-contain sm:h-28 sm:max-w-[420px]"
        />
        <p className="mt-4 max-w-xl text-sm leading-7 text-stone-300">
          Tequeños, empanadas y pastelitos venezolanos con una identidad cálida, potente y comercial. La
          estructura queda lista para sumar más productos, nuevos puntos de venta y campañas futuras.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <a
          href="https://www.instagram.com/tequenostop"
          target="_blank"
          rel="noreferrer"
          className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4"
        >
          <Instagram className="text-brand-gold" size={20} />
          <p className="mt-3 text-xs uppercase tracking-[0.24em] text-stone-400">Instagram</p>
          <p className="mt-2 font-semibold text-white">@tequenostop</p>
        </a>

        <a
          href="https://wa.me/5491123292154"
          target="_blank"
          rel="noreferrer"
          className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4"
        >
          <MessageCircle className="text-brand-gold" size={20} />
          <p className="mt-3 text-xs uppercase tracking-[0.24em] text-stone-400">WhatsApp</p>
          <p className="mt-2 font-semibold text-white">+54 9 11 2329-2154</p>
        </a>

        <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
          <MapPin className="text-brand-gold" size={20} />
          <p className="mt-3 text-xs uppercase tracking-[0.24em] text-stone-400">Ubicación general</p>
          <p className="mt-2 font-semibold text-white">Villa Lynch, San Martín, Buenos Aires</p>
        </div>

        <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
          <Truck className="text-brand-gold" size={20} />
          <p className="mt-3 text-xs uppercase tracking-[0.24em] text-stone-400">Cobertura</p>
          <p className="mt-2 font-semibold text-white">Envío gratis en la zona</p>
        </div>
      </div>
    </div>
  </footer>
)

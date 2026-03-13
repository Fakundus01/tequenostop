import { Menu, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'

type NavbarProps = {
  cartCount: number
}

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Carrito', href: '#carrito' },
  { label: 'Sucursales', href: '#sucursales' },
]

export const Navbar = ({ cartCount }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-black/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <img
            src="/images/logo-tequenostop.png"
            alt="TequeñoStop"
            className="h-16 w-auto max-w-[220px] object-contain sm:h-20 sm:max-w-[280px] lg:h-24 lg:max-w-[340px]"
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium uppercase tracking-[0.2em] text-stone-200 transition hover:text-brand-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://wa.me/5491123292154"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-brand-gold/40 px-5 py-2 text-sm font-semibold text-white transition hover:border-brand-gold hover:text-brand-gold"
          >
            Pedir ahora
          </a>
          <a
            href="#carrito"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-black"
          >
            <ShoppingBag size={16} />
            {cartCount}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="inline-flex rounded-full border border-white/10 p-3 text-white lg:hidden"
          aria-label="Abrir navegación"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-brand-black px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium uppercase tracking-[0.18em] text-stone-200"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://wa.me/5491123292154"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex w-fit rounded-full bg-brand-red px-5 py-3 text-sm font-semibold text-white"
            >
              Pedir por WhatsApp
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}

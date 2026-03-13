import { MessageCircle, Minus, Plus, Trash2 } from 'lucide-react'

import type { CartItem } from '../../types/catalog'
import { formatCurrency } from '../../utils/currency'
import { SectionHeading } from '../ui/SectionHeading'

type CartSectionProps = {
  items: CartItem[]
  subtotal: number
  shipping: number
  total: number
  onQuantityChange: (productId: string, quantity: number) => void
  onRemove: (productId: string) => void
}

export const CartSection = ({
  items,
  subtotal,
  shipping,
  total,
  onQuantityChange,
  onRemove,
}: CartSectionProps) => (
  <section id="carrito" className="bg-brand-black px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <SectionHeading
          eyebrow="Carrito visual"
          title="Una experiencia de pedido simple, creíble y lista para mostrar"
          description="No hay checkout real, pero sí una maqueta funcional para que el cliente entienda cómo se vería el flujo antes de cerrar por WhatsApp."
          theme="dark"
        />

        <div className="mt-8 space-y-4">
          {items.length > 0 ? (
            items.map((item) => (
              <article
                key={item.id}
                className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-4 backdrop-blur sm:grid-cols-[160px_1fr]"
              >
                <img src={item.image} alt={item.name} className="h-36 w-full rounded-[1.25rem] object-cover" />
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-brand-gold">{item.unitLabel}</p>
                      <h3 className="mt-2 font-display text-2xl uppercase tracking-[0.08em]">{item.name}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-stone-300">{item.description}</p>
                    </div>
                    <p className="text-lg font-bold text-brand-gold">{formatCurrency(item.price)}</p>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="inline-flex items-center rounded-full border border-white/10 bg-brand-black/40 p-1">
                      <button
                        type="button"
                        onClick={() => onQuantityChange(item.id, item.quantity - 1)}
                        className="rounded-full p-2 text-white"
                        aria-label={`Quitar cantidad de ${item.name}`}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="min-w-10 text-center text-sm font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                        className="rounded-full p-2 text-white"
                        aria-label={`Agregar cantidad de ${item.name}`}
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-stone-300 transition hover:text-white"
                    >
                      <Trash2 size={16} />
                      Quitar producto
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-[1.75rem] border border-dashed border-white/15 bg-white/5 p-8 text-center">
              <p className="font-display text-3xl uppercase tracking-[0.08em] text-white">Carrito listo para demo</p>
              <p className="mt-3 text-sm leading-6 text-stone-300">
                Agregá productos desde el catálogo para generar una captura más comercial del flujo de compra.
              </p>
            </div>
          )}
        </div>
      </div>

      <aside className="lg:pt-16">
        <div className="sticky top-28 rounded-[2rem] border border-brand-gold/20 bg-white/95 p-6 text-brand-black shadow-hero">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-red">Resumen estimado</p>
          <h3 className="mt-3 font-display text-4xl uppercase tracking-[0.08em]">Pedido listo</h3>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            Este bloque ayuda a mostrar valor percibido, ticket promedio y cierre por canal directo.
          </p>

          <div className="mt-8 space-y-4 rounded-[1.5rem] bg-brand-cream p-5">
            <div className="flex items-center justify-between text-sm text-stone-600">
              <span>Subtotal</span>
              <span className="font-semibold text-brand-black">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-stone-600">
              <span>Envío estimado</span>
              <span className="font-semibold text-brand-black">
                {shipping === 0 ? 'Gratis en zona' : formatCurrency(shipping)}
              </span>
            </div>
            <div className="h-px bg-brand-red/10" />
            <div className="flex items-center justify-between">
              <span className="text-sm uppercase tracking-[0.18em] text-brand-red">Total</span>
              <span className="font-display text-3xl uppercase tracking-[0.08em]">{formatCurrency(total)}</span>
            </div>
          </div>

          <a
            href={`https://wa.me/5491123292154?text=${encodeURIComponent(
              `Hola TequeñoStop, quiero finalizar este pedido por ${formatCurrency(total)}.`,
            )}`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:bg-brand-redDark"
          >
            <MessageCircle size={18} />
            Finalizar por WhatsApp
          </a>

          <div className="mt-6 rounded-[1.5rem] border border-brand-red/10 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-brand-red">Notas</p>
            <p className="mt-3 text-sm leading-6 text-stone-600">
              Pedido mockeado para demo. Ideal para capturas de pantalla, presentación comercial y validación de marca.
            </p>
          </div>
        </div>
      </aside>
    </div>
  </section>
)

import { Minus, Plus, ShoppingCart } from 'lucide-react'
import { useState } from 'react'

import type { Product } from '../../types/catalog'
import { formatCurrency } from '../../utils/currency'

type ProductCardProps = {
  product: Product
  onAdd: (product: Product, quantity: number) => void
}

export const ProductCard = ({ product, onAdd }: ProductCardProps) => {
  const [quantity, setQuantity] = useState(1)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-brand-red/10 bg-white shadow-soft transition hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <span className="absolute left-4 top-4 z-10 rounded-full bg-brand-black px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
          {product.badge}
        </span>
        <img
          src={product.image}
          alt={product.name}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-h-[92px]">
            <p className="text-xs uppercase tracking-[0.25em] text-brand-red">{product.unitLabel}</p>
            <h3 className="mt-2 font-display text-3xl uppercase leading-none tracking-[0.08em] text-brand-black">
              {product.name}
            </h3>
          </div>
          <p className="text-lg font-bold text-brand-red">{formatCurrency(product.price)}</p>
        </div>

        <p className="mt-4 min-h-[72px] text-sm leading-6 text-stone-600">{product.description}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <div className="inline-flex items-center rounded-full border border-brand-red/15 bg-brand-cream p-1">
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              className="rounded-full p-2 text-brand-black"
              aria-label={`Quitar una unidad de ${product.name}`}
            >
              <Minus size={16} />
            </button>
            <span className="min-w-10 text-center text-sm font-bold text-brand-black">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((current) => current + 1)}
              className="rounded-full p-2 text-brand-black"
              aria-label={`Agregar una unidad de ${product.name}`}
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onAdd(product, quantity)}
            className="inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white shadow-soft transition hover:bg-brand-redDark"
          >
            <ShoppingCart size={16} />
            Agregar
          </button>
        </div>
      </div>
    </article>
  )
}

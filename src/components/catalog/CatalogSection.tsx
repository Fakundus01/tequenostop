import { products } from '../../data/products'
import type { Product } from '../../types/catalog'
import { SectionHeading } from '../ui/SectionHeading'
import { ProductCard } from './ProductCard'

type CatalogSectionProps = {
  onAddToCart: (product: Product, quantity: number) => void
}

export const CatalogSection = ({ onAddToCart }: CatalogSectionProps) => (
  <section id="catalogo" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Catálogo visual"
        title="Productos pensados para vender desde la primera pantalla"
        description="Cada card comunica antojo, precio y acción. El contenido es mockeado para que después puedas reemplazar fotos, nombres o combos sin rehacer la estructura."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={onAddToCart} />
        ))}
      </div>
    </div>
  </section>
)

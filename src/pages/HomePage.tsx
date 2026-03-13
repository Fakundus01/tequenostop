import { CartSection } from '../components/cart/CartSection'
import { CatalogSection } from '../components/catalog/CatalogSection'
import { BenefitsStrip } from '../components/home/BenefitsStrip'
import { HeroCarousel } from '../components/home/HeroCarousel'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { BranchesSection } from '../components/locations/BranchesSection'
import { useCart } from '../hooks/useCart'

export const HomePage = () => {
  const { items, addItem, updateItemQuantity, removeItem, summary } = useCart()

  return (
    <div className="min-h-screen bg-brand-cream text-brand-black">
      <Navbar cartCount={summary.count} />
      <main>
        <HeroCarousel />
        <BenefitsStrip />
        <CatalogSection onAddToCart={addItem} />
        <CartSection
          items={items}
          subtotal={summary.subtotal}
          shipping={summary.shipping}
          total={summary.total}
          onQuantityChange={updateItemQuantity}
          onRemove={removeItem}
        />
        <BranchesSection />
      </main>
      <Footer />
    </div>
  )
}

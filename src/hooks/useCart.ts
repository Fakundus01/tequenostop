import { useMemo, useState } from 'react'

import type { CartItem, Product } from '../types/catalog'

export const useCart = () => {
  // Dejamos un producto precargado para que el carrito se vea vivo desde la primera captura.
  const [items, setItems] = useState<CartItem[]>([
    {
      id: 'clasicos',
      name: 'Tequeños Clásicos',
      description: 'Masa dorada y queso fundente. El infaltable para reuniones y antojos.',
      price: 9500,
      image: '/images/tequenos-crema.png',
      badge: 'Más pedido',
      unitLabel: 'Caja x6',
      quantity: 1,
    },
  ])

  const addItem = (product: Product, quantity: number) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id)

      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }

      return [...current, { ...product, quantity }]
    })
  }

  const updateItemQuantity = (productId: string, quantity: number) => {
    setItems((current) =>
      current
        .map((item) => (item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const removeItem = (productId: string) => {
    setItems((current) => current.filter((item) => item.id !== productId))
  }

  const summary = useMemo(() => {
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const shipping = subtotal === 0 || subtotal >= 18000 ? 0 : 2500

    return {
      subtotal,
      shipping,
      total: subtotal + shipping,
      count: items.reduce((acc, item) => acc + item.quantity, 0),
    }
  }, [items])

  return { items, addItem, updateItemQuantity, removeItem, summary }
}

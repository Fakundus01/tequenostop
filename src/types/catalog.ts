export type HeroSlide = {
  id: string
  eyebrow: string
  title: string
  description: string
  image: string
  accent: string
}

export type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  badge: string
  unitLabel: string
}

export type Branch = {
  id: string
  zone: string
  address: string
  hours: string
  coverage: string
  note: string
}

export type CartItem = Product & {
  quantity: number
}

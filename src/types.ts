export type Badge = "best" | "new"

export type Burger = {
  id: number
  name: string
  price: number
  image: string
  color: string
  desc: string
  badge?: Badge
}

export type CartItem = Burger & { count: number }

export type OrderInfo = { count: number; total: number }

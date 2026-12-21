import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Burger, CartItem } from '../types'

type CartContextValue = {
  cart: CartItem[]
  cartCount: number
  addToCart: (burger: Burger, count: number) => void
  changeCount: (id: number, delta: 1 | -1) => void
  removeFromCart: (id: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

const CART_KEY = 'burger-cart'

function loadCart(): CartItem[] {
  const saved = localStorage.getItem(CART_KEY)
  if (saved === null) return []
  return JSON.parse(saved)
}

type CartProviderProps = {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartItem[]>(loadCart)

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const addToCart = (burger: Burger, count: number) => {
    const found = cart.find((item) => item.id === burger.id)
    if (found) {
      setCart(
        cart.map((item) =>
          item.id === burger.id ? { ...item, count: item.count + count } : item
        )
      )
    } else {
      setCart([...cart, { ...burger, count }])
    }
  }

  const changeCount = (id: number, delta: 1 | -1) => {
    setCart(
      cart
        .map((item) => (item.id === id ? { ...item, count: item.count + delta } : item))
        .filter((item) => item.count > 0)
    )
  }

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    setCart([])
  }

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0)

  return (
    <CartContext.Provider
      value={{ cart, cartCount, addToCart, changeCount, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const value = useContext(CartContext)
  if (!value) throw new Error('useCart는 CartProvider 안에서만 쓸 수 있어요')
  return value
}

import './App.scss'
import { useState } from 'react'
import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import MenuPage from './pages/MenuPage'
import DetailPage from './pages/DetailPage'
import CartPage from './pages/CartPage'
import DonePage from './pages/DonePage'
import NotFound from './pages/NotFound'
import type { Burger, CartItem } from './types'

function App() {
  const [cart, setCart] = useState<CartItem[]>([])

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

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0)

  const clearCart = () => {
    setCart([])
  }

  return (
    <Routes>
      <Route element={<Layout cartCount={cartCount} />}>
        <Route path="/" element={<MenuPage />} />
        <Route path="/burger/:id" 
        element={<DetailPage onAdd={addToCart} />} />
        <Route path="/cart" element={<CartPage cart={cart} onClear={clearCart} />} />
        <Route path="/done" element={<DonePage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
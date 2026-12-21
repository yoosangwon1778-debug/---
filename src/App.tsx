import './App.scss'
import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import MenuPage from './pages/MenuPage'
import DetailPage from './pages/DetailPage'
import CartPage from './pages/CartPage'
import DonePage from './pages/DonePage'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<MenuPage />} />
        <Route path="/burger/:id" element={<DetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/done" element={<DonePage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App

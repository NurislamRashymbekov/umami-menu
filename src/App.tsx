import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Cart from './components/Cart'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Item from './pages/Item'
import Delivery from './pages/Delivery'
import NotFound from './pages/NotFound'
import { getCurrentUser } from './data/storage'
import { products } from './data/products'
import type { Product, User } from './types'

function loadCart(user: User | null): Product[] {
  const ids: number[] = JSON.parse(localStorage.getItem('cart:' + (user?.email || 'guest')) || '[]')
  return ids.map(id => products.find(product => product.id === id))
    .filter(product => product !== undefined)
}

export default function App() {
  const [user, setUser] = useState<User | null>(getCurrentUser)
  const [cart, setCart] = useState<Product[]>(() => loadCart(user))
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const ids = cart.map(product => product.id)
    localStorage.setItem('cart:' + (user?.email || 'guest'), JSON.stringify(ids))
  }, [cart, user])

  useEffect(() => {
    if (location.hash === '#menu') document.getElementById('menu')?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [location])

  function login(account: User) {
    // Добавляем блюда гостя к сохранённой корзине этого аккаунта.
    setCart([...loadCart(account), ...cart])
    localStorage.removeItem('cart:guest')
    setUser(account)
  }

  function logout() {
    localStorage.removeItem('currentUser')
    setUser(null)
    setCart([])
    navigate('/')
  }

  function onAdd(product: Product) {
    setCart([...cart, product])
  }

  function onRemove(id: number) {
    const index = cart.findIndex(item => item.id === id)
    setCart(cart.filter((_, i) => i !== index))
  }

  const cartProps = { cart, onAdd, onRemove }

  return (
    <div className="flex min-h-screen flex-col">
      <Header user={user} onLogout={logout} count={cart.length} dark={dark} onTheme={() => setDark(!dark)} />
      <main className="wrap flex-1">
        <Routes>
          <Route path="/" element={<Home {...cartProps} />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login onLogin={login} />} />
          <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />
          <Route path="/dashboard" element={user
            ? <Dashboard user={user} onLogout={logout} {...cartProps} />
            : <Navigate to="/login" replace />} />
          <Route path="/cart" element={<div className="mx-auto my-10 max-w-2xl"><Cart {...cartProps} /></div>} />
          <Route path="/item/:id" element={<Item {...cartProps} />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

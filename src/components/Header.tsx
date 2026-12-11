import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Menu, Moon, ShoppingBag, Sun, UserRound, X } from 'lucide-react'
import type { User } from '../types'
import Logo from './Logo'

interface HeaderProps {
  user: User | null
  onLogout: () => void
  count: number
  dark: boolean
  onTheme: () => void
}

export default function Header({ user, onLogout, count, dark, onTheme }: HeaderProps) {
  const [open, setOpen] = useState(false)

  const account = user ? (
    <>
      <Link to="/dashboard" className="flex items-center gap-2 hover:text-brand">
        <UserRound size={20} />
        <span className="max-w-32 truncate">{user.name}</span>
      </Link>
      <button className="muted hover:text-brand" onClick={onLogout}>
        Выйти
      </button>
    </>
  ) : (
    <Link to="/login" className="flex items-center gap-2 hover:text-brand">
      <UserRound size={20} /> Войти
    </Link>
  )

  return (
    <header
      className="wrap relative z-10 font-bold"
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest('a')) setOpen(false)
      }}
    >
      <div className="flex min-h-18 items-center gap-2 sm:min-h-22 lg:gap-7">
        <Logo />
        <span className="ml-3 hidden items-center gap-1.5 border-l border-neutral-200 pl-6 text-sm xl:flex dark:border-neutral-700">
          <MapPin size={18} className="text-brand" /> Бишкек
        </span>
        <nav className="mx-auto hidden gap-8 lg:flex" aria-label="Основное меню">
          <Link className="hover:text-brand" to="/#menu">
            Меню
          </Link>
          <Link className="hover:text-brand" to="/delivery">
            Доставка
          </Link>
        </nav>
        <button
          className="icon-button ml-auto max-sm:size-9 lg:ml-0"
          onClick={onTheme}
          aria-label={dark ? 'Светлая тема' : 'Тёмная тема'}
        >
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div className="hidden items-center gap-4 lg:flex">{account}</div>
        <Link
          to="/cart"
          className="primary max-sm:min-h-9 max-sm:gap-1.5 max-sm:px-3 max-sm:py-2"
          aria-label={'Корзина, товаров ' + count}
        >
          <ShoppingBag size={19} />
          <span className="hidden sm:inline">Корзина</span>
          <span className="min-w-5 rounded-full bg-white px-1.5 text-center text-sm font-extrabold text-brand">
            {count}
          </span>
        </Link>
        <button
          className="grid size-10 place-items-center lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          className="panel absolute inset-x-0 flex flex-col items-start gap-5 shadow-xl lg:hidden"
          aria-label="Мобильное меню"
          onClick={() => setOpen(false)}
        >
          <Link to="/#menu">Меню</Link>
          <Link to="/delivery">Доставка по Бишкеку</Link>
          {account}
        </nav>
      )}
    </header>
  )
}

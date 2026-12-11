import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-200 dark:border-neutral-800">
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-5 py-8">
        <Logo />
        <Link className="font-semibold hover:text-brand" to="/#menu">
          Меню
        </Link>
        <Link className="font-semibold hover:text-brand" to="/delivery">
          Доставка
        </Link>
        <span className="muted text-sm sm:ml-auto">© 2026 Umami · Учебный проект</span>
      </div>
    </footer>
  )
}

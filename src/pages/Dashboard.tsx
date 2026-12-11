import type { User, CartProps } from '../types'
import Cart from '../components/Cart'

interface DashboardProps extends CartProps {
  user: User
  onLogout: () => void
}

export default function Dashboard({ user, onLogout, ...cartProps }: DashboardProps) {
  return (
    <div className="mx-auto my-10 max-w-2xl">
      <h1 className="text-3xl wrap-anywhere">Здравствуйте, {user.name}!</h1>
      <p className="muted mt-2 mb-6 wrap-anywhere">{user.email}</p>
      <Cart {...cartProps} />
      <button className="mt-6 font-bold text-brand hover:underline" onClick={onLogout}>
        Выйти
      </button>
    </div>
  )
}

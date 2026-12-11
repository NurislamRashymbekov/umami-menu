import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import type { User } from '../types'
import Field from '../components/Field'
import { getUsers, validEmail } from '../data/storage'

interface LoginProps {
  onLogin: (user: User) => void
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const address = email.trim().toLowerCase()
    if (!address || !password.trim()) return setError('Заполните оба поля')
    if (!validEmail(address)) return setError('Укажите корректный e-mail')

    const account = getUsers().find((user) => user.email === address && user.password === password)
    if (!account) return setError('Неверный e-mail или пароль')

    const user = { name: account.name, email: account.email }
    localStorage.setItem('currentUser', JSON.stringify(user))
    onLogin(user)
    navigate('/dashboard', { replace: true })
  }

  return (
    <form className="panel mx-auto my-14 max-w-md space-y-5" onSubmit={login} noValidate>
      <h1 className="text-3xl">Вход в кабинет</h1>
      {location.state?.registered && !error && (
        <p role="status" className="font-semibold text-green-700 dark:text-green-400">
          Аккаунт создан. Войдите с новым паролем.
        </p>
      )}
      <Field label="E-mail" type="email" autoComplete="email" value={email} onChange={setEmail} />
      <Field
        label="Пароль"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={setPassword}
      />
      {error && (
        <p role="alert" className="text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
      <button className="primary w-full">Войти</button>
      <p className="text-center">
        Нет аккаунта?{' '}
        <Link className="font-bold text-brand" to="/register">
          Регистрация
        </Link>
      </p>
    </form>
  )
}

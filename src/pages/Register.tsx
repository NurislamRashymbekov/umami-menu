import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Field from '../components/Field'
import { getUsers, validEmail } from '../data/storage'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repeat, setRepeat] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function register(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const address = email.trim().toLowerCase()
    if (!name.trim() || !address || !password.trim() || !repeat.trim()) {
      return setError('Заполните все поля')
    }
    if (!validEmail(address)) return setError('Укажите корректный e-mail')
    if (password.length < 6) return setError('Пароль должен содержать минимум 6 символов')
    if (password !== repeat) return setError('Пароли не совпадают')

    const users = getUsers()
    if (users.some((user) => user.email === address)) {
      return setError('Этот e-mail уже зарегистрирован')
    }
    users.push({ name: name.trim(), email: address, password })
    localStorage.setItem('users', JSON.stringify(users))
    navigate('/login', { state: { registered: true } })
  }

  return (
    <form className="panel mx-auto my-10 max-w-md space-y-5" onSubmit={register} noValidate>
      <h1 className="text-3xl">Регистрация</h1>
      <p className="muted text-sm">
        Учебный сайт. Используйте вымышленный e-mail и тестовый пароль.
      </p>
      <Field label="Имя" type="text" autoComplete="name" value={name} onChange={setName} />
      <Field label="E-mail" type="email" autoComplete="email" value={email} onChange={setEmail} />
      <Field
        label="Пароль"
        type="password"
        autoComplete="new-password"
        placeholder="Минимум 6 символов"
        value={password}
        onChange={setPassword}
      />
      <Field
        label="Повторите пароль"
        type="password"
        autoComplete="new-password"
        value={repeat}
        onChange={setRepeat}
      />
      {error && (
        <p role="alert" className="text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
      <button className="primary w-full">Зарегистрироваться</button>
      <p className="text-center">
        Уже есть аккаунт?{' '}
        <Link className="font-bold text-brand" to="/login">
          Войти
        </Link>
      </p>
    </form>
  )
}

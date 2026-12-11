import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <p className="text-7xl font-extrabold text-brand">404</p>
      <h1 className="my-6 text-3xl">Страница не найдена</h1>
      <Link className="primary" to="/">
        На главную
      </Link>
    </section>
  )
}

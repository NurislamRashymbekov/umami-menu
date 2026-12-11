import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products'
import type { CartProps } from '../types'
import Quantity from '../components/Quantity'
import NotFound from './NotFound'

export default function Item(cartProps: CartProps) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)
  if (!product) return <NotFound />

  return (
    <article className="mx-auto mt-8 grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-12">
      <img
        className="aspect-square w-full rounded-3xl object-cover"
        src={product.image}
        alt={product.title}
      />
      <div className="space-y-5">
        <Link className="font-bold text-brand hover:underline" to="/#menu">
          Меню
        </Link>
        <span className="muted"> / {product.category}</span>
        <h1 className="text-4xl">{product.title}</h1>
        <p className="muted">{product.portion}</p>
        <p className="text-lg">{product.description}</p>
        <div className="flex items-center gap-6">
          <strong className="text-2xl">{product.price} сом</strong>
          <Quantity product={product} {...cartProps} />
        </div>
        <Link className="inline-block font-bold hover:text-brand" to="/cart">
          Открыть корзину
        </Link>
      </div>
    </article>
  )
}

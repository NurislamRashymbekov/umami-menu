import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { getDeliveryCost } from '../data/delivery'
import { products } from '../data/products'
import type { CartProps } from '../types'
import Quantity from './Quantity'

export default function Cart({ cart, onAdd, onRemove }: CartProps) {
  const selected = products.filter((product) => cart.some((item) => item.id === product.id))
  const total = cart.reduce((sum, item) => sum + item.price, 0)
  const delivery = getDeliveryCost(total)

  if (!cart.length) {
    return (
      <div className="panel text-center">
        <ShoppingBag size={38} className="mx-auto mb-3 text-brand" />
        <h2 className="mb-5 text-2xl">В корзине пока пусто</h2>
        <Link className="primary" to="/#menu">
          Выбрать блюда
        </Link>
      </div>
    )
  }

  return (
    <section className="panel">
      <h2 className="mb-3 text-2xl">Корзина · {cart.length}</h2>
      {selected.map((product) => (
        <div
          key={product.id}
          className="flex flex-wrap items-center gap-3 border-b border-neutral-200 py-4 dark:border-neutral-700"
        >
          <img className="size-16 rounded-xl object-cover" src={product.image} alt="" />
          <Link className="min-w-32 flex-1 font-bold hover:text-brand" to={'/item/' + product.id}>
            {product.title}
            <span className="muted mt-1 block text-sm font-medium">
              {product.price} сом за порцию
            </span>
          </Link>
          <Quantity product={product} cart={cart} onAdd={onAdd} onRemove={onRemove} />
        </div>
      ))}
      <div className="my-5 space-y-3">
        <p className="flex justify-between">
          Блюда <span>{total} сом</span>
        </p>
        <p className="flex justify-between">
          Доставка <span>{delivery ? delivery + ' сом' : 'Бесплатно'}</span>
        </p>
        <p className="flex justify-between text-xl font-extrabold">
          Итого <span>{total + delivery} сом</span>
        </p>
      </div>
      <p className="muted mb-5 text-sm">Учебная корзина. Заказ не отправляется в ресторан.</p>
      <Link className="primary" to="/#menu">
        Вернуться в меню
      </Link>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { Flame, Sparkles } from 'lucide-react'
import type { CartProps, Product } from '../types'
import Quantity from './Quantity'

interface CardProps extends CartProps {
  product: Product
}

export default function Card({ product, ...cartProps }: CardProps) {
  return (
    <article className="flex flex-col">
      <Link to={'/item/' + product.id} className="group flex flex-1 flex-col rounded-2xl">
        <div className="relative overflow-hidden rounded-[20px] bg-neutral-100">
          <img
            className="aspect-[1.32] w-full object-cover transition-transform duration-300 group-hover:scale-105"
            src={product.image}
            alt={product.title}
            loading={product.id > 4 ? 'lazy' : 'eager'}
          />
          {product.badge && (
            <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-ink">
              {product.badge === 'Новинка' ? (
                <Sparkles size={15} className="text-green-700" />
              ) : (
                <Flame size={15} className="fill-brand text-brand" />
              )}
              {product.badge}
            </span>
          )}
        </div>
        <h3 className="mt-4 text-xl group-hover:text-brand">{product.title}</h3>
        <span className="muted mt-1 text-sm">{product.portion}</span>
      </Link>
      <div className="mt-4 flex items-center justify-between gap-1">
        <span className="text-lg font-extrabold">{product.price} сом</span>
        <Quantity product={product} {...cartProps} />
      </div>
    </article>
  )
}

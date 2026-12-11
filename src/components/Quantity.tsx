import { Minus, Plus } from 'lucide-react'
import type { CartProps, Product } from '../types'

interface QuantityProps extends CartProps {
  product: Product
}

export default function Quantity({ product, cart, onAdd, onRemove }: QuantityProps) {
  const count = cart.filter((item) => item.id === product.id).length
  if (!count) {
    return (
      <button
        className="primary min-h-10 px-4 py-2 text-sm"
        onClick={() => onAdd(product)}
        aria-label={'В корзину — ' + product.title}
      >
        <Plus size={17} /> В корзину
      </button>
    )
  }

  return (
    <div className="flex items-center rounded-full bg-orange-50 font-bold text-orange-700 dark:bg-neutral-800 dark:text-orange-300">
      <button
        onClick={() => onRemove(product.id)}
        className="grid size-10 place-items-center"
        aria-label={'Убрать одну порцию — ' + product.title}
      >
        <Minus size={17} />
      </button>
      <span className="min-w-6 text-center" aria-live="polite">
        {count}
      </span>
      <button
        onClick={() => onAdd(product)}
        className="grid size-10 place-items-center"
        aria-label={'Добавить порцию — ' + product.title}
      >
        <Plus size={17} />
      </button>
    </div>
  )
}

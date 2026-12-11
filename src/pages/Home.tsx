import { useState } from 'react'
import {
  CookingPot,
  CupSoda,
  Fish,
  LayoutGrid,
  Salad,
  Search,
  Soup,
  Utensils,
  X,
} from 'lucide-react'
import { products } from '../data/products'
import type { CartProps, Category } from '../types'
import Hero from '../components/Hero'
import Card from '../components/Card'

const categories = [
  { name: 'Все блюда', icon: LayoutGrid },
  { name: 'Роллы', icon: Fish },
  { name: 'Супы', icon: Soup },
  { name: 'Поке', icon: Salad },
  { name: 'Вок', icon: CookingPot },
  { name: 'Закуски', icon: Utensils },
  { name: 'Напитки', icon: CupSoda },
] as const

export default function Home(cartProps: CartProps) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Category | 'Все блюда'>('Все блюда')
  const query = search.trim().toLowerCase()
  const filtered = products.filter((product) => {
    const matchesCategory = category === 'Все блюда' || product.category === category
    const text = product.title + ' ' + product.description
    return matchesCategory && text.toLowerCase().includes(query)
  })

  return (
    <>
      <Hero />
      <section id="menu" className="scroll-mt-6 pt-9 sm:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl tracking-[-0.045em] sm:text-[2.5rem]">Наше меню</h2>
          <div className="flex w-full items-center gap-2.5 rounded-full border border-neutral-200 px-4 py-3 focus-within:border-brand sm:w-80 dark:border-neutral-700">
            <Search size={20} className="muted" />
            <input
              aria-label="Поиск блюд"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Найти блюдо"
              className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none"
            />
            {search && (
              <button aria-label="Очистить поиск" onClick={() => setSearch('')}>
                <X size={17} />
              </button>
            )}
          </div>
        </div>
        <div className="mt-5 mb-6 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none] md:flex-wrap lg:gap-3">
          {categories.map(({ name, icon: Icon }) => (
            <button
              key={name}
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className="flex shrink-0 items-center gap-2 rounded-full bg-neutral-100 px-5 py-3 text-sm font-bold hover:bg-neutral-200 aria-pressed:bg-ink aria-pressed:text-white dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:aria-pressed:bg-white dark:aria-pressed:text-ink"
            >
              <Icon size={18} strokeWidth={1.8} />
              {name}
            </button>
          ))}
        </div>
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <Card key={product.id} product={product} {...cartProps} />
          ))}
        </div>
        {!filtered.length && (
          <div className="py-10 text-center">
            <h3 className="mb-4 text-xl">Блюд по вашему запросу нет</h3>
            <button
              className="primary"
              onClick={() => {
                setSearch('')
                setCategory('Все блюда')
              }}
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </section>
    </>
  )
}

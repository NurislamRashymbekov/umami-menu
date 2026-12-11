export type Category = 'Роллы' | 'Супы' | 'Поке' | 'Вок' | 'Закуски' | 'Напитки'

export interface Product {
  id: number
  title: string
  category: Category
  description: string
  portion: string
  price: number
  image: string
  badge?: 'Хит' | 'Острое' | 'Новинка'
}

export interface User {
  name: string
  email: string
}

export interface Account extends User {
  password: string
}

export interface CartProps {
  cart: Product[]
  onAdd: (product: Product) => void
  onRemove: (id: number) => void
}

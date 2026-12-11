import { products } from './products'
import type { Account, Product, User } from '../types'

// При первом посещении ключа ещё нет. Если строка испорчена, вернём null.
function readJSON(key: string) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

export function getUsers(): Account[] {
  const accounts: unknown = readJSON('users')
  if (!Array.isArray(accounts)) return []
  return accounts.filter(account =>
    typeof account?.name === 'string' &&
    typeof account?.email === 'string' &&
    typeof account?.password === 'string'
  )
}

export function getCurrentUser(): User | null {
  const session = readJSON('currentUser')
  const account = getUsers().find(user => user.email === session?.email)
  if (!account) return null
  return { name: account.name, email: account.email }
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function cartKey(user: User | null) {
  return 'cart:' + (user?.email || 'guest')
}

export function loadCart(user: User | null): Product[] {
  const ids: unknown = readJSON(cartKey(user))
  if (!Array.isArray(ids)) return []
  // Цены и названия берём из текущего меню. Удалённые блюда пропускаем.
  return ids.map(id => products.find(product => product.id === id))
    .filter(product => product !== undefined)
}

export function saveCart(user: User | null, cart: Product[]) {
  const ids = cart.map(product => product.id)
  localStorage.setItem(cartKey(user), JSON.stringify(ids))
}

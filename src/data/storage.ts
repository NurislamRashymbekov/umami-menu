import { products } from './products.ts'
import type { Account, Product, User } from '../types'

// При первом посещении ключа ещё нет. Если строка испорчена, вернём null.
function readJSON(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

function isAccount(value: unknown): value is Account {
  return (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string' &&
    'email' in value &&
    typeof value.email === 'string' &&
    'password' in value &&
    typeof value.password === 'string'
  )
}

export function getUsers(): Account[] {
  const accounts = readJSON('users')
  return Array.isArray(accounts) ? accounts.filter(isAccount) : []
}

export function getCurrentUser(): User | null {
  const session = readJSON('currentUser')
  if (!session || typeof session !== 'object' || !('email' in session)) return null
  const account = getUsers().find((user) => user.email === session.email)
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
  const ids = readJSON(cartKey(user))
  if (!Array.isArray(ids)) return []
  // Цены и названия берём из текущего меню. Удалённые блюда пропускаем.
  return ids
    .map((id) => products.find((product) => product.id === id))
    .filter((product) => product !== undefined)
}

export function saveCart(user: User | null, cart: Product[]) {
  const ids = cart.map((product) => product.id)
  localStorage.setItem(cartKey(user), JSON.stringify(ids))
}

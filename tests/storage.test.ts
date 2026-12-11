import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { products } from '../src/data/products.ts'
import { getUsers, getCurrentUser, loadCart, saveCart, validEmail } from '../src/data/storage.ts'

// В тестах вместо браузера используем временное хранилище в памяти.
const data = new Map<string, string>()
Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  },
})

const user = { name: 'Пример', email: 'test@example.org' }
beforeEach(() => data.clear())

test('Адрес должен содержать имя, @ и домен', () => {
  assert.ok(validEmail(user.email))
  for (const email of ['', 'a@', '@example.org', 'а б@example.org', 'a@localhost']) {
    assert.equal(validEmail(email), false)
  }
})

test('Испорченные данные не мешают открыть приложение', () => {
  data.set('users', '{')
  data.set('cart:guest', '{}')
  data.set('currentUser', 'null')
  assert.deepEqual(getUsers(), [])
  assert.deepEqual(loadCart(null), [])
  assert.equal(getCurrentUser(), null)
})

test('Нельзя восстановить сеанс отсутствующего аккаунта', () => {
  data.set('currentUser', JSON.stringify(user))
  assert.equal(getCurrentUser(), null)
})

test('Из аккаунта в сеанс попадают только имя и почта', () => {
  data.set('users', JSON.stringify([null, {}, { ...user, password: 'example' }]))
  data.set('currentUser', JSON.stringify(user))
  assert.deepEqual(getCurrentUser(), user)
  assert.equal(getUsers().length, 1)
})

test('Порции сохраняются отдельно для гостя и пользователя', () => {
  saveCart(null, [products[0]])
  saveCart(user, [products[1], products[1]])
  assert.deepEqual(loadCart(user), [products[1], products[1]])
  assert.deepEqual(loadCart(null), [products[0]])
})

test('Если блюда уже нет в меню, его id пропускается', () => {
  data.set('cart:guest', JSON.stringify([-1, products[0].id]))
  assert.deepEqual(loadCart(null), [products[0]])
})

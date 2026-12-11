import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { products } from '../src/data/products.ts'
import { deliveryPrice, freeDeliveryFrom, getDeliveryCost } from '../src/data/delivery.ts'

test('В меню есть хотя бы шесть блюд с уникальными id', () => {
  assert.ok(products.length >= 6)
  assert.equal(new Set(products.map((product) => product.id)).size, products.length)
})

test('У каждого блюда есть фотография и положительная цена', () => {
  for (const product of products) {
    assert.ok(existsSync('public' + product.image), product.image)
    assert.ok(product.price > 0, product.title)
  }
})

test('Пустая корзина не требует доставки', () => {
  assert.equal(getDeliveryCost(0), 0)
})

test('За один сом до порога доставка ещё платная', () => {
  assert.equal(getDeliveryCost(freeDeliveryFrom - 1), deliveryPrice)
})

test('Начиная с порога доставка бесплатная', () => {
  assert.equal(getDeliveryCost(freeDeliveryFrom), 0)
  assert.equal(getDeliveryCost(freeDeliveryFrom + 1), 0)
})

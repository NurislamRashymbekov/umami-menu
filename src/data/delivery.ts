export const deliveryPrice = 100
export const freeDeliveryFrom = 1000

export function getDeliveryCost(total: number): number {
  if (total === 0 || total >= freeDeliveryFrom) return 0
  return deliveryPrice
}

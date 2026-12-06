import { CART_STORAGE_KEY } from './cart-provider.constants'

export function readCartProductIds(): string[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY)
    const parsed: unknown = stored ? JSON.parse(stored) : []
    if (!Array.isArray(parsed)) return []
    return [...new Set(parsed.filter((id): id is string => typeof id === 'string'))]
  } catch {
    return []
  }
}

export function writeCartProductIds(productIds: string[]) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(productIds))
  } catch {
    // The cart remains usable in memory if browser storage is unavailable.
  }
}

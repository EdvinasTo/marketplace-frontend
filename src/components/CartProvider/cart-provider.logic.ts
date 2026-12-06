import { CART_QUANTITIES_STORAGE_KEY, CART_STORAGE_KEY } from './cart-provider.constants'

export type CartQuantities = Record<string, number>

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

export function readCartQuantities(): CartQuantities {
  try {
    const stored = localStorage.getItem(CART_QUANTITIES_STORAGE_KEY)
    const parsed: unknown = stored ? JSON.parse(stored) : {}
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    return Object.fromEntries(
      Object.entries(parsed).filter((entry): entry is [string, number] =>
        typeof entry[1] === 'number' && Number.isInteger(entry[1]) && entry[1] > 0,
      ),
    )
  } catch {
    return {}
  }
}

export function writeCartQuantities(quantities: CartQuantities) {
  try {
    localStorage.setItem(CART_QUANTITIES_STORAGE_KEY, JSON.stringify(quantities))
  } catch {
    // Keep quantities usable in memory if browser storage is unavailable.
  }
}

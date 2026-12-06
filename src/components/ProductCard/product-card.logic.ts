import { PRODUCT_CURRENCY, PRODUCT_CURRENCY_LOCALE } from './product-card.constants'

export function formatProductPrice(price: number) {
  return new Intl.NumberFormat(PRODUCT_CURRENCY_LOCALE, {
    style: 'currency',
    currency: PRODUCT_CURRENCY,
  }).format(price)
}

export function hasProductDiscount(discount?: number) {
  return discount !== undefined && discount > 0
}

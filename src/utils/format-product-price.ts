const PRODUCT_CURRENCY = 'EUR'
const PRODUCT_CURRENCY_LOCALE = 'en-IE'

export function formatProductPrice(price: number) {
  return new Intl.NumberFormat(PRODUCT_CURRENCY_LOCALE, {
    style: 'currency',
    currency: PRODUCT_CURRENCY,
  }).format(price)
}

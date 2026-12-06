import { formatProductPrice } from '../../components/ProductCard/product-card.logic'
import type { CartProduct } from '../../service/products'

export function getCartTotal(products: CartProduct[]) {
  const totalCents = products.reduce(
    (total, product) => total + Math.round(product.discountedPrice * 100),
    0,
  )
  return totalCents / 100
}

export { formatProductPrice }

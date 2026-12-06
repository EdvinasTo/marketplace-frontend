import type { ProductDetails } from '../../service/products'
import { formatProductPrice, hasProductDiscount } from '../../components/ProductCard/product-card.logic'

export function getProductOffer(product: ProductDetails) {
  return {
    hasDiscount: hasProductDiscount(product.discount),
    currentPrice: formatProductPrice(
      hasProductDiscount(product.discount) ? product.discountedPrice : product.price,
    ),
    originalPrice: formatProductPrice(product.price),
  }
}

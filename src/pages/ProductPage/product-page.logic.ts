import type { ProductDetails } from '../../service/products'
import { hasProductDiscount } from '../../components/ProductCard/product-card.logic'
import { formatProductPrice } from '../../utils/format-product-price'

export function getProductOffer(product: ProductDetails) {
  return {
    hasDiscount: hasProductDiscount(product.discount),
    currentPrice: formatProductPrice(
      hasProductDiscount(product.discount) ? product.discountedPrice : product.price,
    ),
    originalPrice: formatProductPrice(product.price),
  }
}

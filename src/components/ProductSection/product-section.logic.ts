import { fetchShowcaseProducts, type ProductShowcaseKind } from '../../service/products'
import { PRODUCT_SECTION_CONFIG } from './product-section.constants'

export { fetchShowcaseProducts, type ProductShowcaseKind }

export function getProductSectionConfig(kind: ProductShowcaseKind) {
  return PRODUCT_SECTION_CONFIG[kind]
}

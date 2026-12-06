import type { ProductShowcaseKind } from '../../service/products'

export const PRODUCT_SECTION_CONFIG: Record<
  ProductShowcaseKind,
  { title: string; className: 'popular' | 'deals' }
> = {
  popular: { title: 'Most popular', className: 'popular' },
  deals: { title: 'Best deals', className: 'deals' },
}

export const PRODUCT_SECTION_ERROR = 'Products could not be loaded right now.'
export const PRODUCT_SECTION_EMPTY = 'No products available yet.'

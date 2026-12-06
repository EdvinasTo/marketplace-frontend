import api from './api'

export interface CatalogItem {
  id: string
  name: string
}

export interface Product {
  id: string
  name: string
  imageUrl: string
  type: string
  price: number
  discountedPrice: number
  discount?: number
  categories?: CatalogItem[]
  regions?: CatalogItem[]
  platforms: CatalogItem[]
}

export interface ProductDetails extends Product {
  categories: CatalogItem[]
  regions: CatalogItem[]
}

interface ProductPageResponse {
  items: Product[]
  page: number
  limit: number
  total: number
  totalPages: number
}

export type ProductShowcaseKind = 'popular' | 'deals'

export async function fetchShowcaseProducts(kind: ProductShowcaseKind, signal?: AbortSignal) {
  const params = kind === 'popular'
    ? { bestsellers: true, limit: 5 }
    : { deals: true, limit: 5 }
  const { data } = await api.get<ProductPageResponse>('/products', { params, signal })
  return data.items
}

export async function fetchProductById(id: string, signal?: AbortSignal) {
  const { data } = await api.get<ProductDetails>(`/products/${encodeURIComponent(id)}`, { signal })
  return data
}

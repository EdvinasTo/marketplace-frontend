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
  platforms?: CatalogItem[]
}

export interface ProductDetails extends Product {
  categories: CatalogItem[]
  regions: CatalogItem[]
  platforms: CatalogItem[]
}

export interface CartProduct {
  id: string
  imageUrl: string
  discountedPrice: number
  title: string
}

interface ProductPageResponse {
  items: Product[]
  page: number
  limit: number
  total: number
  totalPages: number
}

interface CartProductsResponse {
  items: CartProduct[]
}

export interface ProductListQuery {
  page: number
  search?: string
  categories: string[]
  regions: string[]
  platforms: string[]
  sort: 'name' | 'price' | 'buyCount'
  direction: 'asc' | 'desc'
}

export type ProductShowcaseKind = 'popular' | 'deals'

export async function fetchShowcaseProducts(kind: ProductShowcaseKind, signal?: AbortSignal) {
  const params = kind === 'popular'
    ? { bestsellers: true, limit: 5 }
    : { deals: true, limit: 5 }
  const { data } = await api.get<ProductPageResponse>('/products', { params, signal })
  return data.items
}

export async function searchProducts(search: string, signal?: AbortSignal) {
  const { data } = await api.get<ProductPageResponse>('/products', {
    params: { search, page: 1, limit: 5, sort: 'name', direction: 'asc' },
    signal,
  })
  return data.items
}

export async function fetchStoreProducts(query: ProductListQuery, signal?: AbortSignal) {
  const params = new URLSearchParams({
    page: String(query.page),
    limit: '20',
    sort: query.sort,
    direction: query.direction,
  })
  if (query.search) params.set('search', query.search)
  query.categories.forEach((id) => params.append('categories', id))
  query.regions.forEach((id) => params.append('regions', id))
  query.platforms.forEach((id) => params.append('platforms', id))

  const { data } = await api.get<ProductPageResponse>('/products', { params, signal })
  return data
}

export async function fetchProductById(id: string, signal?: AbortSignal) {
  const { data } = await api.get<ProductDetails>(`/products/${encodeURIComponent(id)}`, { signal })
  return data
}

export async function fetchCartProducts(ids: string[], signal?: AbortSignal) {
  if (ids.length === 0) return []

  const params = new URLSearchParams()
  ids.forEach((id) => params.append('ids', id))
  const { data } = await api.get<CartProductsResponse>('/products/cart', { params, signal })
  return data.items
}

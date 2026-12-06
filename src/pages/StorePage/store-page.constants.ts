import type { ProductListQuery } from '../../service/products'

export type StoreFilterKey = 'categories' | 'regions' | 'platforms'

export interface SortOption {
  id: string
  label: string
  sort: ProductListQuery['sort']
  direction: ProductListQuery['direction']
}

export const STORE_FILTER_GROUPS: { key: StoreFilterKey; label: string }[] = [
  { key: 'categories', label: 'Categories' },
  { key: 'regions', label: 'Regions' },
  { key: 'platforms', label: 'Platforms' },
]

export const STORE_SORT_OPTIONS: SortOption[] = [
  { id: 'name-asc', label: 'Name: A to Z', sort: 'name', direction: 'asc' },
  { id: 'name-desc', label: 'Name: Z to A', sort: 'name', direction: 'desc' },
  { id: 'price-asc', label: 'Price: Low to high', sort: 'price', direction: 'asc' },
  { id: 'price-desc', label: 'Price: High to low', sort: 'price', direction: 'desc' },
  { id: 'buyCount-desc', label: 'Most bought', sort: 'buyCount', direction: 'desc' },
  { id: 'buyCount-asc', label: 'Least bought', sort: 'buyCount', direction: 'asc' },
]

export const STORE_PAGE_SIZE = 20
export const STORE_PRODUCTS_LOAD_ERROR = 'Products could not be loaded.'
export const STORE_CATALOG_LOAD_ERROR = 'Some filters could not be loaded.'

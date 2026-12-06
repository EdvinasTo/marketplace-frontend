import api from './api'
import type { CatalogItem } from './products'

export interface Catalogs {
  categories: CatalogItem[]
  regions: CatalogItem[]
  platforms: CatalogItem[]
}

export async function fetchCatalogs(signal?: AbortSignal): Promise<Catalogs> {
  const [categories, regions, platforms] = await Promise.all([
    api.get<CatalogItem[]>('/categories', { signal }),
    api.get<CatalogItem[]>('/regions', { signal }),
    api.get<CatalogItem[]>('/platforms', { signal }),
  ])

  return {
    categories: categories.data,
    regions: regions.data,
    platforms: platforms.data,
  }
}

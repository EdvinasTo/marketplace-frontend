import { useEffect, useMemo, useState } from 'react'
import { CircularProgress, IconButton, Menu, MenuItem, Pagination } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import SortIcon from '@mui/icons-material/Sort'
import { useSearchParams } from 'react-router-dom'
import BrandLogo from '../../components/BrandLogo/brand-logo'
import ProductCard from '../../components/ProductCard/product-card'
import StoreFilterDropdown from '../../components/StoreFilterDropdown/store-filter-dropdown'
import { fetchCatalogs, type Catalogs } from '../../service/catalog'
import { fetchStoreProducts, type Product } from '../../service/products'
import {
  STORE_CATALOG_LOAD_ERROR,
  STORE_FILTER_GROUPS,
  STORE_PRODUCTS_LOAD_ERROR,
  STORE_SORT_OPTIONS,
} from './store-page.constants'
import {
  getActiveFilters,
  getCatalogItems,
  getInitialFilters,
  getSortOption,
  getStoreQuery,
  toggleFilter,
  type SelectedFilters,
  type StoreFilterKey,
} from './store-page.logic'
import styles from './store-page.module.scss'

function StorePage() {
  const [searchParams] = useSearchParams()
  const search = searchParams.get('search')?.trim() ?? ''
  const [catalogs, setCatalogs] = useState<Catalogs>({ categories: [], regions: [], platforms: [] })
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>(getInitialFilters)
  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [page, setPage] = useState(1)
  const [sortId, setSortId] = useState('name-asc')
  const [productsLoading, setProductsLoading] = useState(true)
  const [catalogsError, setCatalogsError] = useState(false)
  const [productsError, setProductsError] = useState(false)
  const [sortAnchor, setSortAnchor] = useState<HTMLElement | null>(null)
  const activeFilters = useMemo(
    () => getActiveFilters(selectedFilters, catalogs),
    [selectedFilters, catalogs],
  )
  const sortOption = getSortOption(sortId, STORE_SORT_OPTIONS)

  useEffect(() => {
    const controller = new AbortController()
    fetchCatalogs(controller.signal)
      .then(setCatalogs)
      .catch(() => {
        if (!controller.signal.aborted) setCatalogsError(true)
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    setProductsLoading(true)
    setProductsError(false)
    fetchStoreProducts(getStoreQuery(page, selectedFilters, sortOption, search), controller.signal)
      .then((result) => {
        setProducts(result.items)
        setTotal(result.total)
        setTotalPages(Math.max(result.totalPages, 1))
      })
      .catch(() => {
        if (!controller.signal.aborted) setProductsError(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setProductsLoading(false)
      })
    return () => controller.abort()
  }, [page, selectedFilters, sortOption, search])

  const handleFilterChange = (key: StoreFilterKey, id: string) => {
    setSelectedFilters((current) => ({ ...current, [key]: toggleFilter(current[key], id) }))
    setPage(1)
  }

  const removeFilter = (key: StoreFilterKey, id: string) => {
    setSelectedFilters((current) => ({
      ...current,
      [key]: current[key].filter((value) => value !== id),
    }))
    setPage(1)
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <BrandLogo />
        <h1 className={styles.title}>Store</h1>
      </header>

      <div className={styles.storeLayout}>
        <aside className={styles.sidebar} aria-label="Product filters">
          {catalogsError && <p className={styles.catalogError}>{STORE_CATALOG_LOAD_ERROR}</p>}
          {STORE_FILTER_GROUPS.map(({ key, label }) => (
            <StoreFilterDropdown
              key={key}
              label={label}
              items={getCatalogItems(catalogs, key)}
              selectedIds={selectedFilters[key]}
              onToggle={(id) => handleFilterChange(key, id)}
            />
          ))}
        </aside>

        <section className={styles.results} aria-label="Products">
          {activeFilters.length > 0 && (
            <div className={styles.activeFilters} aria-label="Selected filters">
              {activeFilters.map((filter) => (
                <span className={styles.filterChip} key={`${filter.key}-${filter.id}`}>
                  {filter.name}
                  <IconButton
                    size="small"
                    aria-label={`Remove ${filter.groupName} filter ${filter.name}`}
                    onClick={() => removeFilter(filter.key, filter.id)}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </span>
              ))}
            </div>
          )}

          <div className={styles.toolbar}>
            <p className={styles.count}>{total} products</p>
            <div className={styles.sortControl}>
              <IconButton
                className={styles.sortButton}
                aria-label="Sort products"
                aria-haspopup="menu"
                aria-expanded={Boolean(sortAnchor)}
                onClick={(event) => setSortAnchor(event.currentTarget)}
              >
                <SortIcon />
              </IconButton>
              <span className={styles.sortLabel}>{sortOption.label}</span>
              <Menu anchorEl={sortAnchor} open={Boolean(sortAnchor)} onClose={() => setSortAnchor(null)}>
                {STORE_SORT_OPTIONS.map((option) => (
                  <MenuItem
                    key={option.id}
                    selected={option.id === sortId}
                    onClick={() => {
                      setSortId(option.id)
                      setPage(1)
                      setSortAnchor(null)
                    }}
                  >
                    {option.label}
                  </MenuItem>
                ))}
              </Menu>
            </div>
          </div>

          {productsLoading ? (
            <div className={styles.loading} role="status" aria-label="Loading products">
              <CircularProgress size={42} sx={{ color: 'var(--action-color)' }} />
            </div>
          ) : productsError ? (
            <p className={styles.message} role="alert">{STORE_PRODUCTS_LOAD_ERROR}</p>
          ) : products.length === 0 ? (
            <p className={styles.message}>No products match these filters.</p>
          ) : (
            <div className={styles.products}>
              {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          )}

          {!productsLoading && !productsError && totalPages > 1 && (
            <div className={styles.pagination}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={(_, nextPage) => setPage(nextPage)}
                sx={{
                  '& .MuiPaginationItem-root': { color: '#fff' },
                  '& .MuiPaginationItem-root.Mui-selected': {
                    color: 'var(--page-background)',
                    backgroundColor: 'var(--action-color)',
                  },
                }}
              />
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default StorePage

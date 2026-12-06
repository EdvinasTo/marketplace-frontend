import { useEffect, useState } from 'react'
import { searchProducts, type Product } from '../../service/products'
import { SEARCH_BAR_DEBOUNCE_MS } from './search-bar.constants'

export function useSearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const search = query.trim()
    if (!search) {
      setResults([])
      setIsLoading(false)
      return
    }

    setResults([])
    setIsLoading(true)
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => {
      searchProducts(search, controller.signal)
        .then(setResults)
        .catch(() => {
          if (!controller.signal.aborted) setResults([])
        })
        .finally(() => {
          if (!controller.signal.aborted) setIsLoading(false)
        })
    }, SEARCH_BAR_DEBOUNCE_MS)

    return () => {
      window.clearTimeout(timeoutId)
      controller.abort()
    }
  }, [query])

  return { query, setQuery, results, isLoading }
}

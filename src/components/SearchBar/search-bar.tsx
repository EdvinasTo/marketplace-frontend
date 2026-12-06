import { useState } from 'react'
import { CircularProgress } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { SEARCH_BAR_NO_RESULTS, SEARCH_BAR_PLACEHOLDER } from './search-bar.constants'
import { useSearchBar } from './search-bar.logic'
import styles from './search-bar.module.scss'

interface SearchBarProps {
  onProductSelect: (productId: string) => void
  onSubmitSearch: (query: string) => void
}

function SearchBar({ onProductSelect, onSubmitSearch }: SearchBarProps) {
  const { query, setQuery, results, isLoading } = useSearchBar()
  const [isFocused, setIsFocused] = useState(false)
  const searchOpen = isFocused && Boolean(query.trim())

  const submitSearch = () => {
    const search = query.trim()
    if (search) onSubmitSearch(search)
    setIsFocused(false)
  }

  const selectProduct = (productId: string) => {
    setQuery('')
    setIsFocused(false)
    onProductSelect(productId)
  }

  return (
    <div className={styles.wrap}>
      <form
        className={styles.search}
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          submitSearch()
        }}
      >
        <SearchIcon className={styles.searchIcon} aria-hidden="true" />
        <input
          aria-label={SEARCH_BAR_PLACEHOLDER}
          autoComplete="off"
          placeholder={SEARCH_BAR_PLACEHOLDER}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => window.setTimeout(() => setIsFocused(false), 120)}
        />
        {isLoading && <CircularProgress size={19} aria-label="Searching products" />}
      </form>
      {searchOpen && (
        <div className={styles.suggestions} role="listbox" aria-label="Product search results">
          {isLoading ? (
            <div className={styles.searchStatus}>Searching…</div>
          ) : results.length > 0 ? (
            <>
              {results.map((product) => (
                <button
                  className={styles.result}
                  key={product.id}
                  type="button"
                  role="option"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => selectProduct(product.id)}
                >
                  <img src={product.imageUrl} alt="" />
                  <span>{product.name}</span>
                </button>
              ))}
              <button
                className={styles.viewAll}
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={submitSearch}
              >
                View all results
              </button>
            </>
          ) : (
            <div className={styles.searchStatus}>{SEARCH_BAR_NO_RESULTS}</div>
          )}
        </div>
      )}
    </div>
  )
}

export default SearchBar

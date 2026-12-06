import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CircularProgress } from '@mui/material'
import Button from '../Button/button'
import ProductCard from '../ProductCard/product-card'
import type { Product } from '../../service/products'
import {
  fetchShowcaseProducts,
  getProductSectionConfig,
  type ProductShowcaseKind,
} from './product-section.logic'
import { PRODUCT_SECTION_EMPTY, PRODUCT_SECTION_ERROR } from './product-section.constants'
import styles from './product-section.module.scss'

interface ProductSectionProps {
  kind: ProductShowcaseKind
}

function ProductSection({ kind }: ProductSectionProps) {
  const navigate = useNavigate()
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const config = getProductSectionConfig(kind)

  useEffect(() => {
    const controller = new AbortController()

    fetchShowcaseProducts(kind, controller.signal)
      .then((result) => setProducts(result.slice(0, 5)))
      .catch(() => {
        if (!controller.signal.aborted) setHasError(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => controller.abort()
  }, [kind])

  return (
    <section className={`${styles.section} ${styles[config.className]}`}>
      <h2 className={styles.title}>{config.title}</h2>
      {isLoading ? (
        <div className={styles.message} role="status" aria-label="Loading products">
          <CircularProgress size={40} sx={{ color: 'var(--action-color)' }} />
        </div>
      ) : hasError ? (
        <p className={styles.message} role="status">{PRODUCT_SECTION_ERROR}</p>
      ) : products.length === 0 ? (
        <p className={styles.message}>{PRODUCT_SECTION_EMPTY}</p>
      ) : (
        <div className={styles.products}>
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
      {!isLoading && !hasError && products.length > 0 && (
        <div className={styles.footer}>
          <Button variant="outline" onClick={() => navigate('/store')}>Check everything</Button>
        </div>
      )}
    </section>
  )
}

export default ProductSection

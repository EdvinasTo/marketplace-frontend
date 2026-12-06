import { useEffect, useState } from 'react'
import { CircularProgress } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../../components/Button/button'
import { useCart } from '../../components/CartProvider/cart-provider'
import CheckoutDialog from '../../components/CheckoutDialog/checkout-dialog'
import { getCurrentUser } from '../../service/auth'
import type { CatalogItem, ProductDetails } from '../../service/products'
import { fetchProductById } from '../../service/products'
import { getProductOffer } from './product-page.logic'
import { PRODUCT_PAGE_LOAD_ERROR, PRODUCT_PAGE_LOADING_LABEL } from './product-page.constants'
import styles from './product-page.module.scss'
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined'

interface CatalogGroupProps {
  title: string
  items: CatalogItem[]
}

function CatalogGroup({ title, items }: CatalogGroupProps) {
  return (
    <div className={styles.catalogGroup}>
      <h2 className={styles.catalogTitle}>{title}</h2>
      <div className={styles.catalogItems}>
        {items?.length > 0 ? items.map((item) => (
          <span className={styles.catalogItem} key={item.id}>{item.name}</span>
        )) : <span className={styles.catalogFallback}>None listed</span>}
      </div>
    </div>
  )
}

function ProductPage() {
  const { addProduct } = useCart()
  const navigate = useNavigate()
  const { id } = useParams()
  const [product, setProduct] = useState<ProductDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)

  const handlePurchase = () => {
    if (!getCurrentUser()) {
      setIsAuthDialogOpen(true)
      return
    }
    if (!product) return
    addProduct(product.id, false)
    navigate('/cart')
  }

  useEffect(() => {
    if (!id) return

    const controller = new AbortController()
    fetchProductById(id, controller.signal)
      .then(setProduct)
      .catch(() => {
        if (!controller.signal.aborted) setHasError(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => controller.abort()
  }, [id])

  if (isLoading && id) {
    return (
      <main className={styles.statePage} role="status" aria-label={PRODUCT_PAGE_LOADING_LABEL}>
        <CircularProgress size={42} sx={{ color: 'var(--action-color)' }} />
      </main>
    )
  }

  if (!id || hasError || !product) {
    return <main className={styles.statePage}>{PRODUCT_PAGE_LOAD_ERROR}</main>
  }

  const offer = getProductOffer(product)

  return (
    <main className={styles.page}>
      <div className={styles.productLayout}>
        <section className={styles.productOverview}>
          <div className={styles.imageFrame}>
            <img className={styles.image} src={product.imageUrl} alt={product.name} />
          </div>
          <div className={styles.productInfo}>
            <h1 className={styles.title}>{product.name}</h1>
            <p className={styles.type}>{product.type}</p>
            <div className={styles.catalogDetails}>
              <CatalogGroup title="Platforms" items={product.platforms} />
              <CatalogGroup title="Regions" items={product.regions} />
              <CatalogGroup title="Categories" items={product.categories} />
            </div>
          </div>
        </section>
        <aside className={styles.offerPanel} aria-label="Purchase offer">
          <p className={styles.offersLabel}>OFFERS</p>
          {offer.hasDiscount && (
            <div className={styles.originalPriceRow}>
              <span className={styles.originalPrice}>{offer.originalPrice}</span>
              <span className={styles.discount}>-{product.discount}%</span>
            </div>
          )}
          <p className={styles.price}>{offer.currentPrice}</p>
          <div className={styles.actions}>
            <Button className={styles.purchaseButton} onClick={handlePurchase}>Purchase</Button>
            <Button
              variant="outline"
              className={styles.cartButton}
              aria-label="Add to cart"
              onClick={() => addProduct(product.id)}
            >
              <span>+</span>
              <ShoppingCartOutlined />
            </Button>
          </div>
        </aside>
      </div>
      <CheckoutDialog
        open={isAuthDialogOpen}
        mode="authentication-required"
        onClose={() => setIsAuthDialogOpen(false)}
      />
    </main>
  )
}

export default ProductPage

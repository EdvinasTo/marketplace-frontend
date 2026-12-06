import { useEffect, useMemo, useState } from 'react'
import { CircularProgress } from '@mui/material'
import Button from '../../components/Button/button'
import CartCard from '../../components/CartCard/cart-card'
import { useCart } from '../../components/CartProvider/cart-provider'
import { fetchCartProducts, type CartProduct } from '../../service/products'
import {
  CART_PAGE_EMPTY_MESSAGE,
  CART_PAGE_LOAD_ERROR,
  CART_PAGE_TITLE,
} from './cart-page.constants'
import { formatProductPrice, getCartTotal } from './cart-page.logic'
import styles from './cart-page.module.scss'

function CartPage() {
  const { productIds, quantities, productCount, removeProduct, incrementProduct, decrementProduct } = useCart()
  const [products, setProducts] = useState<CartProduct[]>([])
  const [isLoading, setIsLoading] = useState(productIds.length > 0)
  const [hasError, setHasError] = useState(false)
  const total = useMemo(() => getCartTotal(products, quantities), [products, quantities])

  useEffect(() => {
    if (productIds.length === 0) {
      setProducts([])
      setIsLoading(false)
      setHasError(false)
      return
    }

    const controller = new AbortController()
    setIsLoading(true)
    setHasError(false)
    fetchCartProducts(productIds, controller.signal)
      .then((items) => {
        setProducts(items)
        const foundIds = new Set(items.map((item) => item.id))
        productIds.filter((id) => !foundIds.has(id)).forEach(removeProduct)
      })
      .catch(() => {
        if (!controller.signal.aborted) setHasError(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => controller.abort()
  }, [productIds, removeProduct])

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>{CART_PAGE_TITLE}</h1>
      {isLoading ? (
        <div className={styles.loading} role="status" aria-label="Loading cart">
          <CircularProgress size={42} sx={{ color: 'var(--action-color)' }} />
        </div>
      ) : hasError ? (
        <p className={styles.emptyState} role="alert">{CART_PAGE_LOAD_ERROR}</p>
      ) : products.length === 0 ? (
        <p className={styles.emptyState}>{CART_PAGE_EMPTY_MESSAGE}</p>
      ) : (
        <div className={styles.layout}>
          <section className={styles.items} aria-label="Cart products">
            {products.map((product) => (
              <CartCard
                key={product.id}
                product={product}
                quantity={quantities[product.id] ?? 1}
                onRemove={removeProduct}
                onIncrease={incrementProduct}
                onDecrease={decrementProduct}
              />
            ))}
          </section>
          <aside className={styles.checkout} aria-label="Checkout summary">
            <h2 className={styles.checkoutTitle}>Checkout</h2>
            <p className={styles.productCount}>
              Products <span>{productCount}</span>
            </p>
            <p className={styles.total}>
              Total <strong>{formatProductPrice(total)}</strong>
            </p>
            <Button className={styles.checkoutButton} disabled={products.length === 0}>
              Proceed to checkout
            </Button>
          </aside>
        </div>
      )}
    </main>
  )
}

export default CartPage

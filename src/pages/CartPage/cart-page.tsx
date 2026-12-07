import { useCallback, useEffect, useMemo, useState } from 'react'
import { CircularProgress } from '@mui/material'
import Button from '../../components/Button/button'
import CartCard from '../../components/CartCard/cart-card'
import { useCart } from '../../components/CartProvider/cart-provider'
import CheckoutDialog from '../../components/CheckoutDialog/checkout-dialog'
import SharedSnackbar from '../../components/SharedSnackbar/SharedSnackbar'
import { getCurrentUser } from '../../service/auth'
import { submitCheckout } from '../../service/checkout'
import { fetchCartProducts, type CartProduct } from '../../service/products'
import {
  CART_PAGE_EMPTY_MESSAGE,
  CART_PAGE_LOAD_ERROR,
  CART_PAGE_TITLE,
} from './cart-page.constants'
import { getCartTotal } from './cart-page.logic'
import { formatProductPrice } from '../../utils/format-product-price'
import styles from './cart-page.module.scss'

function CartPage() {
  const { productIds, quantities, productCount, removeProduct, incrementProduct, decrementProduct, clearCart } = useCart()
  const [products, setProducts] = useState<CartProduct[]>([])
  const [isLoading, setIsLoading] = useState(productIds.length > 0)
  const [hasError, setHasError] = useState(false)
  const [dialogMode, setDialogMode] = useState<'authentication-required' | 'payment-simulation' | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' })
  const total = useMemo(() => getCartTotal(products, quantities), [products, quantities])

  const handleCheckout = useCallback(() => {
    setDialogMode(getCurrentUser() ? 'payment-simulation' : 'authentication-required')
  }, [])

  const handlePaymentChoice = useCallback(async (isSuccessful: boolean) => {
    if (isSubmitting) return
    setIsSubmitting(true)
    let checkoutCompleted = false
    try {
      await submitCheckout(productIds.map((productId) => ({
        productId,
        quantity: quantities[productId] ?? 1,
      })), isSuccessful)
      checkoutCompleted = true
      setSnackbar({ open: true, message: 'Purchase completed successfully.', severity: 'success' })
    } catch (error: unknown) {
      setSnackbar({
        open: true,
        message: error instanceof Error ? error.message : 'Checkout could not be completed.',
        severity: 'error',
      })
    } finally {
      if (checkoutCompleted && isSuccessful) {
        // A successful checkout consumes the cart; failed simulations leave it intact.
        clearCart()
      }
      setDialogMode(null)
      setIsSubmitting(false)
    }
  }, [clearCart, isSubmitting, productIds, quantities])

  const closeSnackbar = useCallback(() => setSnackbar((current) => ({ ...current, open: false })), [])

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
            <Button className={styles.checkoutButton} disabled={isLoading || products.length === 0} onClick={handleCheckout}>
              Proceed to checkout
            </Button>
          </aside>
        </div>
      )}
      <CheckoutDialog
        open={dialogMode !== null}
        mode={dialogMode ?? 'payment-simulation'}
        isSubmitting={isSubmitting}
        onClose={() => setDialogMode(null)}
        onPaymentChoice={handlePaymentChoice}
      />
      <SharedSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={closeSnackbar}
        onExited={() => setSnackbar((current) => ({ ...current, message: '' }))}
      />
    </main>
  )
}

export default CartPage

import { useEffect, useState } from 'react'
import { CircularProgress } from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import OrderItems from '../../components/OrderItems/order-items'
import OrderSummary from '../../components/OrderSummary/order-summary'
import PaymentAttempts from '../../components/PaymentAttempts/payment-attempts'
import { fetchOrderDetails, type OrderDetails } from '../../service/orders'
import { getOrderDetailsPageState } from './order-details-page.logic'
import { ORDER_DETAILS_BACK, ORDER_DETAILS_ERROR, ORDER_DETAILS_TITLE } from './order-details-page.constants'
import styles from './order-details-page.module.scss'

function OrderDetailsPage() {
  const { id } = useParams()
  const [order, setOrder] = useState<OrderDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (!id) {
      setHasError(true)
      setIsLoading(false)
      return
    }
    const controller = new AbortController()
    fetchOrderDetails(id, controller.signal)
      .then(setOrder)
      .catch(() => {
        if (!controller.signal.aborted) setHasError(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })
    return () => controller.abort()
  }, [id])

  const viewState = getOrderDetailsPageState(isLoading, hasError, order)

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <Link className={styles.backLink} to="/orders">{ORDER_DETAILS_BACK}</Link>
        <h1 className={styles.title}>{ORDER_DETAILS_TITLE}</h1>
        {viewState === 'loading' ? (
          <div className={styles.state} role="status" aria-label="Loading order details">
            <CircularProgress size={42} sx={{ color: 'var(--action-color)' }} />
          </div>
        ) : viewState === 'error' || !order ? (
          <p className={`${styles.state} ${styles.error}`} role="alert">{ORDER_DETAILS_ERROR}</p>
        ) : (
          <>
            <OrderSummary order={order} />
            <OrderItems items={order.orderItems} />
            <PaymentAttempts payments={order.payments} />
          </>
        )}
      </div>
    </main>
  )
}

export default OrderDetailsPage

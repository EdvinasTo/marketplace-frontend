import { useEffect, useState } from 'react'
import { CircularProgress } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import OrdersTable from '../../components/OrdersTable/orders-table'
import { fetchOrders, type OrderSummary } from '../../service/orders'
import { getOrdersPageState } from './orders-page.logic'
import { ORDERS_PAGE_EMPTY, ORDERS_PAGE_ERROR, ORDERS_PAGE_TITLE } from './orders-page.constants'
import styles from './orders-page.module.scss'

function OrdersPage() {
  const navigate = useNavigate()
  const [orders, setOrders] = useState<OrderSummary[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    fetchOrders(controller.signal)
      .then(setOrders)
      .catch(() => {
        if (!controller.signal.aborted) setHasError(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })
    return () => controller.abort()
  }, [])

  const viewState = getOrdersPageState(isLoading, hasError, orders.length)

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <h1 className={styles.title}>{ORDERS_PAGE_TITLE}</h1>
        {viewState === 'loading' ? (
          <div className={styles.state} role="status" aria-label="Loading orders">
            <CircularProgress size={42} sx={{ color: 'var(--action-color)' }} />
          </div>
        ) : viewState === 'error' ? (
          <p className={`${styles.state} ${styles.error}`} role="alert">{ORDERS_PAGE_ERROR}</p>
        ) : viewState === 'empty' ? (
          <p className={styles.state}>{ORDERS_PAGE_EMPTY}</p>
        ) : (
          <OrdersTable orders={orders} onViewDetails={(orderId) => navigate(`/orders/${orderId}`)} />
        )}
      </div>
    </main>
  )
}

export default OrdersPage

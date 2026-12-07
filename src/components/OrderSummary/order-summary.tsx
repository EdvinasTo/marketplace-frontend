import type { OrderDetails } from '../../service/orders'
import { ORDER_SUMMARY_DATE_LABEL, ORDER_SUMMARY_LABEL, ORDER_SUMMARY_STATUS_LABEL, ORDER_SUMMARY_TOTAL_LABEL } from './order-summary.constants'
import { formatProductPrice } from '../../utils/format-product-price'
import styles from './order-summary.module.scss'

interface OrderSummaryProps {
  order: Pick<OrderDetails, 'created_at' | 'status' | 'totalAmount'>
}

function OrderSummary({ order }: OrderSummaryProps) {
  return (
    <section className={styles.summary} aria-label={ORDER_SUMMARY_LABEL}>
      <p>{ORDER_SUMMARY_DATE_LABEL}<strong>{order.created_at}</strong></p>
      <p>{ORDER_SUMMARY_STATUS_LABEL}<strong>{order.status}</strong></p>
      <p>{ORDER_SUMMARY_TOTAL_LABEL}<strong>{formatProductPrice(order.totalAmount)}</strong></p>
    </section>
  )
}

export default OrderSummary

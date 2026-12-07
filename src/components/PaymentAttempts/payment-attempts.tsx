import type { OrderPayment } from '../../service/orders'
import { PAYMENT_ATTEMPTS_EMPTY, PAYMENT_ATTEMPTS_TITLE } from './payment-attempts.constants'
import styles from './payment-attempts.module.scss'

interface PaymentAttemptsProps {
  payments: OrderPayment[]
}

function PaymentAttempts({ payments }: PaymentAttemptsProps) {
  return (
    <section className={styles.section} aria-labelledby="order-payments-title">
      <h2 className={styles.title} id="order-payments-title">{PAYMENT_ATTEMPTS_TITLE}</h2>
      {payments.length === 0 ? <p>{PAYMENT_ATTEMPTS_EMPTY}</p> : (
        <ul className={styles.list}>
          {payments.map((payment, index) => (
            <li className={styles.row} key={`${payment.createdAt}-${index}`}>
              <span>{payment.createdAt}</span>
              <strong>{payment.status}</strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default PaymentAttempts

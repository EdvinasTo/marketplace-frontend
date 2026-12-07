import type { OrderItemDetails } from '../../service/orders'
import {
  ORDER_ITEMS_EMPTY,
  ORDER_ITEMS_KEYS_EMPTY,
  ORDER_ITEMS_KEYS_LABEL,
  ORDER_ITEMS_QUANTITY_LABEL,
  ORDER_ITEMS_TITLE,
  ORDER_ITEMS_UNIT_PRICE_LABEL,
} from './order-items.constants'
import { formatProductPrice } from '../../utils/format-product-price'
import styles from './order-items.module.scss'

interface OrderItemsProps {
  items: OrderItemDetails[]
}

function OrderItems({ items }: OrderItemsProps) {
  return (
    <section className={styles.section} aria-labelledby="order-items-title">
      <h2 className={styles.title} id="order-items-title">{ORDER_ITEMS_TITLE}</h2>
      {items.length === 0 ? <p>{ORDER_ITEMS_EMPTY}</p> : (
        <ul className={styles.list}>
          {items.map((item, index) => (
            <li className={styles.row} key={`${item.title}-${index}`}>
              <strong>{item.title}</strong>
              <span>{ORDER_ITEMS_QUANTITY_LABEL}: {item.quantity}</span>
              <span>{ORDER_ITEMS_UNIT_PRICE_LABEL}: {formatProductPrice(item.unitPrice)}</span>
              <span className={styles.keys}>
                {ORDER_ITEMS_KEYS_LABEL}: {item.digitalKeys.length > 0 ? item.digitalKeys.join(', ') : ORDER_ITEMS_KEYS_EMPTY}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default OrderItems

import IconButton from '@mui/material/IconButton'
import DeleteOutline from '@mui/icons-material/DeleteOutlined'
import Remove from '@mui/icons-material/Remove'
import Add from '@mui/icons-material/Add'
import type { CartProduct } from '../../service/products'
import { CART_CARD_DECREASE_LABEL, CART_CARD_INCREASE_LABEL, CART_CARD_REMOVE_LABEL } from './cart-card.constants'
import { formatProductPrice } from '../../utils/format-product-price'
import styles from './cart-card.module.scss'

interface CartCardProps {
  product: CartProduct
  quantity: number
  onRemove: (productId: string) => void
  onIncrease: (productId: string) => void
  onDecrease: (productId: string) => void
}

function CartCard({ product, quantity, onRemove, onIncrease, onDecrease }: CartCardProps) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={product.imageUrl} alt={product.title} />
      <div className={styles.details}>
        <h2 className={styles.title}>{product.title}</h2>
        <div className={styles.purchaseDetails}>
          <div className={styles.quantity} aria-label={`Quantity: ${quantity}`}>
            <IconButton
              className={styles.quantityButton}
              aria-label={`${CART_CARD_DECREASE_LABEL}: ${product.title}`}
              disabled={quantity <= 1}
              onClick={() => onDecrease(product.id)}
            >
              <Remove fontSize="small" />
            </IconButton>
            <span className={styles.quantityValue}>{quantity}</span>
            <IconButton
              className={styles.quantityButton}
              aria-label={`${CART_CARD_INCREASE_LABEL}: ${product.title}`}
              onClick={() => onIncrease(product.id)}
            >
              <Add fontSize="small" />
            </IconButton>
          </div>
          <p className={styles.price}>{formatProductPrice(product.discountedPrice)}</p>
        </div>
      </div>
      <IconButton
        className={styles.remove}
        aria-label={`${CART_CARD_REMOVE_LABEL}: ${product.title}`}
        onClick={() => onRemove(product.id)}
      >
        <DeleteOutline />
      </IconButton>
    </article>
  )
}

export default CartCard

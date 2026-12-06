import IconButton from '@mui/material/IconButton'
import DeleteOutline from '@mui/icons-material/DeleteOutlined'
import type { CartProduct } from '../../service/products'
import { CART_CARD_REMOVE_LABEL } from './cart-card.constants'
import { formatProductPrice } from './cart-card.logic'
import styles from './cart-card.module.scss'

interface CartCardProps {
  product: CartProduct
  onRemove: (productId: string) => void
}

function CartCard({ product, onRemove }: CartCardProps) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={product.imageUrl} alt={product.title} />
      <div className={styles.details}>
        <h2 className={styles.title}>{product.title}</h2>
        <p className={styles.price}>{formatProductPrice(product.discountedPrice)}</p>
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

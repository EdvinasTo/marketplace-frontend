import type { Product } from '../../service/products'
import Button from '../Button/button'
import { formatProductPrice, hasProductDiscount } from './product-card.logic'
import styles from './product-card.module.scss'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  const discounted = hasProductDiscount(product.discount)

  return (
    <article className={styles.card}>
      <img className={styles.image} src={product.imageUrl} alt={product.name} />
      <div className={styles.details}>
        <h3 className={styles.title}>{product.name}</h3>
        {product.regions.length > 0 && (
          <p className={styles.regions}>{product.regions.map(({ name }) => name).join(' · ')}</p>
        )}
        {discounted && (
          <div className={styles.originalPriceRow}>
            <span className={styles.originalPrice}>{formatProductPrice(product.price)}</span>
            <span className={styles.discount}>-{product.discount}%</span>
          </div>
        )}
        <p className={`${styles.price} ${discounted ? styles.salePrice : ''}`}>
          {formatProductPrice(discounted ? product.discountedPrice : product.price)}
        </p>
      </div>
      <div className={styles.addToCart}>
        <Button>Add to cart</Button>
      </div>
    </article>
  )
}

export default ProductCard

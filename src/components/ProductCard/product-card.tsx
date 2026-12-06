import type { Product } from '../../service/products'
import { Link } from 'react-router-dom'
import Button from '../Button/button'
import { formatProductPrice, hasProductDiscount } from './product-card.logic'
import styles from './product-card.module.scss'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  const discounted = hasProductDiscount(product.discount)
  const regionNames = product.regions?.map(({ name }) => name).join(' · ')

  return (
    <article className={styles.card}>
      <Link className={styles.productLink} to={`/products/${product.id}`}>
        <img className={styles.image} src={product.imageUrl} alt={product.name} />
        <div className={styles.details}>
          <h3 className={styles.title}>{product.name}</h3>
          <p className={styles.regions}>{regionNames || '\u00a0'}</p>
          <div className={styles.originalPriceRow} aria-hidden={!discounted}>
            {discounted && (
              <>
                <span className={styles.originalPrice}>{formatProductPrice(product.price)}</span>
                <span className={styles.discount}>-{product.discount}%</span>
              </>
            )}
          </div>
          <p className={styles.price}>
            {formatProductPrice(discounted ? product.discountedPrice : product.price)}
          </p>
        </div>
      </Link>
      <div className={styles.addToCart}>
        <Button>Add to cart</Button>
      </div>
    </article>
  )
}

export default ProductCard

import type { Product } from '../../service/products'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../Button/button'
import { useCart } from '../CartProvider/cart-provider'
import { hasProductDiscount } from './product-card.logic'
import { formatProductPrice } from '../../utils/format-product-price'
import styles from './product-card.module.scss'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  const { addProduct, lastAddedProductId, dialogDismissalVersion } = useCart()
  const cardRef = useRef<HTMLElement>(null)
  const [isHoverDismissed, setIsHoverDismissed] = useState(false)
  const previousDismissalVersion = useRef(dialogDismissalVersion)
  const discounted = hasProductDiscount(product.discount)
  const regionNames = product.regions?.map(({ name }) => name).join(' · ')

  useEffect(() => {
    if (previousDismissalVersion.current === dialogDismissalVersion) return
    previousDismissalVersion.current = dialogDismissalVersion
    if (lastAddedProductId !== product.id) return

    setIsHoverDismissed(true)
    const focusedElement = document.activeElement
    if (focusedElement instanceof HTMLElement && cardRef.current?.contains(focusedElement)) {
      focusedElement.blur()
    }
  }, [dialogDismissalVersion, lastAddedProductId, product.id])

  return (
    <article
      ref={cardRef}
      className={`${styles.card} ${isHoverDismissed ? styles.hoverDismissed : ''}`}
      onMouseEnter={() => setIsHoverDismissed(false)}
      onMouseLeave={() => setIsHoverDismissed(false)}
    >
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
        <Button onClick={() => addProduct(product.id)}>Add to cart</Button>
      </div>
    </article>
  )
}

export default ProductCard

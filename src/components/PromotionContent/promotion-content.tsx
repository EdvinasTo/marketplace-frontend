import { useNavigate } from 'react-router-dom'
import Button from '../Button/button'
import type { PromotionDetails } from '../../service/promotions'
import { getPromotionOfferText, getPromotionStorePath } from './promotion-content.logic'
import styles from './promotion-content.module.scss'

interface PromotionContentProps {
  promotion: PromotionDetails
}

function PromotionContent({ promotion }: PromotionContentProps) {
  const navigate = useNavigate()
  const offerText = getPromotionOfferText(promotion.discount, promotion.discountCode)

  return (
    <article className={styles.promotion}>
      <section className={styles.content}>
        <div className={styles.copy}>
          <h1 className={styles.title}>{promotion.title}</h1>
          <p className={styles.subtitle}>{promotion.subtitle}</p>
          <p className={styles.description}>{promotion.description}</p>
          {promotion.additionalDescription && (
            <p className={styles.additionalDescription}>{promotion.additionalDescription}</p>
          )}
          {offerText && <p className={styles.offer}>{offerText}</p>}
        </div>
        <Button onClick={() => navigate(getPromotionStorePath(promotion.buttonUrl))}>
          {promotion.buttonText}
        </Button>
      </section>
      <div className={styles.imageFrame}>
        <img className={styles.image} src={promotion.imageUrl} alt={promotion.title} />
      </div>
    </article>
  )
}

export default PromotionContent

import { useEffect, useState } from 'react'
import { CircularProgress } from '@mui/material'
import { useParams } from 'react-router-dom'
import BrandLogo from '../../components/BrandLogo/brand-logo'
import Button from '../../components/Button/button'
import { fetchPromotionById, type PromotionDetails } from '../../service/promotions'
import { PROMOTION_PAGE_LOAD_ERROR } from './promotion-page.constants'
import { getPromotionOfferText } from './promotion-page.logic'
import styles from './promotion-page.module.scss'

function PromotionPage() {
  const { id } = useParams()
  const [promotion, setPromotion] = useState<PromotionDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (!id) return

    const controller = new AbortController()

    fetchPromotionById(id, controller.signal)
      .then(setPromotion)
      .catch(() => {
        if (!controller.signal.aborted) setHasError(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => controller.abort()
  }, [id])

  if (isLoading && id) {
    return (
      <main className={styles.statePage} role="status" aria-label="Loading promotion">
        <CircularProgress size={40} sx={{ color: 'var(--action-color)' }} />
      </main>
    )
  }

  if (!id || hasError || !promotion) {
    return (
      <main className={styles.statePage}>
        <p>{PROMOTION_PAGE_LOAD_ERROR}</p>
      </main>
    )
  }

  const offerText = getPromotionOfferText(promotion.discount, promotion.discountCode)

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <BrandLogo />
      </header>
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
          <Button disabled>{promotion.buttonText}</Button>
        </section>
        <div className={styles.imageFrame}>
          <img className={styles.image} src={promotion.imageUrl} alt={promotion.title} />
        </div>
      </article>
    </main>
  )
}

export default PromotionPage

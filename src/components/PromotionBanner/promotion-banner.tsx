import { useEffect, useState } from 'react'
import {
  fetchPromotions,
  getPanelWidth,
  getVisiblePromotions,
  type Promotion,
} from './promotion-banner.logic'
import styles from './promotion-banner.module.scss'

function PromotionBanner() {
  const [promotions, setPromotions] = useState<Promotion[]>([])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetchPromotions(controller.signal)
      .then((result) => {
        setPromotions(getVisiblePromotions(result))
        setSelectedIndex(0)
      })
      .catch(() => {
        if (!controller.signal.aborted) setHasError(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => controller.abort()
  }, [])

  if (isLoading) {
    return <div className={styles.status} role="status">Loading promotions…</div>
  }

  if (hasError) {
    return <div className={styles.status} role="status">Promotions are unavailable right now.</div>
  }

  if (promotions.length === 0) return null

  return (
    <section className={styles.banner} aria-label="Promotions">
      {promotions.map((promotion, index) => {
        const isSelected = index === selectedIndex

        return (
          <button
            className={`${styles.panel} ${isSelected ? styles.selected : ''}`}
            key={promotion.id}
            type="button"
            style={{ flexBasis: getPanelWidth(index, promotions.length, selectedIndex) }}
            aria-label={`${promotion.title}${isSelected ? ', selected promotion' : ', show promotion'}`}
            aria-pressed={isSelected}
            onClick={() => setSelectedIndex(index)}
          >
            <img className={styles.image} src={promotion.imageUrl} alt="" />
            <span className={styles.scrim} />
            <span className={styles.details}>
              <span className={styles.title}>{promotion.title}</span>
              <span className={styles.subtitle}>{promotion.subtitle}</span>
              <span className={styles.action}>{promotion.buttonText}</span>
            </span>
          </button>
        )
      })}
    </section>
  )
}

export default PromotionBanner

import { useEffect, useState } from 'react'
import { CircularProgress } from '@mui/material'
import { useParams } from 'react-router-dom'
import BrandLogo from '../../components/BrandLogo/brand-logo'
import PromotionContent from '../../components/PromotionContent/promotion-content'
import { fetchPromotionById, type PromotionDetails } from '../../service/promotions'
import { PROMOTION_PAGE_LOAD_ERROR } from './promotion-page.constants'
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

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <BrandLogo />
      </header>
      <PromotionContent promotion={promotion} />
    </main>
  )
}

export default PromotionPage

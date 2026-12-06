import styles from './home-page.module.scss'
import PromotionBanner from '../../components/PromotionBanner/promotion-banner'
import ProductSection from '../../components/ProductSection/product-section'

function HomePage() {
  return (
    <main className={styles.page}>
      <PromotionBanner />
      <ProductSection kind="popular" />
      <ProductSection kind="deals" />
    </main>
  )
}

export default HomePage

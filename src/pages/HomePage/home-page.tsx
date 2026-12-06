import { HOME_PAGE_TITLE } from './home-page.constants'
import { getHomeMessage } from './home-page.logic'
import styles from './home-page.module.scss'
import BrandLogo from '../../components/BrandLogo/brand-logo'
import PromotionBanner from '../../components/PromotionBanner/promotion-banner'
import ProductSection from '../../components/ProductSection/product-section'

function HomePage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <BrandLogo />
        <p className={styles.message}>{getHomeMessage()}</p>
      </header>
      <section className={styles.intro}>
        <h1 className={styles.title}>{HOME_PAGE_TITLE}</h1>
      </section>
      <PromotionBanner />
      <ProductSection kind="popular" />
      <ProductSection kind="deals" />
    </main>
  )
}

export default HomePage

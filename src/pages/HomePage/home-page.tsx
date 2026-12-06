import { HOME_PAGE_TITLE } from './home-page.constants'
import { getHomeMessage } from './home-page.logic'
import styles from './home-page.module.scss'

function HomePage() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>{HOME_PAGE_TITLE}</h1>
      <p className={styles.message}>{getHomeMessage()}</p>
    </main>
  )
}

export default HomePage

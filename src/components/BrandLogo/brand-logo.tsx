import { Link } from 'react-router-dom'
import logo from '../../assets/eneba.svg'
import { BRAND_LOGO_ALT } from './brand-logo.constants'
import { BRAND_LOGO_ROUTE } from './brand-logo.logic'
import styles from './brand-logo.module.scss'

function BrandLogo() {
  return (
    <Link className={styles.link} to={BRAND_LOGO_ROUTE} aria-label="Eneba home">
      <img className={styles.image} src={logo} alt={BRAND_LOGO_ALT} />
    </Link>
  )
}

export default BrandLogo

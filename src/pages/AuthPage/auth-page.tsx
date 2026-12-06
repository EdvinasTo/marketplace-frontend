import { Link } from 'react-router-dom'
import AuthForm from '../../components/AuthForm/auth-form'
import BrandLogo from '../../components/BrandLogo/brand-logo'
import type { AuthMode } from '../../service/auth'
import { getAuthPageCopy } from './auth-page.logic'
import { AUTH_WELCOME_LINES } from './auth-page.constants'
import styles from './auth-page.module.scss'

interface AuthPageProps {
  mode: AuthMode
}

function AuthPage({ mode }: AuthPageProps) {
  const copy = getAuthPageCopy(mode)

  return (
    <div className={styles.page}>
      <header className={styles.brand}>
        <BrandLogo />
      </header>
      <p className={styles.welcome} aria-label={AUTH_WELCOME_LINES.join(' ')}>
        {AUTH_WELCOME_LINES.map((line) => <span key={line}>{line}</span>)}
      </p>
      <main className={styles.card}>
        <h1 className={styles.title}>{copy.title}</h1>
        <p className={styles.prompt}>
          {copy.prompt}
          <Link className={styles.link} to={copy.alternatePath}>{copy.linkText}</Link>
        </p>
        <AuthForm mode={mode} />
      </main>
    </div>
  )
}

export default AuthPage

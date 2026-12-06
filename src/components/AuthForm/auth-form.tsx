import type { AuthMode } from '../../service/auth'
import { CONFIRM_PASSWORD_PLACEHOLDER, EMAIL_PLACEHOLDER, PASSWORD_PLACEHOLDER } from './auth-form.constants'
import { useAuthForm } from './auth-form.logic'
import styles from './auth-form.module.scss'
import SharedSnackbar from '../SharedSnackbar/SharedSnackbar'
import { Input } from '../Input/Input'

interface AuthFormProps {
  mode: AuthMode
}

function AuthForm({ mode }: AuthFormProps) {
  const { closeSnackbar, handleSnackbarExited, errors, isSubmitting, isSnackbarOpen, onSubmit, register, serverError } = useAuthForm(mode)
  const actionLabel = mode === 'login' ? 'Login' : 'Create an account'

  return (
  <>
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <Input
  id="auth-email"
  type="email"
  placeholder={EMAIL_PLACEHOLDER}
  error={errors.email?.message}
  autoComplete="email"
  registration={register('email')}
/>

      <Input
  id="auth-password"
  type="password"
  placeholder={PASSWORD_PLACEHOLDER}
  error={errors.password?.message}
  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
  registration={register('password')}
/>

      {mode === 'register' && (
  <Input
    id="auth-confirm-password"
    type="password"
    placeholder={CONFIRM_PASSWORD_PLACEHOLDER}
    error={errors.confirmPassword?.message}
    autoComplete="new-password"
    registration={register('confirmPassword')}
  />
      )}

      <button className={styles.submit} type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Please wait…' : actionLabel}
      </button>
      
    </form>
    <SharedSnackbar
  open={isSnackbarOpen}
  message={serverError}
  onClose={closeSnackbar}
  onExited={handleSnackbarExited}
/>
  </>)
}

export default AuthForm

import type { UseFormRegisterReturn } from 'react-hook-form'
import styles from './Input.module.scss'

interface InputProps {
  id: string
  type: 'text' | 'email' | 'password'
  placeholder: string
  error?: string
  autoComplete?: string
  registration: UseFormRegisterReturn
}

export const Input = ({
  id,
  type,
  placeholder,
  error,
  autoComplete,
  registration,
}: InputProps) => {
  return (
    <div className={styles.field}>
      <label className={styles.visuallyHidden} htmlFor={id}>
        {placeholder}
      </label>

      <input
        {...registration}
        className={styles.input}
        id={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />

      <p className={styles.fieldError} id={`${id}-error`} aria-live="polite">
        {error ?? ''}
      </p>
    </div>
  )
}
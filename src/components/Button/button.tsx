import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { getButtonType, type ButtonType } from './button.logic'
import styles from './button.module.scss'

interface ButtonProps {
  children: ReactNode
  as?: 'button' | 'span'
  type?: ButtonType
  disabled?: boolean
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
}

function Button({ children, as = 'button', type, disabled = false, onClick }: ButtonProps) {
  if (as === 'span') {
    return <span className={styles.button}>{children}</span>
  }

  return (
    <button className={styles.button} type={getButtonType(type)} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button

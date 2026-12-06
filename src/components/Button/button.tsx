import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { getButtonType, getButtonVariant, type ButtonType, type ButtonVariant } from './button.logic'
import styles from './button.module.scss'

interface ButtonProps {
  children: ReactNode
  as?: 'button' | 'span'
  type?: ButtonType
  variant?: ButtonVariant
  disabled?: boolean
  className?: string
  'aria-label'?: string
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
}

function Button({
  children,
  as = 'button',
  type,
  variant,
  disabled = false,
  className: customClassName,
  'aria-label': ariaLabel,
  onClick,
}: ButtonProps) {
  const className = `${styles.button} ${styles[getButtonVariant(variant)]} ${customClassName ?? ''}`

  if (as === 'span') {
    return <span className={className} aria-label={ariaLabel}>{children}</span>
  }

  return (
    <button
      className={className}
      type={getButtonType(type)}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button

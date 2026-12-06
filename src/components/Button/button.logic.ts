import { DEFAULT_BUTTON_TYPE, DEFAULT_BUTTON_VARIANT } from './button.constants'

export type ButtonType = 'button' | 'submit' | 'reset'
export type ButtonVariant = 'primary' | 'outline'

export function getButtonType(type?: ButtonType): ButtonType {
  return type ?? DEFAULT_BUTTON_TYPE
}

export function getButtonVariant(variant?: ButtonVariant): ButtonVariant {
  return variant ?? DEFAULT_BUTTON_VARIANT
}

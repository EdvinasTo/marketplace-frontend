import { DEFAULT_BUTTON_TYPE } from './button.constants'

export type ButtonType = 'button' | 'submit' | 'reset'

export function getButtonType(type?: ButtonType): ButtonType {
  return type ?? DEFAULT_BUTTON_TYPE
}

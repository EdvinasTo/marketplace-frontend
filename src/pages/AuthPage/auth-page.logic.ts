import { AUTH_PAGE_COPY } from './auth-page.constants'
import type { AuthMode } from '../../service/auth'

export function getAuthPageCopy(mode: AuthMode) {
  return AUTH_PAGE_COPY[mode]
}

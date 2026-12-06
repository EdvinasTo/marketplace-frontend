import { getCurrentUser } from '../../service/auth'

export function getHomeMessage() {
  const user = getCurrentUser()
  return user ? `Signed in as ${user.display_name} (${user.email}).` : 'You are signed in.'
}

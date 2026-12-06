import axios from 'axios'
import api, { setAccessToken } from './api'

export type AuthMode = 'login' | 'register'

export interface AuthCredentials {
  email: string
  password: string
  confirmPassword?: string
}

interface AuthResponse {
  token: string
}

export interface CurrentUser {
  userId: string
  email: string
  display_name: string
}

let currentUser: CurrentUser | null = null

export async function authenticate(mode: AuthMode, credentials: AuthCredentials) {
  const endpoint = mode === 'login' ? '/auth/login' : '/auth/register'
  const { email, password } = credentials
  const { data } = await api.post<AuthResponse>(endpoint, { email, password })
  setAccessToken(data.token)

  try {
    const userResponse = await api.get<CurrentUser>('/auth/me')
    currentUser = userResponse.data
    return currentUser
  } catch (error: unknown) {
    setAccessToken(null)
    currentUser = null
    throw error
  }
}

export function getCurrentUser() {
  return currentUser
}

export function logout() {
  setAccessToken(null)
  currentUser = null
}

export function getAuthErrorMessage(error: unknown, mode: AuthMode) {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    if (error.response?.status === 409) {
      return 'An account with this email already exists.'
    }
    if (error.response?.data?.message) return error.response.data.message
  }

  return mode === 'login'
    ? 'We could not log you in. Check your details and try again.'
    : 'We could not create your account. Please try again.'
}

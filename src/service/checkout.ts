import axios from 'axios'
import api from './api'

export interface CheckoutItem {
  productId: string
  quantity: number
}

interface CheckoutResponse {
  message?: string
}

export async function submitCheckout(products: CheckoutItem[], isSuccessful: boolean) {
  try {
    await api.post('/checkout', { products, isSuccessful })
  } catch (error: unknown) {
    if (axios.isAxiosError<CheckoutResponse>(error)) {
      const message = error.response?.data?.message
      if (message) throw new Error(message)
    }
    throw new Error('Checkout could not be completed. Please try again.')
  }
}

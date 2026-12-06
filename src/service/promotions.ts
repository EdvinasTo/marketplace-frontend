import api from './api'

export interface Promotion {
  id: string
  title: string
  subtitle: string
  imageUrl: string
  buttonText: string
}

export interface PromotionDetails extends Promotion {
  description: string
  additionalDescription?: string
  discountCode?: string
  discount?: number
  buttonUrl: string
}

export async function fetchPromotions(signal?: AbortSignal) {
  const { data } = await api.get<Promotion[]>('/promotions', { signal })
  return data
}

export async function fetchPromotionById(id: string, signal?: AbortSignal) {
  const { data } = await api.get<PromotionDetails>(`/promotions/${id}`, { signal })
  return data
}

import api from './api'

export interface Promotion {
  id: string
  title: string
  subtitle: string
  imageUrl: string
  buttonText: string
}

export async function fetchPromotions(signal?: AbortSignal) {
  const { data } = await api.get<Promotion[]>('/promotions', { signal })
  return data
}

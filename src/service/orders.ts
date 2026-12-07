import api from './api'

export interface OrderSummary {
  id: string
  date: string
  status: string
  totalAmount: number
}

export interface OrderPayment {
  status: string
  createdAt: string
}

export interface OrderItemDetails {
  title: string
  quantity: number
  unitPrice: number
  digitalKeys: string[]
}

export interface OrderDetails {
  payments: OrderPayment[]
  orderItems: OrderItemDetails[]
  totalAmount: number
  status: string
  created_at: string
}

export async function fetchOrders(signal?: AbortSignal) {
  const { data } = await api.get<OrderSummary[]>('/orders', { signal })
  return data
}

export async function fetchOrderDetails(id: string, signal?: AbortSignal) {
  const { data } = await api.get<OrderDetails>(`/orders/${encodeURIComponent(id)}`, { signal })
  return data
}

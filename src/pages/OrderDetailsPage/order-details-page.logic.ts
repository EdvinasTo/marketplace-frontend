import type { OrderDetails } from '../../service/orders'

export type OrderDetailsPageState = 'loading' | 'error' | 'loaded'

export function getOrderDetailsPageState(
  isLoading: boolean,
  hasError: boolean,
  order: OrderDetails | null,
): OrderDetailsPageState {
  if (isLoading) return 'loading'
  if (hasError || !order) return 'error'
  return 'loaded'
}

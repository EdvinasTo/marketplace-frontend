export type OrdersPageState = 'loading' | 'error' | 'empty' | 'loaded'

export function getOrdersPageState(isLoading: boolean, hasError: boolean, orderCount: number): OrdersPageState {
  if (isLoading) return 'loading'
  if (hasError) return 'error'
  if (orderCount === 0) return 'empty'
  return 'loaded'
}

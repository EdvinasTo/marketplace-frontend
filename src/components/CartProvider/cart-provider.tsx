import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { readCartProductIds, readCartQuantities, writeCartProductIds, writeCartQuantities } from './cart-provider.logic'

interface CartContextValue {
  productIds: string[]
  productCount: number
  quantities: Record<string, number>
  addProduct: (productId: string, showDialog?: boolean) => void
  removeProduct: (productId: string) => void
  incrementProduct: (productId: string) => void
  decrementProduct: (productId: string) => void
  clearCart: () => void
  isAddDialogOpen: boolean
  lastAddedProductId: string | null
  dialogDismissalVersion: number
  closeAddedToCartDialog: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

interface CartProviderProps {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [productIds, setProductIds] = useState<string[]>(readCartProductIds)
  const [quantities, setQuantities] = useState<Record<string, number>>(readCartQuantities)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [lastAddedProductId, setLastAddedProductId] = useState<string | null>(null)
  const [dialogDismissalVersion, setDialogDismissalVersion] = useState(0)

  useEffect(() => writeCartProductIds(productIds), [productIds])
  useEffect(() => writeCartQuantities(quantities), [quantities])

  const addProduct = useCallback((productId: string, showDialog = true) => {
    setProductIds((current) => current.includes(productId) ? current : [...current, productId])
    setQuantities((current) => productId in current ? current : { ...current, [productId]: 1 })
    if (showDialog) {
      setLastAddedProductId(productId)
      setIsAddDialogOpen(true)
    }
  }, [])
  const removeProduct = useCallback((productId: string) => {
    setProductIds((current) => current.filter((id) => id !== productId))
    setQuantities((current) => {
      const { [productId]: _removed, ...remaining } = current
      return remaining
    })
  }, [])
  const incrementProduct = useCallback((productId: string) => {
    setQuantities((current) => ({ ...current, [productId]: (current[productId] ?? 1) + 1 }))
  }, [])
  const decrementProduct = useCallback((productId: string) => {
    setQuantities((current) => ({ ...current, [productId]: Math.max(1, (current[productId] ?? 1) - 1) }))
  }, [])
  const clearCart = useCallback(() => {
    setProductIds([])
    setQuantities({})
  }, [])
  const closeAddedToCartDialog = useCallback(() => {
    setIsAddDialogOpen(false)
    setDialogDismissalVersion((version) => version + 1)
  }, [])

  const value = useMemo(() => ({
    productIds,
    productCount: productIds.reduce((total, id) => total + (quantities[id] ?? 1), 0),
    quantities,
    addProduct,
    removeProduct,
    incrementProduct,
    decrementProduct,
    clearCart,
    isAddDialogOpen,
    lastAddedProductId,
    dialogDismissalVersion,
    closeAddedToCartDialog,
  }), [productIds, quantities, addProduct, removeProduct, incrementProduct, decrementProduct, clearCart, isAddDialogOpen, lastAddedProductId, dialogDismissalVersion, closeAddedToCartDialog])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}

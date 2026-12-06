import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { readCartProductIds, writeCartProductIds } from './cart-provider.logic'

interface CartContextValue {
  productIds: string[]
  productCount: number
  addProduct: (productId: string) => void
  removeProduct: (productId: string) => void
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
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [lastAddedProductId, setLastAddedProductId] = useState<string | null>(null)
  const [dialogDismissalVersion, setDialogDismissalVersion] = useState(0)

  useEffect(() => writeCartProductIds(productIds), [productIds])

  const addProduct = useCallback((productId: string) => {
    setProductIds((current) => current.includes(productId) ? current : [...current, productId])
    setLastAddedProductId(productId)
    setIsAddDialogOpen(true)
  }, [])
  const removeProduct = useCallback((productId: string) => {
    setProductIds((current) => current.filter((id) => id !== productId))
  }, [])
  const clearCart = useCallback(() => setProductIds([]), [])
  const closeAddedToCartDialog = useCallback(() => {
    setIsAddDialogOpen(false)
    setDialogDismissalVersion((version) => version + 1)
  }, [])

  const value = useMemo(() => ({
    productIds,
    productCount: productIds.length,
    addProduct,
    removeProduct,
    clearCart,
    isAddDialogOpen,
    lastAddedProductId,
    dialogDismissalVersion,
    closeAddedToCartDialog,
  }), [productIds, addProduct, removeProduct, clearCart, isAddDialogOpen, lastAddedProductId, dialogDismissalVersion, closeAddedToCartDialog])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}

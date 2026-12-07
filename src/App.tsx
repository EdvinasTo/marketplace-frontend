import { useEffect, useState } from 'react'
import { CircularProgress } from '@mui/material'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { CartProvider } from './components/CartProvider/cart-provider'
import { initializeAuth } from './service/auth'

function App() {
  const [isAuthReady, setIsAuthReady] = useState(false)

  useEffect(() => {
    initializeAuth().finally(() => setIsAuthReady(true))
  }, [])

  if (!isAuthReady) {
    return (
      <main className="app-loading" role="status" aria-label="Restoring session">
        <CircularProgress size={42} sx={{ color: 'var(--action-color)' }} />
      </main>
    )
  }

  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  )
}

export default App

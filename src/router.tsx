import { createBrowserRouter, Navigate } from 'react-router-dom'
import AuthPage from './pages/AuthPage/auth-page'
import HomePage from './pages/HomePage/home-page'
import PromotionPage from './pages/PromotionPage/promotion-page'
import ProductPage from './pages/ProductPage/product-page'
import StorePage from './pages/StorePage/store-page'
import SiteHeader from './components/SiteHeader/site-header'
import CartPage from './pages/CartPage/cart-page'
import OrdersPage from './pages/OrdersPage/orders-page'
import OrderDetailsPage from './pages/OrderDetailsPage/order-details-page'
import { getCurrentUser } from './service/auth'
import type { ReactNode } from 'react'

function RequireAuth({ children }: { children: ReactNode }) {
  return getCurrentUser() ? children : <Navigate to="/login" replace />
}

export const router = createBrowserRouter([
  {
    element: <SiteHeader />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/promotions/:id', element: <PromotionPage /> },
      { path: '/products/:id', element: <ProductPage /> },
      { path: '/store', element: <StorePage /> },
      { path: '/cart', element: <CartPage /> },
      { path: '/orders', element: <RequireAuth><OrdersPage /></RequireAuth> },
      { path: '/orders/:id', element: <RequireAuth><OrderDetailsPage /></RequireAuth> },
    ],
  },
  { path: '/login', element: <AuthPage mode="login" /> },
  { path: '/register', element: <AuthPage mode="register" /> },
  { path: '*', element: <Navigate to="/" replace /> },
])

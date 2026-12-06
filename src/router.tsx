import { createBrowserRouter, Navigate } from 'react-router-dom'
import AuthPage from './pages/AuthPage/auth-page'
import HomePage from './pages/HomePage/home-page'
import PromotionPage from './pages/PromotionPage/promotion-page'
import ProductPage from './pages/ProductPage/product-page'
import StorePage from './pages/StorePage/store-page'
import SiteHeader from './components/SiteHeader/site-header'
import CartPage from './pages/CartPage/cart-page'

export const router = createBrowserRouter([
  {
    element: <SiteHeader />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/promotions/:id', element: <PromotionPage /> },
      { path: '/products/:id', element: <ProductPage /> },
      { path: '/store', element: <StorePage /> },
      { path: '/cart', element: <CartPage /> },
    ],
  },
  { path: '/login', element: <AuthPage mode="login" /> },
  { path: '/register', element: <AuthPage mode="register" /> },
  { path: '*', element: <Navigate to="/" replace /> },
])

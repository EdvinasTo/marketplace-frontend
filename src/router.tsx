import { createBrowserRouter, Navigate } from 'react-router-dom'
import AuthPage from './pages/AuthPage/auth-page'
import HomePage from './pages/HomePage/home-page'
import PromotionPage from './pages/PromotionPage/promotion-page'

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/promotions/:id', element: <PromotionPage /> },
  { path: '/login', element: <AuthPage mode="login" /> },
  { path: '/register', element: <AuthPage mode="register" /> },
  { path: '*', element: <Navigate to="/" replace /> },
])

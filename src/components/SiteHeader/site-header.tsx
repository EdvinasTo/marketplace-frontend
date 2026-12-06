import { useState } from 'react'
import { IconButton, Menu, MenuItem } from '@mui/material'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import PersonIconOutlined from '@mui/icons-material/PersonOutlined'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import BrandLogo from '../BrandLogo/brand-logo'
import SearchBar from '../SearchBar/search-bar'
import { getCurrentUser, logout } from '../../service/auth'
import { SITE_HEADER_CART_COUNT } from './site-header.constants'
import styles from './site-header.module.scss'

function SiteHeader() {
  const navigate = useNavigate()
  const [currentUser, setCurrentUser] = useState(getCurrentUser())
  const [profileAnchor, setProfileAnchor] = useState<HTMLElement | null>(null)

  const handleLogout = () => {
    logout()
    setCurrentUser(null)
    setProfileAnchor(null)
    navigate('/')
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <BrandLogo />
          <SearchBar
            onProductSelect={(productId) => navigate(`/products/${productId}`)}
            onSubmitSearch={(query) => navigate(`/store?search=${encodeURIComponent(query)}`)}
          />
          <div className={styles.actions}>
            <button
              className={styles.cartButton}
              type="button"
              aria-label={`Cart, ${SITE_HEADER_CART_COUNT} products`}
              onClick={() => {
                if (!currentUser) navigate('/login')
              }}
            >
              <ShoppingCartOutlinedIcon />
              <span className={styles.cartCount}>{SITE_HEADER_CART_COUNT}</span>
            </button>

            {currentUser ? (
              <>
                <IconButton
                  className={styles.profileButton}
                  aria-label="Open profile menu"
                  aria-haspopup="menu"
                  aria-expanded={Boolean(profileAnchor)}
                  onClick={(event) => setProfileAnchor(event.currentTarget)}
                >
                  <PersonIconOutlined />
                </IconButton>
                <Menu
                  anchorEl={profileAnchor}
                  open={Boolean(profileAnchor)}
                  onClose={() => setProfileAnchor(null)}
                >
                  <div className={styles.profileInfo}>
                    <strong>{currentUser.display_name}</strong>
                    <span>{currentUser.email}</span>
                  </div>
                  <MenuItem onClick={() => setProfileAnchor(null)}>Orders</MenuItem>
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                </Menu>
              </>
            ) : (
              <div className={styles.guestLinks}>
                <PersonIconOutlined />
                <Link to="/login">Login</Link>
                <span aria-hidden="true">|</span>
                <Link to="/register">Register</Link>
              </div>
            )}
          </div>
        </div>
      </header>
      <Outlet />
    </>
  )
}

export default SiteHeader

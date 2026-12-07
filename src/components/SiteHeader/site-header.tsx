import { useState } from 'react'
import { IconButton, Menu, MenuItem } from '@mui/material'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import PersonIconOutlined from '@mui/icons-material/PersonOutlined'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import BrandLogo from '../BrandLogo/brand-logo'
import SearchBar from '../SearchBar/search-bar'
import AddedToCartDialog from '../AddedToCartDialog/added-to-cart-dialog'
import { useCart } from '../CartProvider/cart-provider'
import { getCurrentUser, logout } from '../../service/auth'
import { SITE_HEADER_CART_LABEL } from './site-header.constants'
import styles from './site-header.module.scss'

function SiteHeader() {
  const navigate = useNavigate()
  const { productCount, isAddDialogOpen, closeAddedToCartDialog } = useCart()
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
              aria-label={`${SITE_HEADER_CART_LABEL}, ${productCount} products`}
              onClick={() => navigate('/cart')}
            >
              <ShoppingCartOutlinedIcon />
              <span className={styles.cartCount}>{productCount}</span>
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
                  <MenuItem onClick={() => {
                    setProfileAnchor(null)
                    navigate('/orders')
                  }}>Orders</MenuItem>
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
      <AddedToCartDialog
        open={isAddDialogOpen}
        cartCount={productCount}
        onClose={closeAddedToCartDialog}
        onViewCart={() => {
          closeAddedToCartDialog()
          navigate('/cart')
        }}
      />
    </>
  )
}

export default SiteHeader

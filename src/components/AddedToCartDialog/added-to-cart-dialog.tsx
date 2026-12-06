import { Dialog } from '@mui/material'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import Button from '../Button/button'
import {
  ADDED_TO_CART_CONTINUE_LABEL,
  ADDED_TO_CART_TITLE,
  ADDED_TO_CART_VIEW_LABEL,
} from './added-to-cart-dialog.constants'
import { getCartCountMessage } from './added-to-cart-dialog.logic'
import styles from './added-to-cart-dialog.module.scss'

interface AddedToCartDialogProps {
  open: boolean
  cartCount: number
  onClose: () => void
  onViewCart: () => void
}

function AddedToCartDialog({ open, cartCount, onClose, onViewCart }: AddedToCartDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      disableRestoreFocus
      aria-labelledby="added-to-cart-title"
      aria-describedby="added-to-cart-count"
      sx={{ '& .MuiDialog-paper': { background: 'transparent', boxShadow: 'none' } }}
    >
      <section className={styles.dialog}>
        <div className={styles.icon} aria-hidden="true">
          <ShoppingCartOutlinedIcon className={styles.cartIcon} />
          <CheckCircleIcon className={styles.checkIcon} />
        </div>
        <h2 className={styles.title} id="added-to-cart-title">{ADDED_TO_CART_TITLE}</h2>
        <p className={styles.count} id="added-to-cart-count">{getCartCountMessage(cartCount)}</p>
        <div className={styles.actions}>
          <Button onClick={onClose}>{ADDED_TO_CART_CONTINUE_LABEL}</Button>
          <Button variant="outline" onClick={onViewCart}>{ADDED_TO_CART_VIEW_LABEL}</Button>
        </div>
      </section>
    </Dialog>
  )
}

export default AddedToCartDialog

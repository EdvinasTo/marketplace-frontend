import { Dialog, DialogContent, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined'
import { Link } from 'react-router-dom'
import Button from '../Button/button'
import {
  CHECKOUT_AUTH_MESSAGE,
  CHECKOUT_AUTH_TITLE,
  CHECKOUT_CLOSE_LABEL,
  CHECKOUT_FAILURE_LABEL,
  CHECKOUT_LOGIN_LABEL,
  CHECKOUT_PAYMENT_MESSAGE,
  CHECKOUT_PAYMENT_TITLE,
  CHECKOUT_REGISTER_LABEL,
  CHECKOUT_SUCCESS_LABEL,
} from './checkout-dialog.constants'
import type { CheckoutDialogMode } from './checkout-dialog.logic'
import styles from './checkout-dialog.module.scss'

interface CheckoutDialogProps {
  open: boolean
  mode: CheckoutDialogMode
  isSubmitting?: boolean
  onClose: () => void
  onPaymentChoice?: (isSuccessful: boolean) => void
}

function CheckoutDialog({ open, mode, isSubmitting = false, onClose, onPaymentChoice }: CheckoutDialogProps) {
  const isAuthPrompt = mode === 'authentication-required'

  return (
    <Dialog
      open={open}
      onClose={isSubmitting ? undefined : onClose}
      aria-labelledby="checkout-dialog-title"
      aria-describedby="checkout-dialog-description"
      sx={{
        '& .MuiDialog-paper': {
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgb(255 255 255 / 12%)',
          borderRadius: 0,
          background: 'linear-gradient(145deg, #351080, #4618ac 68%, #5220bd)',
          boxShadow: '0 24px 80px rgb(11 3 35 / 55%)',
          color: '#fff',
        },
      }}
    >
      <DialogContent className={styles.content}>
        <IconButton
          className={styles.closeButton}
          aria-label={CHECKOUT_CLOSE_LABEL}
          disabled={isSubmitting}
          onClick={onClose}
        >
          <CloseIcon />
        </IconButton>
        {!isAuthPrompt && (
          <div className={styles.paymentIcon} aria-hidden="true">
            <CreditCardOutlinedIcon />
          </div>
        )}
        <h2 className={styles.title} id="checkout-dialog-title">
          {isAuthPrompt ? CHECKOUT_AUTH_TITLE : CHECKOUT_PAYMENT_TITLE}
        </h2>
        <p className={styles.message} id="checkout-dialog-description">
          {isAuthPrompt ? CHECKOUT_AUTH_MESSAGE : CHECKOUT_PAYMENT_MESSAGE}
        </p>
        {isAuthPrompt ? (
          <div className={styles.actions}>
            <Button as="span" className={styles.linkButton}><Link to="/login">{CHECKOUT_LOGIN_LABEL}</Link></Button>
            <Button as="span" variant="outline" className={styles.linkButton}><Link to="/register">{CHECKOUT_REGISTER_LABEL}</Link></Button>
          </div>
        ) : (
          <div className={styles.actions}>
            <Button disabled={isSubmitting} onClick={() => onPaymentChoice?.(true)}>
              {CHECKOUT_SUCCESS_LABEL}
            </Button>
            <Button variant="outline" disabled={isSubmitting} onClick={() => onPaymentChoice?.(false)}>
              {CHECKOUT_FAILURE_LABEL}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default CheckoutDialog

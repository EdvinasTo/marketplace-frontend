import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'

interface SharedSnackbarProps {
  open: boolean
  message: string
  severity?: 'error' | 'success' | 'warning' | 'info'
  onClose: () => void
  onExited: () => void
}

function SharedSnackbar({
  open,
  message,
  severity = 'error',
  onClose,
  onExited,
}: SharedSnackbarProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={4000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      slotProps={{
        transition: {
          timeout: 300,
          onExited,
        },
      }}
    >
      <Alert
        onClose={onClose}
        severity={severity}
        variant="filled"
        sx={{ borderRadius: 0 }}
      >
        {message}
      </Alert>
    </Snackbar>
  )
}

export default SharedSnackbar
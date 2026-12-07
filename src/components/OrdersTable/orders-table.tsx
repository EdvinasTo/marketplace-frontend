import { IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip } from '@mui/material'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import type { OrderSummary } from '../../service/orders'
import { ORDERS_TABLE_COLUMNS, ORDERS_TABLE_DETAILS_LABEL, ORDERS_TABLE_LABEL } from './orders-table.constants'
import { formatProductPrice } from '../../utils/format-product-price'
import styles from './orders-table.module.scss'

interface OrdersTableProps {
  orders: OrderSummary[]
  onViewDetails: (orderId: string) => void
}

function OrdersTable({ orders, onViewDetails }: OrdersTableProps) {
  return (
    <TableContainer className={styles.tableWrap}>
      <Table className={styles.table} aria-label={ORDERS_TABLE_LABEL}>
        <TableHead>
          <TableRow>
            {ORDERS_TABLE_COLUMNS.map((column) => (
              <TableCell className={styles.headCell} key={column}>{column}</TableCell>
            ))}
            <TableCell className={`${styles.headCell} ${styles.actionCell}`} />
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map((order) => (
            <TableRow
              hover
              key={order.id}
              sx={{ '&:hover': { backgroundColor: 'rgb(255 255 255 / 6%) !important' } }}
            >
              <TableCell className={styles.cell}>{order.date}</TableCell>
              <TableCell className={styles.cell}>
                <span className={styles.status}>{order.status}</span>
              </TableCell>
              <TableCell className={styles.cell}>{formatProductPrice(order.totalAmount)}</TableCell>
              <TableCell className={`${styles.cell} ${styles.actionCell}`}>
                <Tooltip title={ORDERS_TABLE_DETAILS_LABEL}>
                  <IconButton
                    className={styles.actionButton}
                    aria-label={`${ORDERS_TABLE_DETAILS_LABEL} for order ${order.id}`}
                    onClick={() => onViewDetails(order.id)}
                  >
                    <VisibilityOutlinedIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default OrdersTable

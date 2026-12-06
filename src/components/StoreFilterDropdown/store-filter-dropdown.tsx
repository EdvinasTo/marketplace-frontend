import { useState } from 'react'
import { Checkbox, IconButton } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import type { CatalogItem } from '../../service/products'
import { STORE_FILTER_CHECKBOX_SX } from './store-filter-dropdown.constants'
import styles from './store-filter-dropdown.module.scss'

interface StoreFilterDropdownProps {
  label: string
  items: CatalogItem[]
  selectedIds: string[]
  onToggle: (id: string) => void
}

function StoreFilterDropdown({ label, items, selectedIds, onToggle }: StoreFilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(true)
  const listId = `store-filter-${label.toLowerCase()}`

  return (
    <section className={styles.group}>
      <div className={styles.heading}>
        <h2 className={styles.label}>{label}</h2>
        <IconButton
          className={styles.toggle}
          size="small"
          aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${label}`}
          aria-expanded={isOpen}
          aria-controls={listId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <ExpandMoreIcon className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`} />
        </IconButton>
      </div>
      {isOpen && (
        <div className={styles.options} id={listId}>
          {items.map((item) => (
            <label className={styles.option} key={item.id}>
              <Checkbox
                size="small"
                checked={selectedIds.includes(item.id)}
                onChange={() => onToggle(item.id)}
                sx={STORE_FILTER_CHECKBOX_SX}
              />
              <span>{item.name}</span>
            </label>
          ))}
        </div>
      )}
    </section>
  )
}

export default StoreFilterDropdown

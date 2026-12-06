import { fetchPromotions, type Promotion } from '../../service/promotions'
import {
  COLLAPSED_PANEL_PERCENT,
  EXPANDED_PANEL_PERCENT,
  MAX_VISIBLE_PROMOTIONS,
} from './promotion-banner.constants'

export { type Promotion }

export function getVisiblePromotions(promotions: Promotion[]) {
  return promotions.slice(0, MAX_VISIBLE_PROMOTIONS)
}

export function getPanelWidth(index: number, count: number, selectedIndex: number) {
  if (count <= 1) return '100%'
  if (index === selectedIndex) return `${EXPANDED_PANEL_PERCENT}%`
  const collapsedWidth =
    count === MAX_VISIBLE_PROMOTIONS
      ? COLLAPSED_PANEL_PERCENT
      : (100 - EXPANDED_PANEL_PERCENT) / (count - 1)
  return `${collapsedWidth}%`
}

export { fetchPromotions }

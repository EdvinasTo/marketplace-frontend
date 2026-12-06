export function getPromotionOfferText(discount?: number, discountCode?: string) {
  if (discount !== undefined && discountCode) {
    return `Get ${discount}% with code: ${discountCode}.`
  }
  if (discount !== undefined) return `Get ${discount}% off.`
  if (discountCode) return `Use code: ${discountCode}.`
  return null
}

import { PROMOTION_STORE_PATH } from './promotion-content.constants';

export function getPromotionOfferText(discount?: number, discountCode?: string) {
	if (discount !== undefined && discountCode) {
		return `Get ${discount}% with code: ${discountCode}.`;
	}
	if (discount !== undefined) return `Get ${discount}% off.`;
	if (discountCode) return `Use code: ${discountCode}.`;
	return null;
}

export function getPromotionStorePath(searchTerm: string) {
	const search = searchTerm.trim();
	return search ? `${PROMOTION_STORE_PATH}?search=${encodeURIComponent(search)}` : PROMOTION_STORE_PATH;
}

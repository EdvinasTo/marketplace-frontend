export function getCartCountMessage(count: number) {
  return count === 1
    ? 'There is 1 product in the cart.'
    : `There are ${count} products in the cart.`
}

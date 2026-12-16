'use strict';

const items = [];

export function getCartItems() {
  return items;
}

export function addToCart(productId) {
  const existingItem = items.find((item) => item.productId === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    items.push({ productId, quantity: 1 });
  }
}

export function getCartTotals(cartItems) {
  const { subtotal, orderTotal, itemCount } = cartItems.reduce(
    (totals, { product, quantity }) => {
      const originalPrice = product.originalPrice ?? product.price;

      totals.subtotal += originalPrice * quantity;
      totals.orderTotal += product.price * quantity;
      totals.itemCount += quantity;

      return totals;
    },
    { subtotal: 0, orderTotal: 0, itemCount: 0 },
  );

  return {
    subtotal,
    savings: subtotal - orderTotal,
    orderTotal,
    itemCount,
  };
}

export function clearCart() {
  items.length = 0;
}

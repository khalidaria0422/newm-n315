'use strict';

import { addToCart, clearCart, getCartItems } from '../model/cart.js';
import { router } from './router.js';

export function initCart() {
  updateCartCount();

  // Listen for clicks on "Buy Now" and "Remove All" buttons within the app container
  document.querySelector('#app').addEventListener('click', (event) => {
    // Check if the "Remove All" button was clicked and clear the cart if so
    if (event.target.closest('.cart__remove-all')) {
      clearCart();
      updateCartCount();
      router();
      return;
    }

    const button = event.target.closest('.product-card__buy-now');
    if (!button) return;

    addToCart(button.dataset.productId);
    updateCartCount();
  });
}

function updateCartCount() {
  const count = getCartItems().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector('.header__cart-count').textContent = count;
}

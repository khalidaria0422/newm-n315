'use strict';

import { getProducts } from '../model/products.js';
import { getCartItems, getCartTotals } from '../model/cart.js';
import { home } from '../views/home.js';
import { cart } from '../views/cart.js';

const elements = {
  promotionalStrip: document.querySelector('.promotional-strip'),
};

export function router() {
  const route = window.location.hash.slice(1) || 'home';
  const app = document.querySelector('#app');

  switch (route) {
    case 'home':
      app.innerHTML = home(getProducts());

      elements.promotionalStrip.style.display = 'block';
      break;
    case 'cart':
      const products = getProducts();

      // Map cart items to include the corresponding product details
      const cartItems = getCartItems().map((item) => ({
        ...item,
        product: products.find((product) => product.id === item.productId),
      }));

      // Calculate the cart totals based on the mapped cart items
      const totals = getCartTotals(cartItems);

      app.innerHTML = cart(cartItems, totals);

      elements.promotionalStrip.style.display = 'none';
      break;
    default:
      app.innerHTML = '<h1>Page not found</h1>';
  }
}

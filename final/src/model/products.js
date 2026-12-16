'use strict';

import products from '../data/products.json';

const productImages = import.meta.glob('/src/assets/images/products/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function getProducts() {
  return products.map((product) => ({
    ...product,
    image: productImages[product.image],
  }));
}

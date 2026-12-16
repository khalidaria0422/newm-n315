'use strict';

export function cartItem({ product, quantity }) {
  const originalPrice = (product.originalPrice ?? product.price).toFixed(2);
  const price = product.price.toFixed(2);
  const totalOriginalPrice = (originalPrice * quantity).toFixed(2);
  const totalPrice = (price * quantity).toFixed(2);

  return `
    <article class="cart-item">
      <img
        class="cart-item__image"
        src="${product.image}"
        alt="${product.name}"
      />

      <div class="cart-item__details">
        <span class="cart-item__brand"
          >Keurig<sup class="registered-mark">&reg;</sup></span
        >
        <h3 class="cart-item__title">
          ${product.name}
        </h3>
      </div>

      <div class="cart-item__actions">
        <button
          class="cart-item__button cart-item__button--save"
          type="button"
        >
          <svg class="cart-item__icon" aria-hidden="true">
            <use href="./icons/sprite.svg#bookmark"></use>
          </svg>
          Save for Later
        </button>
        <span class="cart-item__actions-divider">|</span>
        <button class="cart-item__button" type="button">
          <svg class="cart-item__icon" aria-hidden="true">
            <use href="./icons/sprite.svg#trash"></use>
          </svg>
          Remove
        </button>
      </div>

      <div class="cart-item__unit-price">
        <span class="cart-item__original-price">$${originalPrice}</span>
        <span class="cart-item__price">$${price} each</span>
      </div>

      <div class="cart-item__quantity">
        <button
          class="cart-item__quantity-control"
          type="button"
          aria-label="Decrease quantity"
          disabled
        >
          <svg class="cart-item__quantity-icon" aria-hidden="true">
            <use href="./icons/sprite.svg#minus"></use>
          </svg>
        </button>

        <input
          class="cart-item__quantity-input"
          type="number"
          name="quantity"
          aria-label="Quantity"
          min="1"
          step="1"
          value="${quantity}"
        />

        <button
          class="cart-item__quantity-control"
          type="button"
          aria-label="Increase quantity"
        >
          <svg class="cart-item__quantity-icon" aria-hidden="true">
            <use href="./icons/sprite.svg#plus"></use>
          </svg>
        </button>
      </div>

      <div class="cart-item__total">
        <span class="cart-item__original-price">$${totalOriginalPrice}</span>
        <span class="cart-item__price">$${totalPrice}</span>
      </div>
    </article>
    `;
}

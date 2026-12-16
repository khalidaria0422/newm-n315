'use strict';

import { cartItem } from './cart-item.js';

export function cart(items, totals) {
  const subtotal = totals.subtotal.toFixed(2);
  const savings =
    (totals.savings > 0 ? '-' : '') + `$${totals.savings.toFixed(2)}`;
  const orderTotal = totals.orderTotal.toFixed(2);

  const emptyCartMarkup = `
  <div class="cart__empty">
    <span class="cart__empty-count">0 ITEMS</span>
    <h3 class="cart__empty-text">
      You don't have any items in your shopping cart
    </h3>
  </div>
  `;

  const nonEmptyCartMarkup = `
  <div class="cart__shipping-notice">
    <svg class="cart__shipping-notice-icon" aria-hidden="true">
      <use href="./icons/sprite.svg#check"></use>
    </svg>
    You get FREE shipping!
  </div>

  <div class="cart__content">
    <section>
      <header class="cart__main-header">
        <h2 class="cart__main-title">
          Cart<span class="cart__count">${totals.itemCount}</span>
        </h2>

        <button class="cart__remove-all" type="button">
          <svg class="cart__remove-all-icon" aria-hidden="true">
            <use href="./icons/sprite.svg#trash"></use>
          </svg>
          Remove All
        </button>
      </header>

      <ul class="cart__items">
        ${items.map((item) => `<li>${cartItem(item)}</li>`).join('')}
      </ul>
    </section>

    <div>
      <h2 class="cart__summary-title">Summary</h2>

      <div class="cart__summary-content">
        <div class="cart__summary-item">
          <span>Subtotal (${totals.itemCount})</span>
          <span class="cart__summary-item-value">$${subtotal}</span>
        </div>
        <div class="cart__summary-item">
          <span>Savings & Discounts</span>
          <span
            class="cart__summary-item-value cart__summary-item-value--discount"
            >${savings}</span
          >
        </div>
        <div class="cart__summary-item">
          <span>Shipping</span>
          <span
            class="cart__summary-item-value cart__summary-item-value--shipping"
            >Free</span
          >
        </div>

        <div class="cart__summary-item">
          <span class="cart__summary-item-label">
            Order Total
            <svg class="cart__summary-item-label-icon" aria-hidden="true">
              <use href="./icons/sprite.svg#info"></use>
            </svg>
          </span>
          <span>$${orderTotal}</span>
        </div>

        <button class="cart__summary-checkout" type="button">
          <svg class="cart__summary-checkout-icon" aria-hidden="true">
            <use href="./icons/sprite.svg#shield-check"></use>
          </svg>
          Secure Checkout
        </button>

        <span class="cart__summary-divider">OR</span>

        <h3 class="cart__summary-express-checkout-title">
          Express Checkout
        </h3>
        <p class="cart__summary-express-checkout-description">
          Sign-in or create an account to enjoy member benefits
        </p>

        <button class="cart__summary-express-checkout" type="button">
          <svg
            class="cart__summary-express-checkout-icon"
            aria-hidden="true"
          >
            <use href="./icons/sprite.svg#apple-pay"></use>
          </svg>
        </button>
        <button class="cart__summary-express-checkout" type="button">
          <svg
            class="cart__summary-express-checkout-icon"
            aria-hidden="true"
          >
            <use href="./icons/sprite.svg#google-pay"></use>
          </svg>
        </button>
        <button class="cart__summary-express-checkout" type="button">
          <svg
            class="cart__summary-express-checkout-icon"
            aria-hidden="true"
          >
            <use href="./icons/sprite.svg#paypal"></use>
          </svg>
        </button>

        <label class="cart__summary-offer-label">
          <input class="cart__summary-offer-checkbox" type="checkbox" />
          Receive Special Offer Emails from Keurig
        </label>
      </div>

      <div class="cart__summary-coupon">
        <span class="cart__summary-coupon-title"
          >Savings & Discounts</span
        >
        <div class="cart__summary-coupon-input-group">
          <input
            class="cart__summary-coupon-input"
            type="text"
            placeholder="Enter Coupon Code"
          />
          <button class="cart__summary-coupon-apply" type="button">
            Apply
          </button>
        </div>
      </div>
    </div>
  </div>
  `;

  // Return the final cart markup with either the empty or non-empty cart content
  return `
  <div class="cart container-xs">
  <h1 class="visually-hidden">Shopping Cart</h1>

  <div class="cart__banner">
    <svg class="cart__banner-icon" aria-hidden="true">
      <use href="./icons/sprite.svg#check"></use>
    </svg>
    Free & easy returns on all coffee makers
  </div>
  ${items.length === 0 ? emptyCartMarkup : nonEmptyCartMarkup}
</div>
  `;
}

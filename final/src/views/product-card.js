'use strict';

export function productCard(product) {
  const [priceDollars, priceCents] = product.price.toFixed(2).split('.');
  const [starterKitDollars, starterKitCents] = product.starterKitPrice
    .toFixed(2)
    .split('.');

  // Calculate the deal amount if original price is available
  const dealAmount =
    product.originalPrice === null
      ? null
      : (product.originalPrice - product.price).toFixed(2);

  // Generate markup for color swatches, marking the first one as active
  const swatchesMarkup = product.colors
    .map(
      (color, index) =>
        `<li class="product-card__swatch product-card__swatch--${color} ${index === 0 ? 'product-card__swatch--active' : ''}"></li>`,
    )
    .join('');

  return `
    <article class="product-card">
      <span class="product-card__badge product-card__badge--${product.badgeColor}"
        >${product.badge}</span
      >

      <a href="#home">
        <img
          src="${product.image}"
          alt="${product.name}"
        />

        <ul class="product-card__swatches">
          ${swatchesMarkup}
        </ul>

        <h2 class="product-card__title">
          ${product.name}
        </h2>

        <div class="product-card__pricing">
          <div class="product-card__price-wrapper">
            <div class="product-card__price-group">
              <span class="product-card__price product-card__price--sale"
                >$${starterKitDollars}<sup class="price-sup">${starterKitCents}</sup></span
              >

              <!-- Fallback to regular price (which is the same as original price) if original price is null -->
              <span class="product-card__original-price">$${(product.originalPrice ?? product.price).toFixed(2)}</span>
            </div>

            <span class="product-card__price-note"
              >with keurig<sup class="registered-mark">&reg;</sup> Starter
              Kit</span
            >
          </div>

          <div class="product-card__price-wrapper">
            <div class="product-card__price-group">
              <!-- Render sale price if original price is available, otherwise render regular price -->
              <span class="product-card__price ${product.originalPrice !== null ? 'product-card__price--sale' : ''}"
                >$${priceDollars}<sup class="price-sup">${priceCents}</sup></span
              >

              <!-- Render original price if available -->
              ${product.originalPrice !== null ? `<span class="product-card__original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
            </div>

            <!-- Render site deal if original price is available -->
            ${product.originalPrice !== null ? `<span class="product-card__price-note">Site deal: <span>$${dealAmount}</span> Off</span>` : ''}
          </div>
        </div>

        <div class="product-card__reviews">
          <span
            class="product-card__stars"
            role="img"
            aria-label="${product.rating} out of 5 stars"
          >
            <svg class="product-card__stars-empty" aria-hidden="true">
              <use href="./icons/sprite.svg#rating-stars"></use>
            </svg>

            <!-- Filled stars based on rating -->
            <svg class="product-card__stars-filled" aria-hidden="true" style="--rating-fill: ${(product.rating / 5) * 100}%">
              <use href="./icons/sprite.svg#rating-stars"></use>
            </svg>
          </span>

          <div class="product-card__review-summary">
            <span>${product.rating}</span>
            <span aria-hidden="true">|</span>
            <span>(${product.reviewCount})</span>
          </div>
        </div>

        <span class="product-card__shipping">
          <svg class="product-card__shipping-icon" aria-hidden="true">
            <use href="./icons/sprite.svg#shipping-truck"></use>
          </svg>
          Free Shipping
        </span>
      </a>

      <div class="product-card__actions">
        <label class="product-card__compare">
          <input class="product-card__compare-checkbox" type="checkbox" />
          Compare
        </label>

        <button class="product-card__buy-now" type="button" data-product-id="${product.id}">
          BUY NOW
        </button>
      </div>
    </article>
  `;
}

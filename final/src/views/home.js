'use strict';

import { productCard } from './product-card.js';

// Import banner images for different screen sizes
import bannerMobile from '../assets/images/coffee-makers-banner-mobile.webp';
import bannerTabletPortrait from '../assets/images/coffee-makers-banner-tablet-portrait.webp';
import bannerTabletLandscape from '../assets/images/coffee-makers-banner-tablet-landscape.webp';
import bannerDesktop from '../assets/images/coffee-makers-banner-desktop.webp';

export function home(products) {
  // Generate markup for all product cards
  const cardsMarkup = products.map(productCard).join('');

  return `
      <main class="catalog page-content">
        <header>
          <picture class="catalog__banner">
            <source
              media="(max-width: 550px)"
              srcset="${bannerMobile}"
            />
            <source
              media="(max-width: 1024px)"
              srcset="
                ${bannerTabletPortrait}
              "
            />
            <source
              media="(max-width: 1200px)"
              srcset="
                ${bannerTabletLandscape}
              "
            />
            <img
              src="${bannerDesktop}"
              alt="Coffee Makers Banner"
              class="catalog__banner-img"
            />
          </picture>

          <!-- Sort & Filter button for mobile view -->
          <button class="catalog__sort-and-filter" type="button">
            Sort & Filter
          </button>

          <div class="catalog__toolbar">
            <ul class="catalog__filters">
              <li class="catalog__filter">
                <span>Categories</span>
                <svg class="catalog__arrow" aria-hidden="true">
                  <use href="./icons/sprite.svg#chevron-down"></use>
                </svg>
              </li>
              <li class="catalog__filter">
                <span>Features</span>
                <svg class="catalog__arrow" aria-hidden="true">
                  <use href="./icons/sprite.svg#chevron-down"></use>
                </svg>
              </li>
              <li class="catalog__filter">
                <span>Brew Type</span>
                <svg class="catalog__arrow" aria-hidden="true">
                  <use href="./icons/sprite.svg#chevron-down"></use>
                </svg>
              </li>
              <li class="catalog__filter">
                <span>Reservoir</span>
                <svg class="catalog__arrow" aria-hidden="true">
                  <use href="./icons/sprite.svg#chevron-down"></use>
                </svg>
              </li>
              <li class="catalog__filter">
                <span>Commercial</span>
                <svg class="catalog__arrow" aria-hidden="true">
                  <use href="./icons/sprite.svg#chevron-down"></use>
                </svg>
              </li>
              <li class="catalog__filter">
                <span>Color</span>
                <svg class="catalog__arrow" aria-hidden="true">
                  <use href="./icons/sprite.svg#chevron-down"></use>
                </svg>
              </li>
            </ul>

            <div class="catalog__sort">
              <span class="catalog__sort-label">Sort by</span>
              <div class="catalog__sort-selected">
                <span>Popularity (all time)</span>
                <svg class="catalog__arrow" aria-hidden="true">
                  <use href="./icons/sprite.svg#chevron-down"></use>
                </svg>
              </div>
            </div>
          </div>
        </header>

        <!-- Visually hidden main heading for accessibility -->
        <h1 class="visually-hidden">Coffee Makers</h1>

        <section class="catalog__products container-xs">
          ${cardsMarkup}
        </section>

        <section class="catalog__guide">
          <header class="catalog__guide-header">
            <h2 class="catalog__guide-title">Shop Coffee Makers</h2>

            <nav>
              <ul class="catalog__guide-categories-list">
                <li>
                  <a class="catalog__guide-category" href="#home"
                    >SPECIALTY COFFEE MAKERS</a
                  >
                </li>
                <li>
                  <a class="catalog__guide-category" href="#home"
                    >DRIP COFFEE MAKERS</a
                  >
                </li>
                <li>
                  <a class="catalog__guide-category" href="#home"
                    >BUDGET-FRIENDLY COFFEE MAKERS</a
                  >
                </li>
                <li>
                  <a class="catalog__guide-category" href="#home"
                    >SPACE-SAVING COFFEE MAKERS</a
                  >
                </li>
              </ul>
            </nav>
          </header>

          <div class="container-guide">
            <p>
              Find the right coffee maker for your daily routine. Whether you're
              upgrading your current machine or buying your first brewer,
              Keurig® coffee makers are designed to make enjoying great coffee
              simple. With thoughtful features, reliable performance, and modern
              designs, today's coffee makers help you brew with confidence every
              day.
            </p>

            <h3 class="catalog__guide-subtitle">
              Coffee Makers 101: Understanding Your Options
            </h3>
            <p>
              A coffee maker is more than just a kitchen appliance - it's part
              of how you start your day, recharge in the afternoon, or wind down
              in the evening. Modern coffee makers are built for convenience,
              consistency, and flavor, making it easier than ever to enjoy
              coffee at home or at work.
            </p>
            <p class="catalog__guide-list-title">
              When choosing a coffee maker, consider:
            </p>
            <ul class="catalog__guide-list">
              <li>How much coffee you typically brew</li>
              <li>How much space you have on your countertop</li>
              <li>
                Features that make your routine easier, like quick brewing and
                easy cleanup
              </li>
            </ul>
            <p>
              If you already know the style you're looking for, explore more
              specific options such as
              <a class="catalog__guide-inline-link" href="#home"
                >single serve coffee makers</a
              >,
              <a class="catalog__guide-inline-link" href="#home"
                >iced coffee makers</a
              >, or
              <a class="catalog__guide-inline-link" href="#home"
                >Smart Wi-Fi enabled coffee makers</a
              >.
            </p>

            <h3 class="catalog__guide-subtitle">
              Coffee Makers Designed for Everyday Convenience
            </h3>
            <p>
              Today's coffee makers are designed to fit seamlessly into busy
              lifestyles. From compact footprints to intuitive controls, modern
              machines help you brew quickly without sacrificing taste. Many
              models are built with easy maintenance in mind, so
              <a class="catalog__guide-inline-link" href="#home"
                >keeping your coffee maker clean and running smoothly</a
              >
              is simple.
            </p>

            <h3 class="catalog__guide-subtitle">
              How to Choose the Best Coffee Maker for You
            </h3>
            <p>
              The best coffee maker is one that matches your habits and
              preferences. If you brew one cup at a time, prefer different cup
              sizes, or want added flexibility in how you enjoy your coffee,
              exploring different machine features can help you find the right
              fit.
            </p>

            <h3 class="catalog__guide-subtitle">Coffee Maker FAQs</h3>
            <h4 class="catalog__guide-faq-question">
              What is the difference between coffee makers?
            </h4>
            <p>
              Coffee makers vary in size, brewing style, and features. Some are
              designed for quick, individual cups, while others focus on
              flexibility and customization. Choosing the right one depends on
              how you like to brew and drink your coffee.
            </p>
            <h4 class="catalog__guide-faq-question">
              How do I maintain my coffee maker?
            </h4>
            <p>
              Regular cleaning and descaling help keep your coffee maker brewing
              at its best. Many machines have removable parts that are easy to
              wash, and routine maintenance supports long-term performance.
            </p>
            <h4 class="catalog__guide-faq-question">
              How long do coffee makers last?
            </h4>
            <p>
              With proper care and regular cleaning, a quality coffee maker can
              provide years of reliable brewing. Following recommended
              maintenance steps helps ensure consistent flavor and performance
              over time.
            </p>
          </div>
        </section>
      </main>

  `;
}

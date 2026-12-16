'use strict';

import { hideAnnouncement } from './announcement.js';
import { showAnnouncement } from './announcement.js';
import { isCartPage } from './utilities.js';

let mobileNavigationOpen = false;

const elements = {
  header: document.querySelector('.header'),
  headerNav: document.querySelector('.header__nav'),
  promotionalStrip: document.querySelector('.promotional-strip'),
  app: document.querySelector('#app'),
  footer: document.querySelector('.footer'),
  mobileNavigationClose: document.querySelector('.header__menu--close'),
  mobileNavigationOpen: document.querySelector('.header__menu--open'),
  mobileNavigationActions: document.querySelector('.header__actions--mobile'),
  mobileUtilitiesList: document.querySelector('.header__mobile-utilities-list'),
};

// Helper function to show mobile navigation elements
const showMobileNavigation = () => {
  elements.mobileNavigationClose.style.display = 'block';
  elements.mobileNavigationOpen.style.display = 'none';

  elements.app.style.display = 'none';
  elements.headerNav.style.display = 'block';
  elements.promotionalStrip.style.display = 'none';
  elements.footer.style.display = 'none';

  elements.mobileNavigationActions.style.display = 'block';
  elements.mobileUtilitiesList.style.display = 'block';
};

// Helper function to hide mobile navigation elements
const hideMobileNavigation = () => {
  elements.mobileNavigationClose.style.display = 'none';
  elements.mobileNavigationOpen.style.display = 'block';

  elements.app.style.display = 'block';
  elements.headerNav.style.display = 'none';
  elements.footer.style.display = 'block';
  if (!isCartPage()) elements.promotionalStrip.style.display = 'block'; // Show promotional strip only if not on the cart page
  elements.mobileNavigationActions.style.display = 'none';
  elements.mobileUtilitiesList.style.display = 'none';
};

// Helper function to clear mobile navigation styles
const clearMobileNavigation = () => {
  Object.values(elements).forEach((element) => {
    if (isCartPage() && element === elements.promotionalStrip) return; // Skip displaying promotional strip on cart page
    element.style.removeProperty('display');
  });

  showAnnouncement();
};

// Helper function to close mobile navigation only when it is open
export const closeMobileNavigation = () => {
  if (!mobileNavigationOpen) return;

  hideMobileNavigation();

  mobileNavigationOpen = false;
};

export const initMobileNavigation = () => {
  const headerLinks = elements.header.querySelectorAll('a');
  const mobileViewport = window.matchMedia('(max-width: 992px)');

  // Close mobile navigation when any header link is clicked
  headerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileNavigationOpen) {
        closeMobileNavigation();
      }
    });
  });

  // Open mobile navigation when the burger button is clicked
  elements.mobileNavigationOpen.addEventListener('click', () => {
    hideAnnouncement();
    showMobileNavigation();

    mobileNavigationOpen = true;
  });

  // Close mobile navigation when the close button is clicked
  elements.mobileNavigationClose.addEventListener('click', () => {
    showAnnouncement();
    hideMobileNavigation();

    mobileNavigationOpen = false;
  });

  // Clear mobile navigation styles when the page is resized to desktop view (i.e., when switching from mobile to desktop)
  mobileViewport.addEventListener('change', (event) => {
    if (!event.matches) {
      clearMobileNavigation();

      mobileNavigationOpen = false;
    }
  });
};

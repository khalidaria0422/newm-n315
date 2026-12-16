'use strict';

import './scss/style.scss';
import { auth } from './firebase.js';
import { router } from './controllers/router.js';
import { initAnnouncement } from './controllers/announcement.js';
import { initMobileNavigation } from './controllers/mobile-navigation.js';
import { initNavigation } from './controllers/navigation.js';
import { initCart } from './controllers/cart.js';

// Initialize router on page load and hash change
window.addEventListener('hashchange', router);
router();

// For testing
console.log('Firebase connected to:', auth.app.options.projectId);

initNavigation();
initMobileNavigation();
initAnnouncement();
initCart();

'use strict';

import { closeMobileNavigation } from './mobile-navigation.js';
import { showAnnouncement } from './announcement.js';

export const initNavigation = () => {
  const links = document.querySelectorAll('a');

  links.forEach((link) =>
    link.addEventListener('click', () => {
      window.scrollTo(0, 0);
    }),
  );
};

'use strict';

const elements = {
  announcement: document.querySelector('.announcement'),
  announcementCloseButton: document.querySelector('#announcement-close'),
};

export const hideAnnouncement = () =>
  (elements.announcement.style.display = 'none');

export const showAnnouncement = () =>
  (elements.announcement.style.display = 'block');

export const initAnnouncement = () =>
  elements.announcementCloseButton.addEventListener('click', hideAnnouncement);

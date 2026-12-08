'use strict';
const form = document.getElementById('rsvp-demo');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  form.querySelector('.tb-success').hidden = false;
});

const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-form-status');

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  contactStatus.hidden = false;
});

contactForm.addEventListener('input', () => {
  contactStatus.hidden = true;
});

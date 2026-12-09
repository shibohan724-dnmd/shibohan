(() => {
  const footer = document.querySelector('.home-hers .home-footer');
  const main = document.querySelector('.home-hers #main');
  footer?.addEventListener('focusin', ({ target }) => {
    if (getComputedStyle(footer).position !== 'sticky') return;
    const hiddenHeight = main.getBoundingClientRect().bottom - target.getBoundingClientRect().top;
    if (hiddenHeight >= 0) window.scrollBy({ top: hiddenHeight + 8, behavior: 'instant' });
  });

  document.querySelectorAll('[data-newsletter]').forEach(form => {
    const input = form.querySelector('input[type="email"]');
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[role="status"]');
    form.addEventListener('submit', event => {
      event.preventDefault();
      status.textContent = form.dataset.unavailable;
    });
    input.addEventListener('input', () => { status.textContent = ''; });
    input.disabled = false;
    button.disabled = false;
  });
})();

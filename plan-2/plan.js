(() => {
  const gallery = document.querySelector('[data-hero-gallery]');
  if (!gallery) return;

  const panel = gallery.querySelector('.studio-views');
  const options = [...panel.querySelectorAll('[data-hero-colour]')];
  const frames = [...gallery.querySelectorAll('[data-studio-variant]')];
  const label = gallery.querySelector('.studio-hero-colour');
  panel.hidden = false;

  for (const option of options) {
    option.addEventListener('click', () => {
      if (option.getAttribute('aria-pressed') === 'true') return;
      const selected = frames.find(frame => frame.dataset.studioVariant === option.dataset.heroColour);
      if (!selected) return;

      label.textContent = option.getAttribute('aria-label');
      for (const frame of frames) frame.setAttribute('aria-hidden', String(frame !== selected));
      for (const button of options) button.setAttribute('aria-pressed', String(button === option));
    });
  }
})();

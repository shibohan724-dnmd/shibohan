/* Progressive enhancement, homepage only. Native sticky positioning performs
   the reveal; there is no continuously sampled scroll handler or scroll hijack. */
(() => {
  const sheet = document.querySelector('.site-sheet');
  const main = document.querySelector('#main');
  const footer = document.querySelector('#site-footer');
  const header = document.querySelector('.site-header');
  if (!sheet || !main || !footer || !header || !CSS.supports('position', 'sticky')) return;

  const measure = () => {
    sheet.style.setProperty('--footer-reveal-height', Math.ceil(footer.getBoundingClientRect().height) + 'px');
    sheet.style.setProperty('--footer-reveal-header', Math.ceil(header.getBoundingClientRect().height) + 'px');
  };

  measure();
  sheet.setAttribute('data-footer-reveal', '');
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    observer.observe(footer);
    observer.observe(header);
  } else {
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('load', measure, { once: true });
  }
  document.fonts?.ready.then(measure);

  // A sticky footer can be geometrically in the viewport but hidden behind
  // main. When keyboard navigation reaches a hidden footer link, reveal only
  // the amount that is necessary to make its focus indicator visible.
  function revealTarget(target) {
    if (!footer.contains(target) || getComputedStyle(footer).position !== 'sticky') return;
    const targetBox = target.getBoundingClientRect();
    const covered = main.getBoundingClientRect().bottom - targetBox.top + 8;
    if (covered > 0) window.scrollBy({ top: covered, behavior: 'instant' });

    const settle = () => {
      const rect = target.getBoundingClientRect();
      const headerBottom = header.getBoundingClientRect().bottom;
      if (rect.height > window.innerHeight - headerBottom - 16) return;
      if (rect.bottom > window.innerHeight - 8) {
        const remaining = Math.max(0, main.getBoundingClientRect().bottom - footer.getBoundingClientRect().top);
        window.scrollBy({ top: remaining + rect.bottom - window.innerHeight + 8, behavior: 'instant' });
      } else if (rect.top < headerBottom + 8) {
        window.scrollBy({ top: rect.top - headerBottom - 8, behavior: 'instant' });
      }
    };
    settle();
    // Recheck once after the browser's native focus scroll has settled.
    setTimeout(settle, 0);
  }
  footer.addEventListener('focusin', ({ target }) => revealTarget(target));

  // A direct footer fragment or Sitemap should reveal the requested section.
  function revealHash() {
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
    const target = document.getElementById(id);
    if (target && footer.contains(target)) revealTarget(target);
  }
  window.addEventListener('hashchange', revealHash);
  window.addEventListener('load', revealHash, { once: true });
})();

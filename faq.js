(() => {
  const links = [...document.querySelectorAll('.faq-category-nav a')];
  const groups = links.map(link => document.getElementById(link.hash.slice(1)));
  if (!groups.length || groups.some(group => !group)) return;

  function markCurrent() {
    const header = document.querySelector('.site-header');
    const offset = (header?.getBoundingClientRect().height ?? 0) + 44;
    let current = 0;
    groups.forEach((group, index) => {
      if (group.getBoundingClientRect().top <= offset) current = index;
    });
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  let queued = false;
  function update() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      markCurrent();
      queued = false;
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', update);
  document.addEventListener('toggle', update, true);
  markCurrent();
})();

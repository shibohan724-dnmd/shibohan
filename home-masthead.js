(() => {
  const header = document.querySelector('[data-home-overlay-nav]');
  if (!header) return;
  const notice = document.querySelector('.announcement');
  const root = document.querySelector('.home-page');
  const mediaSections = Array.from(root.querySelectorAll('.home-hero, .online-vape-section'), section => ({
    section,
    nextChapter: section.closest('.home-chapter').nextElementSibling
  }));
  let frame = 0;
  function update() {
    frame = 0;
    const atTop = scrollY <= 24;
    header.classList.toggle('is-at-top', atTop);
    header.classList.toggle('is-scrolled', !atTop);
    const nav = header.getBoundingClientRect();
    const navMidpoint = nav.top + nav.height / 2;
    const overMedia = mediaSections.some(({ section, nextChapter }) => {
      const { top, bottom } = section.getBoundingClientRect();
      const visibleBottom = Math.min(bottom, nextChapter?.getBoundingClientRect().top ?? bottom);
      return top <= navMidpoint && visibleBottom > navMidpoint;
    });
    header.classList.toggle('is-over-media', overMedia);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  function measure() {
    root.style.setProperty('--home-announcement-space', `${notice.offsetHeight}px`);
    update();
  }
  const resize = new ResizeObserver(measure);
  resize.observe(notice);
  for (const { section } of mediaSections) resize.observe(section);
  addEventListener('scroll', schedule, { passive:true });
  addEventListener('pageshow', measure);
  measure();
  // Skip the initial state transition, including when opening a deep anchor.
  requestAnimationFrame(() => requestAnimationFrame(() => header.classList.add('has-state-transitions')));
})();

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
for (const carousel of document.querySelectorAll('[data-carousel]')) {
  const track = carousel.querySelector('[data-carousel-track]');
  const paging = carousel.querySelector('[data-gallery-paging]');
  const [previous, next] = paging.querySelectorAll('[data-direction]');

  const scrollTo = (left, instant = false) => {
    track.scrollTo({ left, behavior: instant || reduceMotion.matches ? 'instant' : 'smooth' });
  };

  function move(direction) {
    const end = track.scrollWidth - track.clientWidth;
    const origin = track.firstElementChild.offsetLeft;
    const stops = [...track.children].map(card => Math.min(end, card.offsetLeft - origin));
    const left = direction > 0
      ? stops.find(stop => stop > track.scrollLeft + 2) ?? end
      : stops.reverse().find(stop => stop < track.scrollLeft - 2) ?? 0;
    scrollTo(left);
  }

  function updateControls() {
    const end = track.scrollWidth - track.clientWidth;
    const focus = document.activeElement;
    paging.hidden = end <= 2;
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft >= end - 2;
    if (!paging.hidden && focus === previous && previous.disabled) next.focus({ preventScroll: true });
    if (!paging.hidden && focus === next && next.disabled) previous.focus({ preventScroll: true });
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', updateControls, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.target !== track || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;

    event.preventDefault();
    if (event.key === 'Home') scrollTo(0, true);
    else if (event.key === 'End') scrollTo(track.scrollWidth, true);
    else move(event.key === 'ArrowRight' ? 1 : -1);
  });
  new ResizeObserver(updateControls).observe(track);
}

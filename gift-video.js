document.querySelectorAll('.gift-film, .footer-film').forEach(video => {
  if (!video.dataset.src || !video.canPlayType('video/mp4')) return;
  const revealEdge = video.classList.contains('footer-film') && document.querySelector('#footer-reveal');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;

  const shouldPlay = () => inView && !document.hidden && !reducedMotion.matches;
  function sync() {
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.autoplay = shouldPlay();
    if (!shouldPlay()) {
      video.pause();
      if (reducedMotion.matches) video.classList.remove('has-frame');
      return;
    }
    if (!video.getAttribute('src')) video.src = video.dataset.src;
    video.play().then(() => {
      if (!shouldPlay()) video.pause();
    }).catch(() => {
      if (video.paused) video.classList.remove('has-frame');
    });
  }
  video.addEventListener('playing', () => {
    if (shouldPlay()) video.classList.add('has-frame');
    else video.pause();
  });
  video.addEventListener('error', () => video.classList.remove('has-frame'));
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  }, { rootMargin: revealEdge ? '120px 0px -240px 0px' : '0px' }).observe(revealEdge || video.parentElement);
  reducedMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();
});

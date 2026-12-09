const homeHero = document.querySelector('.home-hero');

if (homeHero) {
  const main = homeHero.closest('main');
  const linearHome = main.hasAttribute('data-linear-home');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const panels = [...main.querySelectorAll(':scope > .home-chapter > .home-chapter-panel')];
  if (!linearHome && 'ResizeObserver' in window && panels.length > 1) {
    function scrollToChapterAnchor(behavior) {
      if (reducedMotion.matches) return;
      const target = document.getElementById(location.hash.slice(1));
      const panel = target?.closest('.home-chapter-panel');
      if (!panel || target.matches('.app-slide, [data-flagship-quality]')) return;
      // Resolve links against the chapter's scroll position even when the panel is pinned.
      const chapterTop = panel.parentElement.getBoundingClientRect().top + window.scrollY;
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const offset = panel.offsetHeight > window.innerHeight + 1
        ? Math.max(0, target.getBoundingClientRect().top - panel.getBoundingClientRect().top - margin) : 0;
      window.scrollTo({ top: chapterTop + offset, behavior });
    }
    const measure = new ResizeObserver(entries => {
      for (const { target, borderBoxSize } of entries) {
        const height = borderBoxSize?.[0]?.blockSize ?? target.offsetHeight;
        target.style.setProperty('--chapter-panel-size', height + 'px');
      }
      if (!main.classList.contains('has-chapter-stacking')) {
        main.classList.add('has-chapter-stacking');
        scrollToChapterAnchor('instant');
      }
    });
    panels.forEach(panel => measure.observe(panel, { box: 'border-box' }));
    window.addEventListener('load', () => scrollToChapterAnchor('instant'), { once: true });
    window.addEventListener('hashchange', () => scrollToChapterAnchor('auto'));
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href]');
      if (!location.hash || !link || link.href !== location.href) return;
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      // Following the current fragment again doesn't dispatch hashchange.
      requestAnimationFrame(() => scrollToChapterAnchor('instant'));
    });
    main.addEventListener('focusin', ({ target }) => {
      const panel = target.closest('.home-chapter-panel');
      if (reducedMotion.matches || !panel || !target.matches(':focus-visible')) return;
      const next = panel.parentElement.nextElementSibling;
      if (!next?.matches('.home-chapter')) return;
      const overlap = target.getBoundingClientRect().bottom - next.getBoundingClientRect().top;
      if (overlap >= 0) window.scrollBy({ top: -overlap - 8, behavior: 'instant' });
    });
  }
  const backToTop = document.querySelector('[data-home-back-to-top]');
  const footerWordmark = document.querySelector('.scenic-footer .footer-signature');
  const backToTopStart = main.querySelector('#online-vape');
  if (backToTop && backToTopStart) {
    let frame = 0;
    let clearance = 0;
    function updateBackToTop() {
      frame = 0;
      backToTop.hidden = backToTopStart.getBoundingClientRect().top > window.innerHeight / 2;
      const wordmarkTop = footerWordmark?.getBoundingClientRect().top ?? window.innerHeight;
      const nextClearance = Math.max(0, window.innerHeight - wordmarkTop + 8);
      if (clearance !== nextClearance) {
        clearance = nextClearance;
        backToTop.style.setProperty('--back-to-top-clearance', clearance + 'px');
      }
    }
    function scheduleBackToTop() {
      if (!frame) frame = requestAnimationFrame(updateBackToTop);
    }
    window.addEventListener('scroll', scheduleBackToTop, { passive: true });
    window.addEventListener('resize', scheduleBackToTop, { passive: true });
    window.addEventListener('pageshow', scheduleBackToTop);
    updateBackToTop();
  }
  const strip = document.querySelector('.announcement');
  const newsButton = strip.querySelector('.announcement-toggle');
  function showMotionState(button, playing) {
    button.classList.toggle('is-playing', playing);
    const label = playing ? button.dataset.pause : button.dataset.play;
    button.setAttribute('aria-label', label);
    button.title = label;
  }
  function setNews(playing) {
    strip.classList.toggle('is-running', playing);
    strip.classList.toggle('is-static', !playing && reducedMotion.matches);
    showMotionState(newsButton, playing);
  }
  newsButton.hidden = false;
  setNews(!reducedMotion.matches);
  newsButton.addEventListener('click', () => setNews(!strip.classList.contains('is-running')));

  reducedMotion.addEventListener('change', () => setNews(!reducedMotion.matches));

  for (const gallery of document.querySelectorAll('[data-carousel]')) {
    const track = gallery.querySelector('[data-carousel-track]');
    const paging = gallery.querySelector('[data-gallery-paging]');
    const buttons = [...paging.querySelectorAll('[data-direction]')];
    const scrollTo = (left, behavior = reducedMotion.matches ? 'instant' : 'smooth') => track.scrollTo({ left, behavior });
    const move = direction => {
      const end = track.scrollWidth - track.clientWidth;
      const first = track.firstElementChild.offsetLeft;
      const stops = Array.from(track.children, card => Math.min(end, card.offsetLeft - first));
      const next = direction > 0
        ? stops.find(left => left > track.scrollLeft + 2) ?? end
        : stops.reverse().find(left => left < track.scrollLeft - 2) ?? 0;
      scrollTo(next);
    };
    const updatePaging = () => {
      const previousFocus = document.activeElement;
      paging.hidden = track.scrollWidth <= track.clientWidth + 2;
      if (track.classList.contains('collection-track')) track.tabIndex = paging.hidden ? -1 : 0;
      buttons[0].disabled = track.scrollLeft < 2;
      buttons[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      if (paging.classList.contains('gallery-paging-icons') && buttons.includes(previousFocus) && previousFocus.disabled) {
        buttons.find(button => !button.disabled)?.focus({ preventScroll: true });
      }
    };
    for (const button of buttons) {
      button.addEventListener('click', () => move(Number(button.dataset.direction)));
    }
    track.addEventListener('keydown', event => {
      if (event.target !== track || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      if (event.key === 'Home') scrollTo(0, 'instant');
      else if (event.key === 'End') scrollTo(track.scrollWidth - track.clientWidth, 'instant');
      else move(event.key === 'ArrowRight' ? 1 : -1);
    });
    track.addEventListener('scroll', updatePaging, { passive: true });
    new ResizeObserver(updatePaging).observe(track);
  }

  const recognitionTrack = document.querySelector('.recognition-track');
  const recognitionHint = document.querySelector('.recognition-hint');
  if (recognitionTrack && recognitionHint) {
    const updateRecognitionHint = () => { recognitionHint.hidden = recognitionTrack.scrollWidth <= recognitionTrack.clientWidth + 1; };
    new ResizeObserver(updateRecognitionHint).observe(recognitionTrack);
    updateRecognitionHint();
  }

  for (const image of document.querySelectorAll('.collection-angle-image')) {
    // Keep the primary cutout visible until the alternate angle has loaded.
    const showWhenReady = () => {
      if (image.naturalWidth > 0) image.classList.add('is-loaded');
    };
    if (image.complete) showWhenReady();
    else image.addEventListener('load', showWhenReady, { once: true });
  }
}

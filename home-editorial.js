for (const gallery of document.querySelectorAll('#community-gallery, [data-carousel-drag]')) {
  const snapAfterDrag = gallery.hasAttribute('data-carousel-drag');
  const dragTarget = snapAfterDrag ? window : gallery;
  let drag;
  let suppressClick = false;

  gallery.addEventListener('dragstart', event => event.preventDefault());
  gallery.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
      || event.target.closest('.customer-review-text')) return;
    if (snapAfterDrag) event.preventDefault();
    suppressClick = false;
    const scale = gallery.getBoundingClientRect().width / gallery.offsetWidth || 1;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: gallery.scrollLeft, scale, active: false };
  });
  dragTarget.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const offset = event.clientX - drag.x;
    if (!drag.active) {
      if (Math.abs(offset) <= 7 || Math.abs(offset) <= Math.abs(event.clientY - drag.y)) return;
      drag.active = true;
      if (!snapAfterDrag) gallery.setPointerCapture(event.pointerId);
      gallery.classList.add('is-dragging');
    }
    gallery.scrollLeft = drag.left - offset / drag.scale;
  });
  const stopDrag = event => {
    if (drag?.id !== event.pointerId) return;
    suppressClick = drag.active;
    drag = undefined;
    const left = gallery.scrollLeft;
    gallery.classList.remove('is-dragging');
    if (suppressClick && snapAfterDrag) {
      const first = gallery.firstElementChild;
      const step = first.nextElementSibling.offsetLeft - first.offsetLeft;
      gallery.scrollLeft = Math.round(left / step) * step;
    }
  };
  dragTarget.addEventListener('pointerup', stopDrag);
  dragTarget.addEventListener('pointercancel', stopDrag);
  gallery.addEventListener('lostpointercapture', stopDrag);
  gallery.addEventListener('pointerleave', event => {
    if (!snapAfterDrag && !drag?.active) stopDrag(event);
  });
  gallery.addEventListener('click', event => {
    if (!suppressClick || event.detail === 0) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });
}

(() => {
  const dialog = document.querySelector('#editorial-preview');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const title = dialog.querySelector('#editorial-preview-title');
  const label = dialog.querySelector('[data-editorial-label]');
  const content = dialog.querySelector('[data-editorial-content]');
  let trigger;

  const open = (source, kind) => {
    trigger = source;
    title.textContent = source.dataset.previewTitle;
    label.textContent = source.dataset.previewLabel || '';
    label.hidden = !source.dataset.previewLabel;
    dialog.dataset.kind = kind;
    content.replaceChildren();
    if (kind === 'photo') {
      const photo = source.querySelector('img')?.cloneNode() ?? new Image();
      if (!photo.src) {
        photo.src = source.href;
        photo.alt = [source.dataset.previewTitle, source.dataset.previewNote].filter(Boolean).join(' · ');
      }
      photo.removeAttribute('style');
      photo.loading = 'eager';
      photo.className = 'editorial-dialog-photo';
      content.append(photo);
      if (source.dataset.previewNote) {
        const note = document.createElement('p');
        note.className = 'editorial-dialog-note';
        note.textContent = source.dataset.previewNote;
        content.append(note);
      }
      if (source.dataset.previewLink) {
        const link = document.createElement('a');
        link.className = 'button button-primary shop-preview-link';
        link.href = source.dataset.previewLink;
        link.textContent = 'View bundles';
        content.append(link);
      }
    } else {
      const photo = source.querySelector('.journal-image').cloneNode(true);
      photo.querySelector('img').loading = 'eager';
      const article = source.parentElement.querySelector('.journal-article').cloneNode(true);
      content.append(photo, article);
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  };

  document.querySelectorAll('[data-story-photo]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', dialog.id);
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(link, 'photo');
    });
  });
  document.querySelectorAll('.journal-open').forEach(summary => {
    summary.setAttribute('aria-haspopup', 'dialog');
    summary.setAttribute('aria-controls', dialog.id);
    summary.addEventListener('click', event => {
      event.preventDefault();
      open(summary, 'article');
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    content.replaceChildren();
    const fallback = document.getElementById(trigger?.dataset.previewReturn);
    const returnTo = trigger?.getClientRects().length ? trigger : fallback;
    const target = returnTo?.getClientRects().length ? returnTo : document.querySelector('.home-menu-trigger');
    target?.focus({ preventScroll: true });
  });
})();

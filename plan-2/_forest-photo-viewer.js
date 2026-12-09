(() => {
  const dialog = document.querySelector('#editorial-preview');
  if (!dialog) return;

  const close = dialog.querySelector('.editorial-dialog-close');
  const showingPhoto = () => dialog.open && dialog.dataset.kind === 'photo';
  const resetPointer = () => dialog.removeAttribute('data-pointer-close');

  function followPointer(event) {
    if (!showingPhoto() || event.pointerType !== 'mouse') return;
    close.style.setProperty('--photo-pointer-x', `${event.clientX}px`);
    close.style.setProperty('--photo-pointer-y', `${event.clientY}px`);
    dialog.setAttribute('data-pointer-close', '');
  }

  // The open click still bubbles from its thumbnail after the dialog enters the top layer.
  document.addEventListener('click', event => {
    if (event.target.closest('[data-story-photo]')) followPointer(event);
  });
  dialog.addEventListener('pointermove', followPointer);
  dialog.addEventListener('pointerleave', resetPointer);
  dialog.addEventListener('keydown', resetPointer);
  dialog.addEventListener('close', resetPointer);
  dialog.addEventListener('click', event => {
    if (showingPhoto() && !close.contains(event.target)) dialog.close();
  });
})();

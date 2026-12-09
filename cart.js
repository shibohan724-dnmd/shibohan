(() => {
  const drawer = document.querySelector('#site-cart');
  const trigger = document.querySelector('.cart-trigger');
  const badge = trigger.querySelector('.cart-count');
  const empty = drawer.querySelector('.cart-empty');
  const items = drawer.querySelector('.cart-items');
  const status = drawer.querySelector('[data-cart-status]');
  const rows = [...items.querySelectorAll('[data-variant]')];
  const key = 'zoobuddy-review-cart-v1';
  const offline = location.protocol === 'file:';
  let quantities = {};
  let storageAvailable = true;

  function normalize(value) {
    const result = {};
    for (const {dataset} of rows) {
      const n = value?.[dataset.variant];
      if (Number.isSafeInteger(n) && n > 0) result[dataset.variant] = n;
    }
    return result;
  }
  function readCart() {
    if (!storageAvailable) return quantities;
    try {
      const stored = localStorage.getItem(key);
      return stored === null ? quantities : normalize(JSON.parse(stored));
    } catch { return quantities; }
  }
  function saveCart(next) {
    quantities = normalize(next);
    if (storageAvailable) {
      try { localStorage.setItem(key, JSON.stringify(quantities)); } catch { storageAvailable = false; }
    }
  }
  function paint(announce = false) {
    const total = Object.values(quantities).reduce((sum, n) => sum + n, 0);
    badge.hidden = false;
    badge.textContent = total;
    trigger.setAttribute('aria-label', total ? trigger.dataset.label + ' (' + total + ')' : trigger.dataset.label);
    empty.hidden = total > 0;
    items.hidden = total === 0;
    for (const row of rows) {
      const count = quantities[row.dataset.variant] || 0;
      row.hidden = count === 0;
      row.querySelector('[data-quantity]').textContent = count;
    }
    if (announce) status.textContent = status.dataset.units + ' · ' + total;
  }
  function loadCart() {
    quantities = readCart();
    paint();
  }
  async function change(id, delta, remove = false) {
    const update = () => {
      const next = readCart();
      next[id] = remove ? 0 : Math.max(0, (next[id] || 0) + delta);
      saveCart(next);
      paint(true);
    };
    if (!offline && navigator.locks) await navigator.locks.request(key, update);
    else update();
  }
  function openCart() {
    loadCart();
    if (!drawer.open) drawer.showModal();
  }
  if (offline) {
    // Local-file storage can be isolated per HTML file. Carry selections between offline pages.
    const incoming = new URL(location.href).searchParams.get('zb-cart');
    if (incoming !== null) {
      try { saveCart(JSON.parse(incoming)); } catch { /* Ignore invalid links. */ }
    }
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href]');
      if (!link || link.getAttribute('href').startsWith('#')) return;
      const url = new URL(link.href);
      if (url.protocol !== 'file:' || !/\/(?:index|product(?:-[a-z-]+)?|flagship|design-system)\.html$/.test(url.pathname) || url.pathname === location.pathname) return;
      url.searchParams.set('zb-cart', JSON.stringify(quantities));
      link.href = url.href;
    }, true);
  }
  loadCart();
  trigger.addEventListener('click', openCart);
  for (const button of document.querySelectorAll('[data-add-to-cart]')) {
    button.addEventListener('click', async () => {
      await change(button.dataset.addToCart, 1);
      openCart();
    });
  }
  drawer.addEventListener('click', async event => {
    if (event.target === drawer || event.target.closest('a[href]')) { drawer.close(); return; }
    const control = event.target.closest('[data-qty], [data-remove]');
    if (!control) return;
    const row = control.closest('[data-variant]');
    await change(row.dataset.variant, Number(control.dataset.qty || 0), control.hasAttribute('data-remove'));
    if (row.hidden) (items.querySelector('li:not([hidden]) button') || empty.querySelector('a')).focus();
  });
  document.addEventListener('click', async event => {
    if (!event.target.closest('#cart-preview')) return;
    const swatch = document.querySelector('[data-finish-id][aria-pressed="true"]');
    const configuration = document.querySelector('[data-purchase-config]');
    let id = swatch.dataset.finishId;
    if (configuration) {
      const plan = configuration.querySelector('[name="product-subscription"]:checked').value;
      const accessories = [...configuration.querySelectorAll('[name="product-accessory"]:checked')].map(input => input.value);
      id = configuration.dataset.baseVariant + '--' + plan + '--' + (accessories.join('-') || 'none');
    }
    await change(id, 1);
    const message = document.querySelector('#cart-message');
    const selection = configuration?.querySelector('[data-configuration-summary]').textContent;
    message.textContent = [swatch.dataset.finishLabel, selection, message.dataset.feedback].filter(Boolean).join(' · ');
    openCart();
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      if (event.newValue === null) quantities = {};
      loadCart();
    }
  });
  window.addEventListener('pageshow', loadCart);
})();

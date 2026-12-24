(() => {
  document.addEventListener('click', event => {
    if (event.target.closest('.button[aria-disabled="true"]')) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
  const menu = document.querySelector('#home-menu');
  const trigger = document.querySelector('.home-menu-trigger');
  const account = document.querySelector('#site-account');
  const accountTitle = document.querySelector('#account-title');
  const accountMessage = document.querySelector('#account-message');
  let accountTrigger;
  if (account && accountTitle && accountMessage) {
    document.addEventListener('click', event => {
      const control = event.target.closest('[data-header-dialog]');
      if (!control) return;
      event.preventDefault();
      const title = control.dataset.headerDialog;
      const shopToggle = control.closest('.shop-nav-entry')?.querySelector('.shop-nav-toggle');
      accountTrigger = menu?.open ? trigger : shopToggle ?? control;
      if (menu?.open) menu.close();
      accountTitle.textContent = title;
      const messages = {
        'Flash Sales': 'Flash Sales will appear here once the storefront is connected.',
        Blog: 'Blog articles will be available once the storefront is connected.',
      };
      accountMessage.textContent = messages[title] ?? 'Account access will be available once this storefront is connected.';
      account.showModal();
    });
    account.addEventListener('close', () => accountTrigger?.focus({ preventScroll: true }));
    account.addEventListener('click', event => { if (event.target === account) account.close(); });
  }
  if (!menu || !trigger) return;
  const drawerLayout = matchMedia('(max-width: 940px)');
  setupShopMenu(menu, drawerLayout);
  trigger.addEventListener('click', () => {
    menu.showModal();
    trigger.setAttribute('aria-expanded', 'true');
  });
  menu.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
    if (drawerLayout.matches && !account?.open) trigger.focus({ preventScroll: true });
  });
  menu.addEventListener('click', event => {
    if (event.defaultPrevented) return;
    const link = event.target.closest('a');
    if (link?.hasAttribute('data-header-dialog')) return;
    if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      menu.addEventListener('close', () => {
        requestAnimationFrame(() => location.assign(link.href));
      }, { once: true });
      menu.close();
    } else if (event.target === menu || link) {
      menu.close();
    }
  });
  drawerLayout.addEventListener('change', event => {
    if (!event.matches && menu.open) menu.close();
  });
})();

function setupShopMenu(drawer, drawerLayout) {
  const entry = document.querySelector('.shop-nav-entry');
  const mobileEntry = drawer.querySelector('.mobile-shop-entry');
  const panel = document.querySelector('#shop-menu');
  const desktopToggle = entry?.querySelector('.shop-nav-toggle');
  const mobileToggle = mobileEntry?.querySelector('.mobile-shop-toggle');
  if (!panel || !desktopToggle || !mobileToggle) return;

  const vapes = [
    {
      name: 'IGET One',
      href: 'shop.html#shop-iget-one',
      image: 'lineup/iget-one-kiwi-pineapple.webp',
      spec: '12,000 puffs',
    },
    {
      name: 'IGET Bar Pro',
      href: 'shop.html#shop-iget-bar-pro',
      image: 'lineup/iget-bar-pro-card-product.webp',
      spec: '10,000 puffs',
    },
    {
      name: 'IGET Bar Plus S3 Pod',
      href: 'shop.html#shop-iget-s3',
      image: 'lineup/iget-bar-plus-s3-card-product.webp',
      spec: '10,000 puffs',
    },
    {
      name: 'Alibarbar Ingot',
      href: 'shop.html#shop-alibarbar',
      image: 'lineup/alibarbar-ingot-card-product.webp',
      spec: '9,000 puffs',
    },
    {
      name: 'Alibarbar Ingot LTD',
      href: 'shop.html#shop-alibarbar-ltd',
      image: 'lineup/alibarbar-ingot-ltd-watermelon-ice-product.webp',
      spec: '9,000 puffs',
    },
    {
      name: 'Flash Sale',
      image: 'campaign/offer-tag.webp',
    },
  ];
  const cigarettes = [
    ['Double Happiness', 'double-happiness'],
    ['Manchester', 'manchester'],
    ['Marlboro', 'marlboro'],
    ['ESSE', 'esse'],
    ['Plain Package', 'plain-package', 'plain'],
    ['Rolling Tobacco', 'rolling-tobacco', 'rolling'],
  ];

  const seriesCard = ({ name, href, image, spec }) => {
    const tag = href ? 'a' : 'button';
    const action = href ? `href="${href}"`
      : 'type="button" data-header-dialog="Flash Sales" aria-haspopup="dialog" aria-controls="site-account"';
    return `
      <li>
        <${tag} class="shop-menu-card" ${action}>
          <span class="shop-menu-thumb" aria-hidden="true">
            <img src="assets/${image}" width="68" height="56" alt="" decoding="async">
          </span>
          <span class="shop-menu-copy">
            <span class="shop-menu-name">${name}</span>
            ${spec ? `<span class="shop-menu-spec">${spec}</span>` : ''}
          </span>
          <span class="shop-menu-arrow" aria-hidden="true">↗</span>
        </${tag}>
      </li>`;
  };
  const vapeCards = vapes.map(seriesCard).join('');
  const cigaretteCards = cigarettes.map(([name, id, image = id]) => seriesCard({
    name,
    href: `shop.html#shop-${id}`,
    image: `cigarette/${image}-cutout.webp`,
  })).join('');

  const headingArt = [
    '<path fill="#18231c" d="M4 4H19V6H21V13H19V15H17V17H15V19H13V22H10V19H8V17H6V15H4V13H2V6H4Z"/><path fill="#eaf8d8" d="M5 6H18V8H19V12H17V14H15V16H13V18H10V16H8V14H6V12H4V8H5Z"/><path fill="#18231c" d="M8 8H15V10H16V13H14V14H9V13H7V10H8Z"/>',
    '<path fill="#18231c" d="M6 3H17V5H20V20H18V22H5V20H3V6H6Z"/><path fill="#eaf8d8" d="M7 5H16V7H18V10H5V7H7Z"/><path fill="#88ad68" d="M5 12H18V19H17V20H6V19H5Z"/><path fill="#18231c" d="M8 13H15V17H8Z"/>'
  ];
  const collectionHeading = (title, id, number) => `
    <h3 id="${id}" tabindex="-1">
      <span class="pass-stamp" aria-hidden="true"><svg viewBox="0 0 24 24" shape-rendering="crispEdges">${headingArt[number - 1]}</svg></span>
      <span class="pass-name"><strong>${title}</strong><span>OZ / COLLECTION 0${number}</span></span>
      <span class="pass-serial" aria-hidden="true">OZ-00${number}</span>
    </h3>`;
  panel.innerHTML = `
    <div class="shop-menu-heading">
      <div class="index-brand">OZ / PUFFIFY</div>
      <h2>Shop collections</h2>
      <div class="index-label">COLLECTION INDEX</div>
      <ul class="index-route">
        <li><button type="button" data-shop-index="shop-menu-vapes">Vapes &amp; pods</button></li>
        <li><button type="button" data-shop-index="shop-menu-cigarettes">Cigarette series</button></li>
      </ul>
      <div class="index-grid" aria-hidden="true"><img src="assets/illustrations/dot-menu-retro-controller.png" alt="" decoding="async"></div>
      <a class="button button-outline" href="shop.html">Shop all <span aria-hidden="true">↗</span></a>
    </div>
    <div class="shop-menu-columns">
      <section aria-labelledby="shop-menu-vapes">
        ${collectionHeading('Vapes &amp; pods', 'shop-menu-vapes', 1)}
        <ul class="shop-menu-list">${vapeCards}</ul>
      </section>
      <section aria-labelledby="shop-menu-cigarettes">
        ${collectionHeading('Cigarette series', 'shop-menu-cigarettes', 2)}
        <ul class="shop-menu-list">${cigaretteCards}</ul>
      </section>
    </div>`;
  panel.addEventListener('click', event => {
    const item = event.target.closest('[data-shop-index]');
    if (!item) return;
    const heading = document.getElementById(item.dataset.shopIndex);
    if (heading) {
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  });

  const hoverPointer = matchMedia('(hover: hover) and (pointer: fine)');
  const activeToggle = () => drawerLayout.matches ? mobileToggle : desktopToggle;
  let closeTimer;
  let pinned = false;
  const setOpen = open => {
    clearTimeout(closeTimer);
    panel.hidden = !open;
    activeToggle().setAttribute('aria-expanded', String(open));
    if (!open) pinned = false;
  };
  const placePanel = () => {
    setOpen(false);
    desktopToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.setAttribute('aria-expanded', 'false');
    (drawerLayout.matches ? mobileEntry : entry).append(panel);
  };
  const closeAfterPointerLeave = () => {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      if (!pinned && !entry.matches(':hover') && !entry.contains(document.activeElement)) setOpen(false);
    }, 180);
  };

  desktopToggle.hidden = false;
  mobileToggle.hidden = false;
  placePanel();
  drawerLayout.addEventListener('change', placePanel);
  drawer.addEventListener('close', () => {
    if (drawerLayout.matches) setOpen(false);
  });

  entry.addEventListener('pointerenter', event => {
    if (!drawerLayout.matches && hoverPointer.matches && event.pointerType !== 'touch') setOpen(true);
  });
  entry.addEventListener('pointerleave', event => {
    if (hoverPointer.matches && event.pointerType !== 'touch') closeAfterPointerLeave();
  });
  entry.addEventListener('focusout', event => {
    if (!entry.contains(event.relatedTarget) && (pinned || !entry.matches(':hover'))) setOpen(false);
  });
  desktopToggle.addEventListener('click', event => {
    const pinOnClick = hoverPointer.matches && event.detail > 0;
    if (!panel.hidden && (!pinOnClick || pinned)) {
      setOpen(false);
      return;
    }
    pinned = pinOnClick;
    setOpen(true);
  });
  mobileToggle.addEventListener('click', () => setOpen(panel.hidden));
  panel.addEventListener('click', event => {
    if (!drawerLayout.matches && event.target.closest('a, [data-header-dialog]') &&
      !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) setOpen(false);
  });
  document.addEventListener('pointerdown', event => {
    if (!drawerLayout.matches && !entry.contains(event.target) && !panel.hidden) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || panel.hidden || document.querySelector('dialog[open]:not(#home-menu)')) return;
    event.preventDefault();
    setOpen(false);
    activeToggle().focus({ preventScroll: true });
  });
}

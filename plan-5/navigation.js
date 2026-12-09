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
    document.querySelectorAll('[data-header-dialog]').forEach(control => {
      control.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        const title = control.dataset.headerDialog;
        accountTrigger = menu?.open ? trigger : control;
        if (menu?.open) menu.close();
        accountTitle.textContent = title;
        accountMessage.textContent = title === 'Flash Sales'
          ? 'Flash Sales will appear here once the storefront is connected.'
          : 'Account access will be available once this storefront is connected.';
        account.showModal();
      });
    });
    account.addEventListener('close', () => accountTrigger?.focus({ preventScroll: true }));
    account.addEventListener('click', event => { if (event.target === account) account.close(); });
  }
  if (!menu || !trigger) return;
  const drawerLayout = matchMedia('(max-width: 940px)');
  trigger.addEventListener('click', () => {
    menu.showModal();
    trigger.setAttribute('aria-expanded', 'true');
  });
  menu.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
    if (drawerLayout.matches && !account?.open) trigger.focus({ preventScroll: true });
  });
  menu.addEventListener('click', event => {
    const link = event.target.closest('a');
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

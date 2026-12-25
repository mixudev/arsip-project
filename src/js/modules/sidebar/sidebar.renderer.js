/* ==========================================================================
   SIDEBAR MODULE — Minimal MENU Trigger & Smooth Drawer Renderer
   - Desktop: terbuka otomatis lewat CSS :hover / :focus-within
   - Touch / Mobile / Keyboard: mendukung toggle klik, Escape, & klik luar
   ========================================================================== */

(function initSidebarRenderer(global) {
  'use strict';

  const Mixudev = global.Mixudev;
  const { createElement, sanitizeUrl, getIcon } = Mixudev.core;
  Mixudev.modules.sidebar = Mixudev.modules.sidebar || {};

  let isBound = false;

  /**
   * Buat satu item tautan di dalam drawer menu.
   * @param {Object} item
   * @returns {HTMLLIElement}
   */
  function createMenuItem(item) {
    const li = createElement('li', { className: 'side-menu__item' });

    const safeUrl = sanitizeUrl(item.url);
    const link = createElement('a', {
      className: 'side-menu__link',
      attrs: {
        href: safeUrl,
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': item.ariaLabel || item.label,
      },
    });

    const iconWrap = createElement('span', {
      className: 'side-menu__icon',
      attrs: { 'aria-hidden': 'true' },
    });
    iconWrap.innerHTML = getIcon(item.icon);

    const text = createElement('span', {
      className: 'side-menu__link-text',
      text: item.label,
    });

    const arrow = createElement('span', {
      className: 'side-menu__arrow',
      attrs: { 'aria-hidden': 'true' },
    });
    arrow.innerHTML = getIcon('externalLink');

    link.appendChild(iconWrap);
    link.appendChild(text);
    link.appendChild(arrow);
    li.appendChild(link);

    return li;
  }

  /**
   * Pasang interaksi toggle (klik/tap, Escape, & klik luar) untuk perangkat
   * sentuh & pengguna keyboard.
   */
  function bindInteractions() {
    if (isBound) return;
    const menu = document.getElementById('side-menu');
    const trigger = document.getElementById('side-menu-trigger');
    if (!menu || !trigger) return;

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    }

    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !menu.classList.contains('is-open');
      setOpen(willOpen);
    });

    menu.addEventListener('mouseenter', () => {
      if (window.matchMedia('(min-width: 600px)').matches) {
        trigger.setAttribute('aria-expanded', 'true');
      }
    });

    menu.addEventListener('mouseleave', () => {
      if (
        window.matchMedia('(min-width: 600px)').matches &&
        !menu.classList.contains('is-open')
      ) {
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('click', (event) => {
      if (menu.classList.contains('is-open') && !menu.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setOpen(false);
        trigger.focus();
      }
    });

    // Tutup dropdown mobile saat link dipilih
    menu.addEventListener('click', (event) => {
      if (event.target.closest('.side-menu__link')) {
        setOpen(false);
      }
    });

    isBound = true;
  }

  /**
   * Render seluruh tautan menu ke dalam drawer.
   * @param {string} [containerId='sidebar-tabs']
   */
  Mixudev.modules.sidebar.render = function renderSidebar(
    containerId = 'sidebar-tabs'
  ) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const items = Mixudev.modules.sidebar.data || [];
    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      fragment.appendChild(createMenuItem(item));
    });

    container.replaceChildren(fragment);
    bindInteractions();
  };
})(window);

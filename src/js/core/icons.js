/* ==========================================================================
   CORE ICONS — Koleksi Inline SVG Minimalis & Konsisten
   Ikon dirancang ringan, tajam di layar DPI tinggi, dan mewarisi warna teks
   melalui `currentColor`.
   ========================================================================== */

(function initIcons(global) {
  'use strict';

  const Mixudev = global.Mixudev;

  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3"/>' +
      '<path d="M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>' +
      '</svg>',

    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="3" width="18" height="18" rx="5" ry="5"/>' +
      '<circle cx="12" cy="12" r="4"/>' +
      '<circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none"/>' +
      '</svg>',

    portfolio:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="7" width="18" height="13" rx="2"/>' +
      '<path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>' +
      '<path d="M3 13h18"/>' +
      '</svg>',

    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="3" width="18" height="18" rx="3"/>' +
      '<path d="M8 10.5v6"/>' +
      '<path d="M8 7.5v.01"/>' +
      '<path d="M12 16.5v-6"/>' +
      '<path d="M12 13a2.5 2.5 0 0 1 5 0v3.5"/>' +
      '</svg>',

    externalLink:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="7" y1="17" x2="17" y2="7"/>' +
      '<polyline points="8 7 17 7 17 16"/>' +
      '</svg>',

    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/>' +
      '<line x1="3" y1="12" x2="21" y2="12"/>' +
      '<path d="M12 3a14 14 0 0 1 0 18"/>' +
      '<path d="M12 3a14 14 0 0 0 0 18"/>' +
      '</svg>',

    fallbackLink:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/>' +
      '<line x1="3" y1="12" x2="21" y2="12"/>' +
      '<path d="M12 3a14 14 0 0 1 0 18"/>' +
      '<path d="M12 3a14 14 0 0 0 0 18"/>' +
      '</svg>',
  };

  /**
   * Ambil elemen SVG berdasarkan nama ikon.
   * @param {string} name
   * @returns {string}
   */
  Mixudev.core.getIcon = function getIcon(name) {
    return ICONS[name] || ICONS.fallbackLink;
  };
})(window);

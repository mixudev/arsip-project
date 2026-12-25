/* ==========================================================================
   CORE NAMESPACE & SAFE DOM UTILITIES
   Inisialisasi namespace global `window.Mixudev` agar arsitektur modular
   monolith berjalan mulus baik lewat double-click (file://) maupun server.
   ========================================================================== */

(function initNamespace(global) {
  'use strict';

  const Mixudev = (global.Mixudev = global.Mixudev || {});

  Mixudev.core = Mixudev.core || {};
  Mixudev.modules = Mixudev.modules || {};

  /**
   * Pastikan URL hanya menggunakan skema aman (http/https/mailto)
   * sebelum dipasang ke atribut href.
   * @param {string} rawUrl
   * @returns {string}
   */
  Mixudev.core.sanitizeUrl = function sanitizeUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return '#';
    const trimmed = rawUrl.trim();
    if (!trimmed) return '#';

    if (
      trimmed.startsWith('https://') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('mailto:') ||
      trimmed.startsWith('./') ||
      trimmed.startsWith('/')
    ) {
      return trimmed;
    }

    return '#';
  };

  /**
   * Format tampilan teks URL repo agar ringkas & rapi di bar footer kartu.
   * Jika `customDisplay` diisi, gunakan itu; jika tidak, hilangkan `https://`
   * dan slash akhir supaya lebih bersih dibaca.
   * @param {string} url
   * @param {string} [customDisplay]
   * @returns {string}
   */
  Mixudev.core.formatDisplayUrl = function formatDisplayUrl(url, customDisplay) {
    if (typeof customDisplay === 'string' && customDisplay.trim()) {
      return customDisplay.trim();
    }
    if (typeof url !== 'string') return '';
    return url
      .trim()
      .replace(/^https?:\/\//i, '')
      .replace(/\/+$/, '');
  };

  /**
   * Buat elemen HTML dengan aman menggunakan textContent (anti-XSS).
   * @param {string} tag
   * @param {Object} [options]
   * @returns {HTMLElement}
   */
  Mixudev.core.createElement = function createElement(tag, options = {}) {
    const el = document.createElement(tag);

    if (options.className) {
      el.className = options.className;
    }

    if (options.text !== undefined) {
      el.textContent = String(options.text);
    }

    if (options.attrs && typeof options.attrs === 'object') {
      Object.entries(options.attrs).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          el.setAttribute(key, String(value));
        }
      });
    }

    return el;
  };
})(window);

/* ==========================================================================
   PROJECTS MODULE — Store & API Manajemen State
   Menyediakan operasi terstruktur: getAll, getById, add, update, remove,
   reset, dan subscribe agar tampilan otomatis diperbarui saat data berubah.
   ========================================================================== */

(function initProjectsStore(global) {
  'use strict';

  const Mixudev = global.Mixudev;
  Mixudev.modules.projects = Mixudev.modules.projects || {};

  const initialSeed = Array.isArray(Mixudev.modules.projects.initialData)
    ? Mixudev.modules.projects.initialData
    : [];

  let state = initialSeed.map((item) => ({ ...item }));
  const listeners = new Set();

  function notify() {
    const snapshot = getAll();
    listeners.forEach((callback) => {
      callback(snapshot);
    });
  }

  function normalizeProject(project) {
    if (!project || typeof project !== 'object') {
      throw new Error('Data project harus berupa objek.');
    }

    const title = String(project.title || '').trim();
    if (!title) {
      throw new Error('Field "title" wajib diisi.');
    }

    const id =
      String(project.id || '').trim() ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') +
        '-' +
        Date.now().toString(36);

    const rawWebsite =
      typeof project.websiteUrl === 'string'
        ? project.websiteUrl.trim()
        : typeof project.url === 'string'
          ? project.url.trim()
          : '';
    const rawGithub =
      typeof project.githubUrl === 'string'
        ? project.githubUrl.trim()
        : typeof project.url === 'string' && project.url.includes('github.com')
          ? project.url.trim()
          : '';

    const rawCategory = String(project.category || 'project')
      .trim()
      .toLowerCase();

    return {
      id,
      category: rawCategory || 'project',
      title,
      description: String(project.description || '').trim(),
      websiteUrl: rawWebsite,
      githubUrl: rawGithub,
      displayRepo: project.displayRepo
        ? String(project.displayRepo).trim()
        : project.displayUrl
          ? String(project.displayUrl).trim()
          : undefined,
    };
  }

  function getAll() {
    return state.map((item) => ({ ...item }));
  }

  function getById(id) {
    const found = state.find((item) => item.id === id);
    return found ? { ...found } : null;
  }

  /**
   * Tambahkan project baru ke daftar dan render ulang otomatis.
   * @param {{id?: string, title: string, description?: string, url: string, displayUrl?: string}} project
   * @param {{prepend?: boolean}} [options]
   * @returns {Object}
   */
  function add(project, options = {}) {
    const normalized = normalizeProject(project);

    if (state.some((item) => item.id === normalized.id)) {
      throw new Error(`Project dengan id "${normalized.id}" sudah ada.`);
    }

    if (options.prepend) {
      state.unshift(normalized);
    } else {
      state.push(normalized);
    }

    notify();
    return { ...normalized };
  }

  /**
   * Hapus project berdasarkan id dan render ulang otomatis.
   * @param {string} id
   * @returns {boolean} true jika berhasil dihapus
   */
  function remove(id) {
    const before = state.length;
    state = state.filter((item) => item.id !== id);
    const removed = state.length < before;

    if (removed) {
      notify();
    }

    return removed;
  }

  /**
   * Perbarui sebagian data project berdasarkan id.
   * @param {string} id
   * @param {Partial<{title: string, description: string, url: string, displayUrl: string}>} patch
   * @returns {Object|null}
   */
  function update(id, patch) {
    const index = state.findIndex((item) => item.id === id);
    if (index === -1 || !patch || typeof patch !== 'object') return null;

    const current = state[index];
    const updated = {
      ...current,
      ...patch,
      id: current.id, // id tetap konsisten
    };

    state[index] = updated;
    notify();
    return { ...updated };
  }

  /**
   * Kembalikan daftar project ke data awal di projects.data.js.
   */
  function reset() {
    state = initialSeed.map((item) => ({ ...item }));
    notify();
  }

  function subscribe(listener) {
    if (typeof listener !== 'function') return () => {};
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  const store = {
    getAll,
    getById,
    add,
    remove,
    update,
    reset,
    subscribe,
  };

  Mixudev.modules.projects.store = store;
  // Alias ringkas agar mudah dipanggil: Mixudev.projects.add(...) / .remove(...)
  Mixudev.projects = store;
})(window);

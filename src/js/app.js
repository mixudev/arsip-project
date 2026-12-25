/* ==========================================================================
   APP BOOTSTRAPPER — Modular Monolith Entry Point
   Menginisialisasi modul sidebar & modul projects setelah DOM siap.
   ========================================================================== */

(function bootstrapApp(global) {
  'use strict';

  const Mixudev = global.Mixudev;

  function init() {
    if (!Mixudev || !Mixudev.modules) return;

    const { sidebar, projects } = Mixudev.modules;

    // 1. Render sidebar navigasi vertikal kiri dengan ikon
    if (sidebar && typeof sidebar.render === 'function') {
      sidebar.render('sidebar-tabs');
    }

    // 2. Render arsip project & sinkronkan setiap perubahan store
    if (
      projects &&
      projects.store &&
      typeof projects.render === 'function'
    ) {
      projects.render(projects.store.getAll(), 'projects-grid');
      projects.store.subscribe((updatedProjects) => {
        projects.render(updatedProjects, 'projects-grid');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})(window);

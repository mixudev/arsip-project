/* ==========================================================================
   SIDEBAR MODULE — Data Tautan Profil Asli
   Ubah URL atau urutan tab sidebar kiri cukup dari file ini.
   Pilihan icon tersedia: 'github' | 'instagram' | 'portfolio' | 'linkedin'
   ========================================================================== */

(function initSidebarData(global) {
  'use strict';

  const Mixudev = global.Mixudev;
  Mixudev.modules.sidebar = Mixudev.modules.sidebar || {};

  Mixudev.modules.sidebar.data = [
    {
      id: 'github',
      label: 'GITHUB',
      icon: 'github',
      url: 'https://github.com/mixudev',
      ariaLabel: 'Buka profil GitHub Mixudev',
    },
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      icon: 'instagram',
      url: 'https://www.instagram.com/lazz_mxt/',
      ariaLabel: 'Buka profil Instagram lazz_mxt',
    },
    {
      id: 'portfolio',
      label: 'PORTOFOLIO',
      icon: 'portfolio',
      url: 'https://lazuardimandegar.vercel.app/',
      ariaLabel: 'Buka website portofolio Lazuardi Mandegar',
    },
    {
      id: 'linkedin',
      label: 'LINKEDIN',
      icon: 'linkedin',
      url: 'https://www.linkedin.com/in/lazuardi-mandegar-613320397',
      ariaLabel: 'Buka profil LinkedIn Lazuardi Mandegar',
    },
  ];
})(window);

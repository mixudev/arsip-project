/* ==========================================================================
   PROJECTS MODULE — KATEGORI & DATA ASLI (WEBSITE, PACKAGE, PROJECT)
   --------------------------------------------------------------------------
   Ini adalah FILE UTAMA untuk mengelola daftar arsip yang tampil di web.

   CARA MENAMBAH ITEM BARU:
   Tambahkan objek baru ke dalam array `initialData` di bawah ini.
   Pilih `category` sesuai bagian yang diinginkan:
   - 'website' → tampil di bagian WEBSITE
   - 'package' → tampil di bagian PACKAGE
   - 'project' → tampil di bagian PROJECT

   Contoh item:
   {
     id: 'nama-unik',
     category: 'website',
     title: 'Nama Item',
     description: 'Deskripsi singkat (maks. ideal 2-3 baris).',
     websiteUrl: 'https://demo.vercel.app/',         // opsional
     githubUrl: 'https://github.com/mixudev/repo',   // opsional
   },

   CARA MENGHAPUS ITEM:
   Hapus (atau jadikan komentar `//`) objek dari array `initialData`,
   lalu simpan file dan refresh browser. Jumlah total & per kategori
   akan terhitung otomatis.

   TIPS DINAMIS VIA CONSOLE:
   - Mixudev.projects.add({ id, category, title, description, websiteUrl, githubUrl })
   - Mixudev.projects.remove('id-item')
   - Mixudev.projects.update('id-item', { title: 'Judul Baru' })
   - Mixudev.projects.getAll()
   ========================================================================== */

(function initProjectsData(global) {
  'use strict';

  const Mixudev = global.Mixudev;
  Mixudev.modules.projects = Mixudev.modules.projects || {};

  // Daftar & urutan pemisah kategori
  Mixudev.modules.projects.categories = [
    {
      id: 'website',
      label: 'Website',
    },
    {
      id: 'package',
      label: 'Package',
    },
    {
      id: 'project',
      label: 'Project',
    },
  ];

  // Data asli arsip Mixudev
  Mixudev.modules.projects.initialData = [
    // --- WEBSITE ---
    {
      id: 'droplink-rtc',
      category: 'website',
      title: 'DropFiles RTC',
      description:
        'Transfer file peer-to-peer langsung antar perangkat via browser menggunakan WebRTC DataChannel. Tanpa akun, database, atau cloud storage.',
      websiteUrl: 'https://rtc-sync-files.vercel.app/',
      githubUrl: 'https://github.com/mixudev-labs/DropFiles_RTCServer',
    },
    {
      id: 'todolist-barang',
      category: 'website',
      title: 'Todolist',
      description:
        'Aplikasi web Daftar Barang ringan dan praktis untuk mencatat serta memantau kebutuhan harian secara cepat.',
      websiteUrl: 'https://todolist-ten-theta-63.vercel.app/',
      githubUrl: '',
    },
    {
      id: 'jadwal-sholat',
      category: 'website',
      title: 'Jadwal Sholat',
      description:
        'Aplikasi web untuk melihat jadwal sholat harian dengan antarmuka sederhana dan mudah digunakan.',
      websiteUrl: 'https://jadwal-sholat-omega.vercel.app/',
      githubUrl: 'https://github.com/mixudev-labs/jadwal-sholat',
    },
    {
      id: 'qr-generator',
      category: 'website',
      title: 'QR Generator',
      description:
        'Aplikasi web untuk membuat kode QR dengan cepat dan mudah langsung dari browser.',
      websiteUrl: 'https://qr-generator-nine-drab.vercel.app/',
      githubUrl: 'https://github.com/mixudev-labs/QR-Generator',
    },
    {
      id: 'password-generator',
      category: 'website',
      title: 'Password Generator',
      description:
        'Aplikasi web untuk membuat password yang kuat dan aman dengan cepat langsung dari browser.',
      websiteUrl: 'https://cipher-key-pi.vercel.app/',
      githubUrl: 'https://github.com/mixudev-labs/Password-Generator',
    },
    {
      id: 'timer-stopwatch',
      category: 'website',
      title: 'Timer Stopwatch',
      description:
        'Aplikasi web untuk mengatur timer dan stopwatch dengan antarmuka sederhana langsung dari browser.',
      websiteUrl: 'https://kronos-iota-nine.vercel.app/',
      githubUrl: 'https://github.com/mixudev-labs/Timer-Stopwatch',
    },

    // --- PACKAGE ---
    {
      id: 'laravel-authentication',
      category: 'package',
      title: 'Laravel Authentication',
      description:
        'Package autentikasi modular untuk aplikasi Laravel 11–13. Dirancang untuk web, REST API, SPA, hingga arsitektur multi-tenant.',
      websiteUrl: '',
      githubUrl: 'https://github.com/mixudev/package_LaravelAuthentication',
    },
    {
      id: 'laravel-security-defense',
      category: 'package',
      title: 'Laravel Security Defense',
      description:
        'Package pertahanan keamanan real-time (mixudev/security-defense) untuk Laravel sebagai perisai proaktif dan penjaga integritas data.',
      websiteUrl: '',
      githubUrl: 'https://github.com/mixudev/package_LaravelSecurityDefense',
    },
    {
      id: 'laravel-timezone',
      category: 'package',
      title: 'Laravel Timezone',
      description:
        'Sistem resolusi dan konversi timezone otomatis client-first (mixudev/laravel-timezone) tanpa migrasi database atau API eksternal.',
      websiteUrl: '',
      githubUrl: 'https://github.com/mixudev/Package_LaravelTimezone',
    },

    // --- PROJECT ---
    {
      id: 'mixuauth',
      category: 'project',
      title: 'MixuAuth',
      description:
        'Platform Identity Provider (IdP) berbasis Laravel 13 untuk manajemen identitas terpusat, pendaftaran, MFA, dan otorisasi.',
      websiteUrl: '',
      githubUrl: 'https://github.com/mixudev/mixuauth',
    },
    {
      id: 'flavorise',
      category: 'project',
      title: 'Flavorise',
      description:
        'Aplikasi Point of Sale (POS) berbasis Laravel Blade yang dilengkapi fitur manajemen shift karyawan untuk operasional kasir.',
      websiteUrl: '',
      githubUrl: 'https://github.com/mixudev/flavorise',
    },
    {
      id: 'cbt-exam',
      category: 'project',
      title: 'CBT-Exam',
      description:
        'Platform sistem ujian dan evaluasi pembelajaran SMA berbasis web untuk siswa, guru, pengawas, dan administrator sekolah.',
      websiteUrl: '',
      githubUrl: 'https://github.com/mixudev-labs/CBT-Exam',
    },
  ];
})(window);

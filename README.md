# MIXUDEV — Arsip Project by Lazuardi Mandegar

Halaman arsip project statis bergaya editorial-minimalis yang dibangun **sesuai wireframe** dengan polesan palet warna ergonomis, sidebar tab vertikal berikon, serta arsitektur **Modular Monolith** menggunakan HTML, CSS modular, dan JavaScript murni (tanpa build tool, langsung jalan baik dibuka lewat double-click `file://` maupun web server).

## Struktur Folder (Modular Monolith)

```text
MIXUDEV/
├── index.html                                # Entry point semantik & aksesibel
├── README.md                                 # Dokumentasi proyek & panduan manajemen data
└── src/
    ├── css/
    │   ├── base/
    │   │   ├── tokens.css                    # Design tokens (palet warna, font, spasi, border)
    │   │   ├── reset.css                     # Reset CSS modern & aksesibilitas
    │   │   └── typography.css                # Skala tipografi & hierarki teks
    │   ├── layout/
    │   │   ├── shell.css                     # Layout workspace & grid 4 kolom
    │   │   └── responsive.css                # Breakpoint desktop, laptop, tablet, mobile
    │   └── components/
    │       ├── header.css                    # Banner MIXUDEV + double-line divider strip
    │       ├── sidebar.css                   # Tab vertikal chamfered + ikon + animasi hover
    │       └── project-card.css              # Kartu project, ikon ↗, bar URL footer, empty state
    └── js/
        ├── core/
        │   ├── namespace.js                  # Namespace global & helper DOM aman (anti-XSS)
        │   └── icons.js                      # Koleksi inline SVG ikon minimalis
        ├── modules/
        │   ├── sidebar/
        │   │   ├── sidebar.data.js           # Konfigurasi tautan & label sidebar kiri
        │   │   └── sidebar.renderer.js       # Renderer tab vertikal
        │   └── projects/
        │       ├── projects.data.js          # File utama tambah / edit / hapus project
        │       ├── projects.store.js         # State & API (add, remove, update, reset)
        │       └── projects.renderer.js      # Renderer grid kartu project + empty state
        └── app.js                            # Bootstrapper aplikasi
```

## Cara Menambah & Menghapus Project

Buka file [`src/js/modules/projects/projects.data.js`](src/js/modules/projects/projects.data.js):

- **Tambah item:** tambahkan objek baru ke array `Mixudev.modules.projects.initialData` dan pilih `category` (`'website'`, `'package'`, atau `'project'`):
  ```js
  {
    id: 'nama-unik-project',
    category: 'project', // 'website' | 'package' | 'project'
    title: 'Nama Project',
    description: 'Deskripsi singkat project (ideal 2–3 baris).',
    websiteUrl: 'https://demo.vercel.app/',
    githubUrl: 'https://github.com/mixudev/nama-repo',
  },
  ```
- **Hapus item:** hapus objek dari array `initialData`, lalu simpan dan refresh browser (jumlah total & per kategori otomatis terhitung ulang).
- **Ubah secara dinamis lewat DevTools Console:**
  ```js
  Mixudev.projects.add({
    id: 'demo-baru',
    category: 'website',
    title: 'Demo Baru',
    description: 'Contoh item yang ditambahkan lewat API JS.',
    websiteUrl: 'https://demo-baru.vercel.app/',
    githubUrl: 'https://github.com/mixudev/demo-baru',
  });

  Mixudev.projects.remove('demo-baru');
  Mixudev.projects.update('mixuauth', { title: 'MixuAuth v2' });
  Mixudev.projects.reset();
  ```

## Cara Mengubah Tautan Sidebar Kiri

Buka file [`src/js/modules/sidebar/sidebar.data.js`](src/js/modules/sidebar/sidebar.data.js) dan sesuaikan nilai `url` atau `label`.

## Riset Palet Warna Ergonomis (*Fresh Alabaster & Botanical Sage*)

Palet diperbarui dari warm-stone pekat (yang pada sebagian layar terasa keabu-abuan/kusam) menjadi **alabaster bersih dengan sentuhan botanical sage tipis** — tetap lembut tanpa silau `#FFFFFF`/`#000000`, namun jauh lebih segar dan modern:

| Token | Warna | Peran |
| :--- | :--- | :--- |
| `--color-canvas` | `#F7F7F4` | Latar halaman off-white segar |
| `--color-header-bg` | `#EDF2EE` | Banner header & tab sidebar (sage mist tipis) |
| `--color-card-bg` | `#FEFEFC` | Badan kartu porcelain paper bersih |
| `--color-card-footer` | `#EEF2EF` | Bar repo GitHub selaras header |
| `--color-ink-primary` | `#1C2320` | Judul & teks utama (kontras 14.1:1–15.9:1) |
| `--color-ink-secondary` | `#4B5751` | Deskripsi project (kontras 6.7:1–7.5:1) |
| `--color-ink-muted` | `#5A6660` | Meta, indeks, footer teks (kontras 5.6:1–5.9:1) |
| `--color-accent` | `#265341` | Deep Botanical Pine untuk hover & focus (kontras 8.4:1) |

Prinsip utamanya:
1. **Positive polarity (mode terang)** memberi akuitas baca dan akurasi lebih tinggi untuk teks rapat (Buchner et al., 2009; Piepenbrock, Mayr, Mund & Buchner, 2013 & 2014).
2. **Menghindari kontras ekstrem 21:1** (`#000000` di atas `#FFFFFF`) guna menekan *glare* dan *halation* pada layar bercahaya.
3. **Nada hangat off-white** mengurangi hamburan cahaya biru tanpa mengorbankan standar aksesibilitas **WCAG AA/AAA**.

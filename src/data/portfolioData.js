// ============================================================================
// EDIT FILE INI SAJA UNTUK MENGUBAH SEMUA ISI PORTFOLIO KAMU!
// ============================================================================

export const PROFILE = {
  name: 'Diva Zahra Fakhirah',
  shortName: 'Diva Zahra Fakhirah',
  role: 'Information Systems & Data / ERP Enthusiast',
  availability: 'Open to Full-Time Opportunities',
  location: 'Bekasi, Indonesia',
  headline: 'Membangun sistem informasi, analisis data, dan solusi web yang terstruktur & berdampak.',
  summary:
    'Lulusan D3 Rekayasa Perangkat Lunak Aplikasi dari Telkom University dan mahasiswa S1 Sistem Informasi BINUS Online. Berpengalaman dalam pengembangan web, technical writing, konsultan keamanan ISO/IEC 27001:2022, serta operasional ERP & keuangan.',
  email: 'dvazahr31@gmail.com',
  github: 'https://github.com/divazahra',
  linkedin: 'https://linkedin.com/in/divazahrafakhirah',
};

export const EDUCATION = [
  {
    period: '2026 — Sekarang',
    degree: 'S1 Information Systems',
    institution: 'BINUS Online — Bina Nusantara University',
    status: 'On-going',
    gpa: null,
    description:
      'Memperdalam analisis proses bisnis enterprise (Enterprise Business Process), tata kelola sistem informasi, serta manajemen basis data.',
    highlights: ['Enterprise Business Process', 'Database & Information Management'],
  },
  {
    period: '2023 — 2026',
    degree: 'D3 Rekayasa Perangkat Lunak Aplikasi',
    institution: 'Telkom University — Fakultas Ilmu Terapan',
    status: 'Graduated',
    gpa: 'IPK 3.88 / 4.00',
    description:
      'Fokus pada rekayasa aplikasi web & mobile, pengujian perangkat lunak, dokumentasi teknis, serta penelitian NLP yang dipublikasikan pada konferensi internasional terindeks Scopus.',
    highlights: ['Cum Laude / IPK 3.88', 'IEEE Student Branch R&D',  'Himpunan Mahasiswa D3 Rekayasa Perangkat Lunak Aplikasi'],
  },
];

export const EXPERIENCES = [
    {
    period: 'Des 2026 — Sekarang',
    role: 'Pengelola Data dan Informasi (Penyelenggara)',
    company: 'BBPVP Bekasi',
    location: 'Bekasi',
    description:
      'Mengelola, memvalidasi, dan merekapitulasi data administrasi serta informasi penyelenggaraan program, mendukung kelancaran teknis kegiatan, menyusun laporan rekapitulasi, dan merapikan dokumentasi arsip.',
    tags: ['Data Management', 'Information Reporting', 'Event Administration', 'Documentation'],
  },
  {
    period: 'Sep 2026 — Des 2026',
    role: 'Finance & Accounting Staff Intern',
    company: 'PT Strivechem Indonesia',
    location: 'Cikarang',
    description:
      'Mengelola alur Accounts Payable (AP), Accounts Receivable (AR), invoicing, pencatatan Bill of Materials (BOM), serta perhitungan pajak PPh 23 menggunakan sistem ERP Odoo dan Accurate.',
    tags: ['Odoo ERP', 'Accurate', 'AP / AR', 'BOM', 'PPh 23'],
  },
  {
    period: 'Mei 2026 — Sep 2026',
    role: 'Assistant IT Developer Intern',
    company: 'PT Jeap Karya Asih',
    location: 'Bekasi',
    description:
      'Membantu pengembangan fitur frontend & backend aplikasi web, penyusunan artikel SEO website perusahaan, pengelolaan tracking data proyek, serta pendampingan dokumentasi audit ISO/IEC 27001:2022.',
    tags: ['Web Development', 'ISO/IEC 27001', 'SEO', 'Project Tracking'],
  },
  {
    period: 'Agu 2025 — Agu 2026',
    role: 'Technical Writer Intern',
    company: 'CoE Smart City — Telkom University',
    location: 'Bandung (Remote)',
    description:
      'Menyusun Developer & User Manual Book terstandarisasi, melakukan refactoring Clean Code, mengotomatisasi dokumentasi kode dengan phpDocumentor, serta pengujian fungsional pada Web Monitor PA & Penilaian Mobpro.',
    tags: ['Technical Writing', 'Clean Code', 'phpDocumentor', 'QA Manual'],
  },
  {
    period: 'Agu 2024 — Jan 2025',
    role: 'Digital Design, Computer Networks & Mobile Practicum Assistant',
    company: 'Fakultas Ilmu Terapan — Telkom University',
    location: 'Bandung',
    description:
      'Membimbing lebih dari 100 mahasiswa dalam praktikum Desain Digital dan Pemrograman Mobile Android menggunakan Android Studio dan Kotlin.',
    tags: ['Kotlin', 'Android Studio', 'Cisco', 'UI/UX', 'Mentoring'],
  },
];

// Taruh foto horizontal (rasio 16:9) di folder public/images/projects/
export const PROJECTS = [
  {
    title: 'Cross-Platform Sentiment Analysis of Indonesia LPDP Scholarship Policies',
    category: 'Scopus Research',
    image: 'src/public/images/Cross-Platform Sentiment Analysis of Indonesias LPDP Scholarship Policies.png',
    description:
      'Studi komparatif analisis sentimen kebijakan beasiswa LPDP lintas platform media sosial. Dipublikasikan pada jurnal ilmiah internasional terindeks Scopus (2026).',
    tech: ['Python', 'IndoRoBERTa', 'Sentiment Analysis'],
    liveUrl: 'https://ieeexplore.ieee.org/document/11620760',
  },
  {
    title: 'Web Monitor PA & Penilaian Mobpro',
    category: 'Web System & Technical Docs',
    image: 'src/public/images/Dokumentasi.jpg',
    description:
      'Menerapkan clean code refactoring, menyusun user guide dan developer manual, serta menghasilkan dokumentasi kode otomatis menggunakan phpDocumentor.',
    tech: ['PHP', 'Laravel', 'MySQL', 'phpDocumentor'],
  },
  {
    title: 'Nykara HRIS',
    category: 'Internal HR System',
    images: [
      'src/public/images/1.png',
      'src/public/images/2.png',
      'src/public/images/3.png',
    ],
    description:
      'Sistem Human Resource Information System (HRIS) internal untuk pengelolaan data karyawan dan operasional SDM.',
    tech: ['Web App', 'HRIS', 'Database'],
  },
  {
    title: 'Jeap Karya Asih Company Profile',
    category: 'Company Profile Website/ SEO',
    images: [
      'src/public/images/6.png',
      'src/public/images/5.png',
      'src/public/images/4.png',
    ],
    description:
      'Website company profile untuk menampilkan profil perusahaan, layanan, informasi kontak, serta dokumentasi aktivitas PT Jeap Karya Asih.',
    tech: ['Web Development', 'Company Profile', 'SEO'],
    liveUrl: 'https://www.jeapkaryaasih.co.id/services/',
  },
  {
    title: 'ISO/IEC 27001:2022 Konsultan',
    category: 'IT Governance & Security',
    image: 'src/public/images/Konsultan 1.png',
    description:
      'Penyusunan matriks kontrol keamanan informasi, SOP operasional IT, dan dokumentasi bukti audit untuk mendukung sertifikasi ISO/IEC 27001 klien.',
    tech: ['ISO 27001', 'Risk Assessment', 'IT Audit', 'Documentation'],
    liveUrl: 'https://www.instagram.com/p/DddrPgNn0Xu/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    title: 'Public Sentiment Dynamics on the Iran-US Conflict',
    category: 'Scopus Research',
    image: 'src/public/images/Public Sentiment Dynamics on the Iran-US Conflict.png',
    description:
      'Penelitian analisis dinamika sentimen publik terkait konflik Iran-AS. Dipublikasikan pada jurnal ilmiah internasional terindeks Scopus (2026).',
    tech: ['Python', 'IndoRoBERTa', 'Hugging Face', 'Pandas'],
    tech: ['Python', 'Sentiment Analysis', 'NLP', 'Data Visualization'],
    liveUrl: 'https://ieeexplore.ieee.org/document/11754750',
  },
  {
    title: 'ISO/IEC 27001:2022 Konsultan',
    category: 'IT Governance & Security',
    image: 'src/public/images/Konsultan 2.png',
    description:
      'Penyusunan matriks kontrol keamanan informasi, SOP operasional IT, dan dokumentasi bukti audit untuk mendukung sertifikasi ISO/IEC 27001 klien.',
    tech: ['ISO 27001', 'Risk Assessment', 'IT Audit', 'Documentation'],
    liveUrl: 'https://www.instagram.com/p/Db2b38KkvHO/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
];

// Taruh 3 gambar poster karya kamu (rasio portrait A4 / 3:4) di public/images/posters/
export const POSTERS = [
  {
    title: 'Poster Karya #1 — Infografis',
    category: 'Event Poster Design',
    year: '2026',
    image: 'src/public/images/jejak.jpeg',
    description: 'Poster konsep sistem informasi dan rancangan solusi bisnis.',
  },
  {
    title: 'Poster Karya #2 — Business Plan',
    category: 'Proposal Cover Design',
    year: '2025',
    image: 'src/public/images/bpc.png',
    description: 'Poster konsep sistem informasi dan rancangan solusi bisnis..',
  },
  {
    title: 'Poster Karya #3 — Business Plan',
    category: 'Proposal Cover Design',
    year: '2025',
    image: 'src/public/images/calmind.png',
    description: 'Poster konsep sistem informasi dan rancangan solusi bisnis.',
  },
];

// Logo otomatis diambil dari CDN Devicon / SimpleIcons
export const TECH_CAROUSEL_ROW_1 = [
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg', invert: true },
  { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg' },
  { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
  { name: 'Kotlin', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg' },
  { name: 'Android Studio', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/androidstudio/androidstudio-original.svg' },
];

export const TECH_CAROUSEL_ROW_2 = [
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg', invert: true },
  { name: 'Accurate', icon:'src/public/images/acc.png'},
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'Git & GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
  { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
  { name: 'Odoo ERP', icon: 'https://cdn.simpleicons.org/odoo/A24689' },
];

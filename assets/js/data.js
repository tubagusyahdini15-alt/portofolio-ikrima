/* ============================================================
   DATA PORTOFOLIO IKRIMA
   Semua isi website ada di file ini. Edit teks di sini,
   simpan, refresh browser — tampilan langsung berubah.
   Foto: isi photoUrl dengan path/URL foto, mis. "assets/img/ikrima.jpg"
   Karya: isi image dengan path/URL gambar; link untuk satu URL karya,
   atau links: [{ label, url }, ...] bila satu kartu punya beberapa karya.
   ============================================================ */

window.PORTFOLIO = {
  profile: {
    name: "Ikrima",
    degree: "S.Sos.",
    headline: "Reporter & praktisi komunikasi kreatif",
    roles: ["Reporter", "Voice Over", "Content Creator", "Koordinator Talent"],
    bio: "Reporter dan praktisi komunikasi kreatif dengan pengalaman jurnalistik lapangan, penulisan naskah, voice over, konten digital, serta koordinasi produksi dan acara. Bekerja di persimpangan berita, cerita, dan layar — dari liputan di lapangan sampai konten yang tampil di feed.",
    statement:
      "Saya turun ke lapangan untuk mendengar, mengolah fakta menjadi cerita, lalu menyampaikannya ke layar — dengan suara, tulisan, dan gambar yang jujur.",
    education:
      "Sarjana Komunikasi dan Penyiaran Islam (S.Sos.) — UIN Sultan Maulana Hasanuddin Banten, lulus 2026.",
    educationDetail: {
      degree: "S.Sos.",
      program: "Sarjana Komunikasi dan Penyiaran Islam",
      school: "Universitas Islam Negeri Sultan Maulana Hasanuddin Banten",
      year: "Lulus 2026",
    },
    status:
      "Terbuka untuk peluang di jurnalistik, voice over, konten digital, dan koordinasi produksi/acara.",
    instagram: "Ikriemaa_",
    instagramUrl: "https://instagram.com/Ikriemaa_",
    email: "ikrima774@gmail.com",
    contacts: [
      { label: "Instagram", handle: "@Ikriemaa_", url: "https://instagram.com/Ikriemaa_" },
      { label: "TikTok", handle: "@ikrimanis", url: "https://www.tiktok.com/@ikrimanis" },
      { label: "LinkedIn", handle: "Ikrima", url: "https://www.linkedin.com/in/ikrima-226bb731b" },
      { label: "Email", handle: "ikrima774@gmail.com", url: "mailto:ikrima774@gmail.com" },
      { label: "WhatsApp", handle: "+62 852-1337-4290", url: "https://wa.me/6285213374290" },
    ],
    photoUrl: "assets/img/profile-2.jpg",
    photoAlt: "Foto profil Ikrima",
    location: "Banten, Indonesia",
  },

  /* Angka turunan dari data di bawah (bukan capaian karangan) */
  stats: [
    { value: 9, label: "peran & pengalaman" },
    { value: 7, label: "organisasi & komunitas" },
    { value: 4, label: "bidang kompetensi" },
    { value: 2026, label: "tahun lulus S.Sos.", plain: true },
  ],

  ticker: [
    "Liputan lapangan",
    "Wawancara narasumber",
    "Naskah berita",
    "Voice over",
    "Konten media sosial",
    "Produksi audiovisual",
    "Koordinasi talent",
    "Administrasi organisasi",
  ],

  experiences: [
    {
      role: "Reporter",
      org: "Banten TV",
      period: "Juli 2026 – Sekarang",
      group: "utama",
      description:
        "Peliputan langsung di lapangan, wawancara narasumber, dokumentasi foto dan video, penyusunan naskah berita, serta koordinasi dengan tim redaksi dan produksi.",
      tags: ["Liputan", "Wawancara", "Naskah berita"],
    },
    {
      role: "Sekretaris",
      org: "BAKAT Community",
      period: "2026 – Sekarang",
      group: "utama",
      description:
        "Kesekretariatan dan koordinasi administrasi program BAKAT Community, wadah pengembangan talenta kreatif di bawah Banten TV.",
      tags: ["Administrasi", "Koordinasi program"],
    },
    {
      role: "Voice Over",
      org: "Konten Talking Head Banten TV",
      period: "2026 – Sekarang",
      group: "utama",
      description:
        "Pengisian suara untuk konten Talking Head Banten TV yang dipublikasikan melalui media sosial, menyesuaikan penyampaian dengan karakter dan tujuan materi.",
      tags: ["Narasi", "Konten digital"],
    },
    {
      role: "Content Creator",
      org: "AMH WO Organizer",
      period: "2026 – Sekarang",
      group: "utama",
      description:
        "Pengembangan ide konten, desain visual dengan Canva, dan penyuntingan video dengan CapCut untuk publikasi media sosial.",
      tags: ["Canva", "CapCut", "Media sosial"],
    },
    {
      role: "Kru Produksi",
      org: "Kremov Picture",
      period: "2024 – Sekarang",
      group: "produksi",
      description:
        "Terlibat dalam kegiatan produksi audiovisual dan berkolaborasi dengan tim dalam mendukung pelaksanaan proyek kreatif.",
      tags: ["Produksi audiovisual", "Kerja tim"],
    },
    {
      role: "Wardrobe",
      org: "Produksi Film Daan Mogot",
      period: "2026",
      group: "produksi",
      description:
        "Menyiapkan dan mengelola kebutuhan busana talent selama proses produksi film, berkoordinasi dengan talent dan tim produksi.",
      tags: ["Wardrobe", "Film"],
    },
    {
      role: "Koordinator Talent",
      org: "Festival Film Banten 2026",
      period: "2026",
      group: "produksi",
      description:
        "Mengordinasikan kelompok tari pengisi acara — komunikasi, jadwal, kesiapan, dan urutan penampilan selama festival berlangsung.",
      tags: ["Koordinasi talent", "Festival"],
    },
    {
      role: "Karyawan Paruh Waktu",
      org: "OI! Cafe and Pastry",
      period: "November 2025 – Januari 2026",
      group: "pendukung",
      description:
        "Mendukung operasional harian kafe dan pelayanan pelanggan dengan tanggung jawab dan kedisiplinan.",
      tags: ["Operasional", "Pelayanan"],
    },
    {
      role: "Relawan Kegiatan Sosial",
      org: "Kegiatan kemasyarakatan",
      period: "2024 – Sekarang",
      group: "pendukung",
      description:
        "Berpartisipasi dalam kegiatan sosial dan kerelawanan bersama masyarakat dan sesama relawan.",
      tags: ["Kerelawanan", "Komunitas"],
    },
  ],

  works: [
    {
      title: "Video Berita Banten TV",
      category: "Jurnalistik",
      outlet: "Banten TV",
      role: "Reporter",
      year: "2026",
      image: "https://i.ytimg.com/vi/tNMbZ9bPDJ4/hqdefault.jpg",
      // 15 liputan terkelompok: Berita, Info Banten, dan Lipsus.
      links: [
        { group: "Berita", label: "DPRD Kab. Tangerang Setujui Raperda tentang Desa", url: "https://youtu.be/tNMbZ9bPDJ4" },
        { group: "Berita", label: "DLHK Dorong Penghijauan dan Tertib Sampah lewat Korvei", url: "https://youtu.be/FXrKzADpHDk" },
        { group: "Berita", label: "Pemprov Banten dan Industri Siapkan Tenaga Kerja Lokal", url: "https://youtu.be/kYfrObExxxU" },
        { group: "Berita", label: "DPMPTSP Banten Fasilitasi Dialog Gubernur bersama Pelaku Industri", url: "https://youtu.be/lDRfGHJmDN8" },
        { group: "Berita", label: "DPRD dan Pemkab Tangerang Sepakati APBD 2027 Rp9 Triliun", url: "https://youtu.be/kfimKH2vYXU" },
        { group: "Berita", label: "UNTARA Wisuda 737 Lulusan pada Wisuda ke-VII 2026", url: "https://youtu.be/d-gAvV4pVwo" },
        { group: "Berita", label: "Dwi Chandra Budiman Resmi Jabat Camat Sepatan Timur", url: "https://youtu.be/cLdmRvl_uEQ" },
        { group: "Info Banten", label: "DPRD dan Pemkab Tangerang Sepakati APBD 2027 Rp9 Triliun", url: "https://youtu.be/8YIVDBYXsTI" },
        { group: "Info Banten", label: "DPRD Kab. Serang Ikuti Ziarah dan Istighosah HUT ke-500", url: "https://youtu.be/F1DvQfz02O4" },
        { group: "Lipsus", label: "UNTIRTA Kukuhkan 660 Wisudawan pada Wisuda Gelombang VII 2026", url: "https://youtu.be/YDrEkGkDZ5I" },
        { group: "Lipsus", label: "Dies Natalis UNTIRTA ke-45: Transformasi menuju Kampus Berkelanjutan", url: "https://youtu.be/0nMHBAxralI" },
        { group: "Lipsus", label: "BKN Dorong Transformasi ASN Kota Serang", url: "https://youtu.be/LgT2AIKrihw" },
        { group: "Lipsus", label: "RSUD Kota Serang Jalani Reakreditasi LARS DHP", url: "https://youtu.be/VV-kjykp9ik" },
        { group: "Lipsus", label: "Dindikbud Kota Serang Gelar Pawai dan Kreasi Panjang Mulud 1448 H", url: "https://youtu.be/FPLjUO5LTwU" },
        { group: "Lipsus", label: "Dindikbud Kota Serang Gelar Festival Tunas Bahasa Ibu 2026", url: "https://youtu.be/44JGIkxqRYg" },
      ],
      description:
        "Liputan berita lapangan untuk Banten TV: turun langsung ke lokasi peristiwa, menggali keterangan narasumber, dan mengolahnya menjadi materi pemberitaan yang sistematis dan informatif.",
      context:
        "Peristiwa dan isu aktual di lapangan yang perlu disampaikan secara cepat, akurat, dan mudah dipahami penonton.",
      process:
        "Pengamatan langsung dan wawancara narasumber, dokumentasi foto dan video, lalu penyusunan naskah berita berdasarkan fakta, berkoordinasi dengan tim redaksi dan produksi.",
      result:
        "File yang disertakan merupakan hasil sebagian kecil dari liputan yang sudah tayang di kanal Banten TV — disusun dengan memperhatikan ketepatan informasi dan kaidah jurnalistik.",
    },
    {
      title: "Talking Head Banten TV",
      category: "Voice Over",
      outlet: "Banten TV",
      role: "Voice Over",
      year: "2026",
      image: "assets/img/talking-head.jpg",
      imagePosition: "50% 30%",
      // Dua karya dalam satu kartu: isi url + label judul/topik tiap video.
      links: [
        { label: "Tonton: Cek Fakta Teh Botol Sosro", url: "https://www.instagram.com/reel/DfEvi8uT4sa/" },
        { label: "Tonton: Cek Fakta Pindah Instansi ASN", url: "https://www.instagram.com/reel/DgjfhmxxwLR/" },
      ],
      description:
        "Pengisian suara untuk konten Talking Head Banten TV yang dipublikasikan melalui media sosial.",
      context:
        "Konten informasi digital yang membutuhkan narasi suara yang jelas dan sesuai karakter materinya.",
      process:
        "Menyampaikan naskah sesuai kebutuhan informasi dalam konten dan menyesuaikan intonasi dengan tujuan materi.",
      result:
        "Konten Talking Head dengan penyampaian suara yang mendukung pesan informasi untuk penonton media sosial.",
    },
    {
      title: "Konten AMH WO Organizer",
      category: "Konten",
      outlet: "AMH WO Organizer",
      role: "Content Creator",
      year: "2026",
      image: "assets/img/amh-wo.jpg",
      imagePosition: "50% 35%",
      links: [
        { label: "Tonton: Wedding Organizer Starter Pack", url: "https://www.instagram.com/reel/DgjcC_IsVFq/" },
        { label: "Tonton: Testimoni Wedding Eka & Zakky", url: "https://www.instagram.com/reel/DgRL3ROM4WK/" },
        { label: "Tonton: The Wedding of Eka & Zakky", url: "https://www.instagram.com/reel/DgUZ7ttsofl/" },
      ],
      description:
        "Konten digital untuk publikasi dan komunikasi media sosial AMH WO Organizer, dari pengembangan ide sampai materi siap unggah.",
      context:
        "Kebutuhan publikasi media sosial yang informatif dan menarik untuk audiens AMH WO Organizer.",
      process:
        "Pengembangan ide dan konsep konten, desain visual dengan Canva, dan penyuntingan video dengan CapCut menjadi konten yang terstruktur.",
      result:
        "Tiga konten Reels yang sudah tayang di Instagram AMH Wedding Organizer, dari konten hiburan tim sampai testimoni dan dokumentasi pernikahan klien.",
    },
    {
      title: "Festival Film Banten 2026",
      category: "Produksi & Acara",
      outlet: "Festival Film Banten",
      role: "Koordinator Talent",
      year: "2026",
      image: "assets/img/festival-film-banten/festival-1.jpg",
      imagePosition: "50% 35%",
      images: [
        { src: "assets/img/festival-film-banten/festival-1.jpg", caption: "Mengordinasikan kelompok tari pengisi acara" },
        { src: "assets/img/festival-film-banten/festival-2.jpg", caption: "Briefing penari sebelum tampil" },
        { src: "assets/img/festival-film-banten/festival-3.jpg", caption: "Menyiapkan talent di belakang panggung" },
      ],
      links: [
        { label: "Tonton Aftermovie", url: "https://www.instagram.com/reel/DgaIDJNMquy/" },
      ],
      description:
        "Mengordinasikan kelompok tari pengisi acara Festival Film Banten 2026 — komunikasi, jadwal, kesiapan, dan urutan penampilan selama festival berlangsung.",
      context:
        "Acara festival yang membutuhkan talent pengisi acara siap tampil tepat waktu sesuai susunan acara.",
      process:
        "Mengordinasikan komunikasi dengan kelompok tari, memastikan jadwal dan kesiapan mereka, serta mengatur urutan penampilan selama festival.",
      result:
        "Penampilan kelompok tari berjalan sesuai susunan acara dengan talent yang siap tampil.",
    },
    {
      title: "Film Daan Mogot",
      category: "Produksi & Acara",
      outlet: "Produksi Film Daan Mogot",
      role: "Wardrobe",
      year: "2026",
      image: "assets/img/daan-mogot/day0-1.jpg",
      images: [
        { src: "assets/img/daan-mogot/day0-1.jpg", caption: "Memastikan kostum talent rapi sebelum syuting" },
        { src: "assets/img/daan-mogot/day0-2.jpg", caption: "Touch-up talent di lokasi" },
        { src: "assets/img/daan-mogot/day0-3.jpg", caption: "Menyesuaikan detail kostum talent" },
        { src: "assets/img/daan-mogot/day0-4.jpg", caption: "Persiapan talent bersama tim produksi" },
        { src: "assets/img/daan-mogot/day0-5.jpg", caption: "Menata rambut talent sebelum adegan" },
        { src: "assets/img/daan-mogot/day0-6.jpg", caption: "Menyiapkan kostum talent di lokasi luar ruang" },
        { src: "assets/img/daan-mogot/day0-7.jpg", caption: "Koordinasi persiapan wardrobe bersama tim" },
        { src: "assets/img/daan-mogot/day0-8.jpg", caption: "Menyiapkan perlengkapan kostum dan sepatu talent" },
        { src: "assets/img/daan-mogot/day0-9.jpg", caption: "Membantu talent memasang perlengkapan kostum" },
        { src: "assets/img/daan-mogot/produksi-1.jpg", caption: "Menata rambut talent sebelum syuting" },
        { src: "assets/img/daan-mogot/produksi-2.jpg", caption: "Menyiapkan kostum talent di lokasi luar ruang" },
        { src: "assets/img/daan-mogot/produksi-3.jpg", caption: "Sentuhan akhir sebelum adegan makam" },
        { src: "assets/img/daan-mogot/produksi-4.jpg", caption: "Merapikan kerah seragam talent" },
        { src: "assets/img/daan-mogot/produksi-5.jpg", caption: "Bersama tim produksi dan para talent" },
        { src: "assets/img/daan-mogot/produksi-6.jpg", caption: "Sentuhan akhir kostum adegan pertempuran" },
      ],
      links: [
        { label: "Tonton Trailer", url: "https://youtu.be/AssxUkZG67o" },
        { label: "Tonton Filmnya", url: "https://youtu.be/nsTN2K7KCRY" },
      ],
      description:
        "Menyiapkan dan mengelola kebutuhan busana talent selama proses produksi film Daan Mogot, berkoordinasi dengan talent dan tim produksi.",
      context:
        "Produksi film yang membutuhkan busana talent siap dan sesuai kebutuhan setiap adegan.",
      process:
        "Menyiapkan busana talent sebelum syuting dan mengelolanya selama produksi, berkoordinasi dengan talent serta tim produksi.",
      result:
        "Kebutuhan wardrobe talent terpenuhi selama proses produksi film berlangsung.",
    },
  ],

  skills: [
    {
      title: "Komunikasi & Jurnalistik",
      items: [
        "Peliputan berita",
        "Wawancara narasumber",
        "Pengolahan informasi",
        "Naskah berita",
        "Komunikasi interpersonal",
      ],
    },
    {
      title: "Penulisan & Konten",
      items: [
        "Naskah audiovisual",
        "Copywriting",
        "Pengembangan ide konten",
        "Materi komunikasi",
      ],
    },
    {
      title: "Produksi Kreatif",
      items: [
        "Voice over",
        "Produksi audiovisual",
        "Penyuntingan video dasar",
        "Desain grafis dasar",
      ],
    },
    {
      title: "Pengelolaan & Koordinasi",
      items: [
        "Administrasi organisasi",
        "Koordinasi acara & talent",
        "Komunikasi dan kerja sama tim",
      ],
    },
  ],

  tools: ["Canva", "CapCut"],
  developing: [
    "Desain visual & komunikasi grafis",
    "Penyuntingan video",
    "Penulisan kreatif",
    "Strategi komunikasi",
    "Produksi konten digital",
  ],
};

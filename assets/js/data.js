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
    photoUrl: "", // <- isi path/URL foto profil di sini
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
      image: "", // <- isi path/URL thumbnail karya
      link: "", // <- isi URL video/berita yang sudah tayang
      description:
        "Liputan berita lapangan untuk Banten TV: turun langsung ke lokasi peristiwa, menggali keterangan narasumber, dan mengolahnya menjadi materi pemberitaan yang sistematis dan informatif.",
      context:
        "Peristiwa dan isu aktual di lapangan yang perlu disampaikan secara cepat, akurat, dan mudah dipahami penonton.",
      process:
        "Pengamatan langsung dan wawancara narasumber, dokumentasi foto dan video, lalu penyusunan naskah berita berdasarkan fakta, berkoordinasi dengan tim redaksi dan produksi.",
      result:
        "Materi berita untuk kebutuhan produksi dan penyiaran Banten TV, disusun dengan memperhatikan ketepatan informasi dan kaidah jurnalistik.",
    },
    {
      title: "Talking Head Banten TV",
      category: "Voice Over",
      outlet: "Banten TV",
      role: "Voice Over",
      year: "2026",
      image: "",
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
      image: "",
      link: "",
      description:
        "Konten digital untuk publikasi dan komunikasi media sosial AMH WO Organizer, dari pengembangan ide sampai materi siap unggah.",
      context:
        "Kebutuhan publikasi media sosial yang informatif dan menarik untuk audiens AMH WO Organizer.",
      process:
        "Pengembangan ide dan konsep konten, desain visual dengan Canva, dan penyuntingan video dengan CapCut menjadi konten yang terstruktur.",
      result:
        "Materi konten siap publikasi untuk media sosial AMH WO Organizer.",
    },
    {
      title: "Dokumentasi Produksi & Acara",
      category: "Produksi & Acara",
      outlet: "Kremov Picture / Festival Film Banten",
      role: "Kru Produksi & Koordinator Talent",
      year: "2026",
      image: "",
      link: "",
      description:
        "Di balik layar produksi audiovisual bersama Kremov Picture, wardrobe film Daan Mogot, dan koordinasi talent Festival Film Banten 2026.",
      context:
        "Produksi dan acara yang membutuhkan kesiapan talent, busana, jadwal, dan koordinasi tim yang rapi.",
      process:
        "Mendukung kebutuhan produksi sesuai pembagian tugas, menyiapkan busana talent selama syuting, serta mengoordinasikan komunikasi dan kesiapan kelompok tari pengisi acara.",
      result:
        "Produksi dan penampilan acara berjalan sesuai susunan acara dengan talent yang siap tampil.",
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

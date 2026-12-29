# Portofolio Ikrima, S.Sos.

Website portofolio dinamis satu halaman — konsep **"Burgundy Broadcast"**:
dunia reporter/siaran (indikator ON AIR, ticker berjalan, waveform suara
interaktif, bab 01–05) dengan palet burgundy + aksen magenta.

Tanpa build step dan tanpa framework. Cukup HTML, CSS, dan JavaScript murni.

## Menjalankan di lokal

Cara paling gampang: buka `index.html` langsung di browser.

Atau pakai server lokal (disarankan, supaya semua fitur jalan persis seperti
di hosting):

```bash
# dari folder proyek ini
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

Di VS Code bisa juga pakai ekstensi **Live Server**, lalu klik
"Go Live" pada `index.html`.

## Mengedit isi (tanpa menyentuh HTML)

Semua teks ada di **`assets/js/data.js`**:

| Mau mengubah | Edit bagian |
|---|---|
| Nama, bio, status, Instagram | `profile` |
| Foto profil | `profile.photoUrl` — isi path/URL foto |
| Pengalaman | `experiences` — tambah/hapus objek di array |
| Karya | `works` — isi `image` (thumbnail) dan `link` (URL karya asli) |
| Skill & tools | `skills`, `tools`, `developing` |
| Angka statistik hero | `stats` |

Simpan file, refresh browser, isi langsung berubah. Galeri, filter,
accordion, dan lightbox otomatis mengikuti data.

### Menambah foto & karya asli

1. Taruh file gambar di `assets/img/` (mis. `assets/img/ikrima.jpg`,
   `assets/img/berita-1.jpg`).
2. Di `data.js`, isi `photoUrl: "assets/img/ikrima.jpg"` dan pada karya
   yang sesuai isi `image: "assets/img/berita-1.jpg"` serta
   `link: "https://..."` (URL video/berita yang sudah tayang).
3. Label "Dokumentasi menyusul" otomatis hilang begitu `image` terisi.

## Struktur folder

```
portofolio-ikrima/
├── index.html            # struktur halaman (jarang perlu diedit)
├── README.md
└── assets/
    ├── css/
    │   └── styles.css    # semua gaya + animasi
    ├── js/
    │   ├── data.js       # ← EDIT ISI DI SINI
    │   └── main.js       # interaksi: filter, lightbox, waveform, dll.
    └── img/              # taruh foto & thumbnail karya di sini
```

## Fitur dinamis

- Nama hero kinetik (huruf bisa di-hover), peran berganti otomatis
- Waveform suara yang bereaksi terhadap kursor/sentuhan
- Ticker berjalan, jam live, indikator ON AIR berkedip
- Statistik count-up, statement profil menyala mengikuti scroll
- Pengalaman accordion + filter kelompok peran
- Galeri karya bisa di-drag, filter kategori beranimasi,
  lightbox studi kasus (konteks–proses–hasil), navigasi keyboard
- Kursor custom, tombol magnetik, kartu tilt 3D, spotlight kursor
- Mode terang/gelap (tersimpan), progress bar scroll, nav aktif
- Menghormati `prefers-reduced-motion`, responsif, fokus keyboard jelas

## Publish

Folder ini statis, bisa di-host di GitHub Pages:
**Settings → Pages → Deploy from a branch → `main` / root**.

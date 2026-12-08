---
name: karakter-manusia
description: Wajib dipakai SETIAP kali membuat, mengubah, merender, atau menilai karakter manusia (proyek mana pun, termasuk kartun-3d dan figuran). Memaksa membaca ATURAN-KARAKTER.md pemilik, mengukur, dan menguji karakter sebelum ditunjukkan. Pakai juga saat pemilik minta "buat gambar pria/wanita", "buat tokoh", "perbaiki badan/tangan/wajah".
---

# Karakter manusia — alur wajib

Aturan pemilik ada di `projects/kartun-3d/ATURAN-KARAKTER.md`. Aturan itu **menang** atas aturan lain.
Gagal di sini = pemilik marah ("gak membaca dan gak mempelajari aturan"). Jangan ulangi.

## 1. Baca dulu, utuh
- Baca **seluruh** `ATURAN-KARAKTER.md` (semua bagian, bukan ringkasan dari ingatan).
- Kode aturan:
  - A = anatomi/proporsi
  - T = tangan
  - W = wajah
  - J = sendi
  - P = topologi
  - G/E = gerak & ekspresi
- Bagian baru bisa bertambah, jadi baca ulang setiap kali.

## 2. Pilih dasar model yang MAMPU lulus
- **Jangan** memakai dasar model yang sudah terbukti gagal. Dasar yang gagal:
  - `aset3d/animated*__Smooth_*` (Quaternius):
    - kaki seperti tongkat: paha = betis, lutut tidak terbaca;
    - tangan tempelan terlihat seperti sambungan robot;
    - wajah dilukis datar;
    - topologi tidak bisa membuka mulut.

  Dasar ini hanya boleh dipakai untuk figuran jauh.
- Dasar yang dipakai: mesh manusia dengan topologi alur otot. Contohnya Blender **Human Base Meshes** (CC0, `download.blender.org/demo/asset-bundles/human-base-meshes/`). Ini mesh realistis/kartun dengan lingkaran mata-mulut, jari bersendi, serta lutut dan siku bertopologi rapat.
- **Pemilik (8 Des 2026): "Cukup gak usah menggunakan blender".** Jangan pakai Blender untuk tokoh, kecuali pemilik memintanya lagi. Alat utama tetap mesin film sendiri (three.js di browser). Catatan lama:
- Alat: Blender di `/root/alat/blender-4.2.9-linux-x64/blender` (diizinkan pemilik 8 Des 2026; unduh ulang dari download.blender.org/release/Blender4.2/ bila hilang). Bundel model: `/root/alat/hbm/human-base-meshes-bundle-v1.4.1/human_base_meshes_bundle.blend`.
- Skrip render & ukur: `projects/kartun-3d/uji3d/blender/render-dasar.py`. Catatan:
  - mata adalah anak objek badan, jadi jangan digeser sendiri;
  - modifier MASK harus dibuang;
  - iris memakai bahan prosedural.
- Hasil ukur dasar realistis (8 Des 2026):
  - tinggi 7,6 kepala;
  - paha 18 cm vs betis 10,5 cm (≈1,7×);
  - lutut dan jari terbentuk;
  - kepala botak dan tanpa baju (dasar, bukan tokoh jadi).

### Dasar yang dipakai sekarang (8 Des 2026): Rocketbox
- `def.rb: '<id>'` di CAST3D → `film/tokohrb.js` (bukan Quaternius). Unduh model ke `aset3d/rocketbox/` (lihat README di sana).
- Variasi: `ganti` (warna pakaian), `uban`, `kerut`, `wajahDasar` (bentuk wajah tetap), `wanita: true`.
- Uji: `node uji3d/jalankan.mjs uji3d/lembar-rb.js <badan|gerak|wajah|hp|visem|jajar> <dir>`.

## 3. Ukur, jangan menebak
Sebelum menunjukkan gambar, **ukur** dari render atau mesh dengan skrip, lalu tulis angkanya:

| Ukuran | Patokan |
|---|---|
| Tinggi | 7–8 kepala; dewasa ±7,5 |
| Selangkangan | ± di tengah tinggi badan |
| Lutut | ± 2 kepala di atas telapak; tempurung terlihat |
| Paha atas | jelas lebih lebar dari betis (± 1,5×); betis menggembung di belakang atas; pergelangan kaki ramping |
| Bahu pria | ± 2–2⅓ lebar kepala, lebih lebar dari pinggul |
| Wanita | pinggul ≥ bahu, pinggang ramping |
| Siku | setinggi pinggang |
| Pergelangan tangan | setinggi selangkangan |
| Ujung jari | pertengahan paha |
| Tangan | panjang ± wajah (dagu–garis rambut) |
| Kaki (telapak) | ± panjang lengan bawah |
| Tangan menyatu dengan lengan | tidak ada garis/sambungan di pergelangan |

## 4. Uji sebelum ditunjukkan
- **Turnaround** 4 arah dengan garis bantu tinggi kepala, plus foto dekat:
  - tangan (punggung, telapak, mengepal);
  - wajah 3 sudut;
  - lutut dan siku lurus serta 90°.
- Untuk tokoh yang akan bergerak: lembar ROM (J), lembar ekspresi (G/E), dan wireframe (P).
- Lihat sendiri setiap gambar (Read) dengan mata kritis seperti pemilik. Yang pertama dilihat:
  - **lutut**;
  - **lebar paha vs betis**;
  - **sambungan tangan**;
  - **mata/bulu mata**.

## 5. Laporkan jujur
- Buat tabel lulus/gagal per kode aturan.
- Jangan menyebut karakter "jadi" bila ada yang gagal. Sebut yang gagal dan rencana perbaikannya.
- Jangan menyalahkan pemilik dan jangan bertele-tele. Bahasa Indonesia sederhana.

## 6. Catat
- Temuan baru (dasar model gagal, angka koreksi, alat) ditambahkan ke **Riwayat** `ATURAN-KARAKTER.md` dan ke skill ini bila mengubah alur.

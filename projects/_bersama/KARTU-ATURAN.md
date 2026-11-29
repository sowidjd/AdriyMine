# Kartu aturan + alur video (ringkas)

Ringkasan `aturan.md` untuk membuat video. Isinya ±1/5 panjang aturan lengkap, jadi lebih hemat token. Kalau ragu, atau sedang menulis bagian yang disebut, baca pasal lengkapnya di `aturan.md`. **Kalau ada yang bertentangan, `aturan.md` yang berlaku.**

## Alur kerja (perintah)

1. `python3 projects/_bersama/rencana.py`
   Menampilkan tema berikutnya (§1), kode hook/nama channel/CTA yang boleh dipakai (§16), saran gaya (§9), outfit (§15), dan latar.
2. `python3 projects/_bersama/rencana.py --cek "judul"`
   Mengecek judul tidak mirip dengan yang sudah dibuat.
3. `python3 projects/_bersama/naskah_baru.py <nama> "<judul>" --gaya <g> --tokoh <outfit> --nama N<k>`
   Membuat kerangka 44 kalimat sesuai §12. Kalimat `a1` dan `z` sudah tertaut ke pustaka.
3b. **Lebih cepat:** `python3 projects/_bersama/resep.py <resep> <nama> "<judul>" --nama N<k>`
   Sama seperti langkah 3, ditambah 14 kalimat pustaka suara yang sudah terisi dan 16 adegan siap pakai. Daftar resep ada di `projects/_bersama/resep/RESEP.md`. Kalau pakai resep, langkah 5 dilewati.
4. Isi naskah. Utamakan kalimat yang sudah direkam: `python3 projects/suara/pustaka/cari.py <kata>`.
   Rapikan dengan `/skrip-manusiawi`.
5. `python3 projects/_bersama/rancang_adegan.py projects/<nama>`
   Menulis draf data adegan ke `index.html`.
6. `python3 projects/_bersama/buat_video.py projects/<nama> --tanpa-narasi --lembar`
   Cek tampilan sebelum merekam. Perbaiki adegan sampai bagus.
6b. `python3 projects/_bersama/pilih_musik.py projects/<nama>`
   Memilih musik CC0 per bagian (§5) dan menulis `musik.json`.
7. `python3 projects/_bersama/buat_video.py projects/<nama>`
   Menyalin suara dari pustaka. Kalau masih ada kalimat yang belum direkam, perintah ini berhenti dan menampilkan daftarnya untuk direkam. Kalau semua sudah ada, lanjut: susun narasi → lembar → render → campur → cek.
8. `python3 projects/_bersama/cek_video.py projects/<nama>`
   Cek checklist otomatis. Butir "cek manual" dikerjakan sendiri.
9. Setelah video jadi:
   - simpan kalimat baru ke pustaka: `cocokkan.py --simpan`;
   - tambah baris di `projects/VARIASI.md` (Catatan pemakaian);
   - tambah baris di Riwayat `aturan.md`.

Panduan isi adegan: `projects/_bersama/ADEGAN.md` · SFX: `projects/sfx/ANDALAN.md` · objek hewan/benda: `cari_objek.py`.

## Topik & judul (§0, §2)

- **Topik memenuhi minimal 1 dari 3 tips:**
  1. memancing emosi;
  2. membantah dugaan umum;
  3. menjawab pertanyaan yang diam-diam ada di kepala penonton ("ini gue banget").
- **Laporan menyebut** tips mana yang dipenuhi dan emosi inti video.
- **Tidak mengarang fakta.** Fakta untuk tema umum harus dicek ke sumber. Cek dulu bank fakta `projects/_bersama/fakta/` (36 ide sudah bersumber).
- **Judul:**
  - momen spesifik ("kok tau sih"), maksimal 10 kata, bahasa santai;
  - tidak boleh diawali "Tips / Cara / Pentingnya / Manfaat";
  - tidak boleh clickbait bohong.
  - Contoh rumus: momen + angka, momen + plot twist, tuduhan lembut, pertanyaan yang mengganggu.

## Hook (§3)

- **3 versi hook**, pilih yang terbaik.
- **Detik 0** sudah ada gerakan dan suara (efek kejutan).
- **Penonton melihat dirinya** dalam 1 detik pertama.
- **Twist di detik 2–3.**
- **Teks hook** besar, maksimal 7 kata.
- **Dilarang:** "Halo guys", perkenalan, "di video ini aku akan…".

## Durasi & alur (§12)

**Durasi: 2:43–2:57.**

| Bagian | Porsi | Id kalimat |
|---|---|---|
| Hook | ±5% | h |
| Masalah (min. 2 situasi nyata, "gue banget") | ±25% | m |
| Dugaan umum + kenapa gagal | ±10% | d |
| Penyebab (langkah demi langkah, perumpamaan, bukti; `a1` di sini) | ±30% | p |
| Solusi (paling cepat di 55% durasi, langkah 1-2-3) | ±20% | s |
| Rangkuman + CTA + penutup | ±10% | r, c, z |

- Satu kalimat = satu ide.
- Setiap bagian diberi jeda napas.

## Nama channel "Arfiy World" (§10)

- **1× saja** (maksimal 2× kalau video lebih dari 2 menit), di **30–70% durasi**. Tidak boleh di hook atau penutup.
- **Kalimatnya berdiri sendiri** dan bentuknya berganti tiap video (kode N, §16).
- **Jeda 0,5–0,9 detik** sesudah nama.
- **Stempel lencana ≥ 2 detik** (templat `nama-akun`).
- **Bunyi khas** `sting-bright-short` (otomatis).

## Penutup & CTA (§11, §13)

**Urutan wajib:**
1. Kesimpulan 1–2 kalimat.
2. Jembatan ("Nah, sekarang giliran kamu.").
3. Pertanyaan yang gampang dijawab (1–3 kata/angka) + contoh jawaban.
4. Alasan untuk menjawab.
5. 1 CTA kedua (simpan/kirim/ikuti, dengan alasan yang spesifik, tanpa nama akun).
6. **"Stay Curious, World!"** sebagai kalimat terakhir, persis sama. Kartu penutup ≥ 1,5 detik (otomatis).

**Dilarang:** "like, comment, share, follow", lebih dari 2 CTA, menyebut nama akun di akhir.

## Variasi (§16)

Ini yang wajib berganti antarvideo, dengan jarak tidak boleh sama sebagai berikut:

| Yang berganti | Tidak boleh sama dengan |
|---|---|
| Rumus hook | 2 video terakhir |
| Kata pertama hook | video sebelumnya |
| Bentuk nama channel + kata kerjanya | 3 video terakhir |
| Pertanyaan CTA | 2 video terakhir |
| Alasan menjawab | 3 video terakhir |
| CTA kedua | video sebelumnya |
| Kata ajakan ("Tulis di komentar", dll.) | video sebelumnya |

`rencana.py` sudah menghitung semua ini. Pola contoh di bank **ditulis ulang sesuai tema**, jangan disalin persis.

**Janji di CTA** ("aku pin", "aku umumin") hanya boleh dipakai kalau memang ditepati.

## Ejaan suara (§14)

- **Kalimat ≤ 12 kata.**
- **Hindari kata dengan "c" yang rawan salah ucap** (pakai "pesan", bukan "chat").
- **"HP" ditulis "hape"** di kolom `text` (yang dibacakan); kolom `cap` (tulisan layar) tetap "HP". Kalau tidak, ElevenLabs membacanya per huruf berlogat Inggris. 10 kalimat lama di pustaka yang memuat "HP" (k-hp1, k-hp2, k-waktu1, j-ibarat, w-hp-tangan, o-scroll, l-jauhkan, ug18, vg07, vo08) jangan dipakai sebelum direkam ulang; `cek_video.py` menandainya.
- **Singkatan/bahasa ketik** (wkwk, otw, btw) tulis dalam bentuk ucapannya, atau tampilkan hanya sebagai teks di layar.
- **Hindari kata yang bikin lidah belibet.**
- **Cara baca:** "Arfiy World" → "Arfi Werld" (otomatis). Ucapan dicek dengan `cek_ucapan.py`.

## Pustaka suara (§17)

- **Minimal 30% kalimat dari pustaka**, dipakai persis sama (atau `"pustaka": "<id>"`).
- **Fakta inti tema** ditulis baru.
- **Satu suara** untuk seluruh video (Hasan sebagai narator utama).
- **Setelah video jadi:** `--simpan`, lalu laporkan berapa persen kalimat dari pustaka dan berapa kredit yang terpakai/dihemat.

## Visual

**Tokoh (§15):**
- ADRIY versi orang lewat `tokoh.js`.
- Outfit sesuai topik: santai, lab, angkasa, penyelam, arkeolog, formal, travel.
- Gambarnya tidak boleh dicerminkan atau diubah.

**Ekspresi (§4):**
- Minimal 5 emosi/pose berbeda.
- Sebab dulu, baru reaksi.
- Tanda emosi berupa gambar, bukan tulisan.
- Narasi juga ikut berekspresi (kolom style).

**Suasana & cahaya (§5, §7):**
- Suasana berganti: masalah (redup) → penjelasan → solusi (cerah) → penutup (hangat).
- Minimal 2 pergantian cahaya, momen terpenting paling terang. Pakai kolom `cahaya` (mis. `{ m1: 'malam', s1: 'pagi' }`).
- Musik hanya CC0 (`ambil_musik.py`) atau buatan kode.

**Latar (§6):**
- Minimal 3 latar/komposisi, dengan detail kehidupan Indonesia.
- Kotak aman teks: **x 60–927, y 212–1540**.
- Ukuran teks: judul ≥ 80 px, teks isi ≥ 40 px.

**Gaya (§9), 6 langkah:**
1. Cari metafora inti judul.
2. Pilih gaya yang bahasa visualnya sama dengan metafora itu.
3. Tulis 1 kalimat alasan.
4. Cek cocok dengan emosi video.
5. Beda dari video sebelumnya.
6. Cek kelayakan render.

**Pasangan gaya yang dilarang:**
- gaya seram untuk tema lucu ringan;
- gaya imut untuk tema uang serius atau fakta teknis;
- gaya "zaman dulu" untuk tema HP/internet;
- gaya teknis/dingin (blueprint, hologram) untuk tema perasaan.

## Privasi (§8, §15)

- **Tidak diunggah ke GitHub:**
  - suara tiruan pemilik (kecuali pustaka Hasan/Amy);
  - gambar aset wajah;
  - hasil render berisi wajah (lembar, still, mp4: sudah di `.gitignore`);
  - file Mixkit.

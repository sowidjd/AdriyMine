# Aturan Gaya: Kartun 2D + Lingkungan 3D (Hybrid)

Aturan tetap untuk semua video di folder `projects/kartun-3d/`. **Wajib dibaca sebelum membuat adegan apa pun.**
Proyek ini terpisah dari konten Adriy: **tidak memakai `aturan.md`** di akar repo (permintaan pemilik). Yang berlaku di sini adalah file ini.

Gaya visual: **tokoh kartun 2D bergaris tepi hitam tebal** yang berdiri di **lingkungan 3D bergaya kartunis**, dengan cahaya sinematik yang hangat. Hasil akhirnya harus terlihat seperti serial animasi profesional dengan identitas visual yang konsisten.

Rujukan: video `kukuh.budiarto0` & `kamubingung.id` (lihat uji gaya di `uji-gaya/semua-shot.jpg`).

---

## 1. Tokoh 2D

- Pertahankan desain, bentuk wajah, proporsi tubuh, pakaian, dan warna asli setiap tokoh.
- Garis tepi hitam **tebal, bersih, dan konsisten** (di kode: `LW = 11` satuan desain, warna `#161414`).
- Warna kartun sederhana dengan **sedikit gradasi cahaya** (fungsi `shade()`), bukan warna datar polos dan bukan render 3D.
- Ekspresi harus hidup dan mudah dibaca: bola mata + titik kilau, kelopak, alis tebal, mulut, pipi merona, tanda bergambar (keringat, dan lain-lain).
- Posisi mata, alis, mulut, dan kepala selalu konsisten. Arah lirik (`look`) mengikuti lawan bicara.
- Hindari perubahan bentuk tokoh yang tidak perlu.

### Lembar tokoh resmi (tidak boleh diubah)

| Tokoh | Ciri wajib |
|---|---|
| **Ibu** | Kerudung + jubah tosca `#1f9e8f` (satu bentuk utuh, tanpa sambungan), wajah krem `#f3ebdd`, baju polkadot oranye `#e8792f` bertitik krem, kaki tongkat gelap |
| **Bapak** | Topi biru `#2b55b5` dengan lidah topi ke arah hadap, rambut cokelat `#4a3326` di samping, kumis cokelat, baju biru `#2f6fd0` bergaris kuning `#f0a321`, kaki tongkat gelap |

Tokoh baru harus ditambahkan ke tabel ini dulu (bentuk, warna, ciri), baru dipakai. Semua tokoh digambar di `uji-gaya/tokoh2d.js` dengan ruang desain 700 × 1200.

## 2. Lingkungan 3D

- Latar selalu 3D (Three.js), tidak boleh diganti gambar datar.
- Detail wajib: bangunan (genteng bertekstur, bubungan, talang, teras, pintu berpanel, jendela bergorden/teralis), jalan (aspal, marka, selokan), pagar, lantai, pepohonan, dan benda sehari-hari (pot, AC, lampu, tiang listrik & kabel).
- Tekstur bersih, halus, dan kartunis. **Jangan terlalu realistis** sampai bertabrakan dengan tokoh 2D.
- Setiap shot punya **kedalaman**: latar depan (foreground), tengah (midground), dan belakang (background, misalnya deretan rumah/pohon jauh dan langit berawan).

## 3. Menyatukan tokoh & lingkungan

- Arah arsiran tokoh **searah dengan matahari** (cahaya dari kiri berarti sisi kiri terang dan sisi kanan gelap). Kalau arah matahari diubah, arsiran di `shade()` ikut dibalik.
- Selalu ada **bayangan kontak** di bawah kaki (`blobMat`).
- Selalu ada **bayangan siluet** tokoh di lantai (papan bayangan `caster` yang menghadap matahari).
- Ada bayangan halus di badan (misalnya bayangan kepala di badan).
- Tokoh tidak boleh terlihat seperti stiker yang ditempel: tidak melayang, tidak tanpa bayangan, tidak beda arah cahaya.

## 4. Cahaya & warna

- Cahaya sinematik bergaya animasi: matahari sore hangat (`#ffd09a`), cahaya langit (hemisphere), dan sedikit cahaya isi kebiruan.
- Bayangan lembut dan arahnya konsisten di semua shot dalam satu adegan.
- Warna harmonis dan tidak terlalu jenuh. Suasana hangat dan nyaman, ditambah vignette tipis.
- Tokoh selalu jadi fokus utama: latar dibuat sedikit buram dengan efek fokus kamera (DOF).

## 5. Komposisi & kamera

- Komposisi direncanakan per shot (tulis dulu di daftar shot sebelum render).
- Tokoh **tidak** berdiri simetris atau sejajar. Beri jarak depan-belakang dan kiri-kanan yang berbeda.
- Variasikan shot: **wide** (perkenalan tempat), **medium** (dua tokoh), **close-up** (reaksi/ekspresi), **over-the-shoulder** (percakapan, punggung tokoh lain di tepi layar).
- Jaga ruang kosong supaya tidak terlalu padat.
- Wajah, ekspresi, dan gerakan penting tidak boleh tertutup benda, tokoh lain, atau teks.
- Teks muncul per kata/frasa di sepertiga bawah (sekitar y 1550–1600 dari 1920), huruf Inter ExtraBold putih bergaris hitam.

## 6. Kualitas produksi (cek sebelum dikirim)

- [ ] Garis tokoh bersih, tidak bergerigi (pakai `alphaToCoverage` + MSAA, tekstur canvas 2× resolusi desain).
- [ ] Tidak ada distorsi wajah atau anatomi.
- [ ] Tidak ada benda melayang. Semua menyentuh lantai dan punya bayangan.
- [ ] Desain tokoh sama di semua shot (pakai `characterTexture`, jangan gambar ulang per shot).
- [ ] Render tajam: 1080 × 1920, peta bayangan 4096.
- [ ] Tidak terlihat datar seperti gambar presentasi: ada tekstur, kedalaman, cahaya, dan bayangan.
- [ ] Lihat setiap hasil render sendiri sebelum dikirim ke pemilik.

## 7. Larangan

- Jangan mengganti desain tokoh.
- Jangan mengubah pakaian atau warna tokoh.
- Jangan mengubah identitas wajah.
- Jangan mengubah tokoh menjadi 3D.
- Jangan mengubah konsep hybrid 2D–3D.
- Jangan menambahkan tokoh atau benda yang tidak diperlukan cerita.
- Jangan menghilangkan elemen penting dari gambar rujukan.

---

## Catatan teknis (pelajaran dari uji gaya, supaya tidak terulang)

- **Bayangan tokoh 2D:** papan tokoh menghadap kamera, sehingga sering hampir sejajar dengan sinar matahari dan bayangannya hanya garis tipis. Karena itu dipakai papan kedua (`caster`) yang tidak terlihat dan selalu menghadap matahari (`faceSun`).
- Material papan bayangan **harus** punya `map` + `alphaTest` + `side: DoubleSide`. Three.js menyalin `map`/`alphaTest` dari material objek ke material bayangan (tanpa itu bayangannya kotak), dan hanya menggambar sisi belakang (tanpa DoubleSide bayangan hilang).
- **Shadow acne:** kalau seluruh adegan tampak gelap rata tanpa bayangan jelas, naikkan `normalBias` (sekarang 0.06, `bias` -0.0008) dan perkecil kotak kamera bayangan (±11). Setelah mengubah kotaknya, panggil `updateProjectionMatrix()`.
- Bayangan kontak dibuat dengan shader (`blobMat`), bukan tekstur canvas (versi tekstur tidak muncul).
- Efek fokus kamera memakai shader DOF sendiri yang membaca kedalaman. Jangan pakai `BokehPass` bawaan, karena kedalamannya mengabaikan bagian transparan papan tokoh sehingga muncul kotak tajam di sekitar tokoh.
- Cek bayangan: render dengan `?nodof=1&nohemi=1&top=1` (hanya cahaya matahari, kamera dari atas).
- Render satu shot: `node render.mjs uji-gaya <keluaran.png> "?shot=medium"` (shot yang ada: `wide`, `medium`, `closeup`, `ots`).

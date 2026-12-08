# Aturan Gaya: Kartun 2D + Lingkungan 3D (Hybrid)

Aturan tetap untuk semua video di folder `projects/kartun-3d/`. **Wajib dibaca sebelum membuat adegan apa pun.**
Proyek ini terpisah dari konten Adriy: **tidak memakai `aturan.md`** di akar repo (permintaan pemilik). Yang berlaku di sini adalah file ini.

**Cerita, akting, kamera, dan suara:** ikuti juga **`SUTRADARA.md`** (pedoman sutradara dari pemilik). Wajib dibaca sebelum menulis naskah atau menyusun shot.

Gaya visual: **tokoh kartun 2D bergaris tepi hitam tebal** yang berdiri di **lingkungan 3D bergaya kartunis**, dengan cahaya sinematik yang hangat. Hasil akhirnya harus terlihat seperti serial animasi profesional dengan identitas visual yang konsisten.

> **Prioritas utama** bukan membuat gambar makin ramai atau realistis, melainkan meningkatkan **penyutradaraan, integrasi visual, dan pengalaman menonton**, tanpa kehilangan kesederhanaan dan daya tarik tokoh asli.

**Cara aturan ini bertambah:** setiap saran baru dari pemilik dikerjakan dulu di gambar uji, lalu hasilnya dikirim. Setelah pemilik bilang **oke**, sarannya langsung ditulis ke file ini (dan dicatat di Riwayat saran di bawah), supaya selalu dipakai ke depannya.

Rujukan: video `kukuh.budiarto0` & `kamubingung.id`. Contoh hasil yang sudah disetujui: `uji-gaya/semua-shot.jpg` (6 shot), `pustaka/ekspresi-ibu-bapak.png`, dan `pustaka/pose-ibu-bapak.png`. Daftar semua tokoh ada di `PUSTAKA-KARAKTER.md`.

---

## 1. Tokoh 2D

- Pertahankan desain, bentuk kepala, badan, wajah, proporsi, pakaian, dan warna asli setiap tokoh.
- Garis tepi hitam **tebal, bersih, halus, dan konsisten** (di kode: `LW = 11` satuan desain, warna `#161414`).
- Gradasi cahaya **sangat halus** di wajah dan pakaian (fungsi `shade()`). Warna kartun tetap bersih. Tokoh harus tetap terlihat seperti ilustrasi 2D, **bukan** tokoh 3D.
- Desain tokoh **tidak berubah** di sudut kamera mana pun. Selalu pakai gambar dari `pustaka/tokoh2d.js` dan jangan menggambar ulang per shot.

### Lembar tokoh resmi (tidak boleh diubah)

| Tokoh | Ciri wajib |
|---|---|
| **Ibu** | Kerudung + jubah tosca `#1f9e8f` (satu bentuk utuh, tanpa sambungan), wajah krem `#f3ebdd`, baju polkadot oranye `#e8792f` bertitik krem, kaki tongkat gelap |
| **Bapak** | Topi biru `#2b55b5` dengan lidah topi ke arah hadap, rambut cokelat `#4a3326` di samping, kumis cokelat (selalu ada), baju biru `#2f6fd0` bergaris kuning `#f0a321`, kaki tongkat gelap |

Ciri wajib tokoh lain ada di `PUSTAKA-KARAKTER.md`. Ruang desain tokoh: 700 × 1200.

### Tokoh mengikuti skrip

- **Skrip yang menentukan tokoh, bukan pustaka.** Baca skrip dulu, lalu tentukan siapa saja tokohnya: umur, jenis kelamin, pekerjaan, sifat, dan perannya dalam cerita.
- Pustaka (`PUSTAKA-KARAKTER.md`) hanya **titik awal**. Pakai tokoh pustaka kalau memang cocok. Kalau tidak cocok, atau skrip butuh ciri khusus (pekerjaan, pakaian, umur, ciri fisik, benda yang dibawa), **buat tokoh baru sendiri**, jangan memaksakan tokoh pustaka yang kurang pas.
- Tokoh baru boleh dibuat dari nol atau dari resep pustaka yang diubah. Kalau butuh rambut, pakaian, atau aksesori yang belum ada, tambahkan pilihan baru di `pustaka/tokoh2d.js`.
- Gaya dasar tetap sama untuk semua tokoh: garis tepi hitam tebal, kepala bulat, wajah 2D dengan 10 ekspresi, badan lonjong, kaki tongkat, gradasi halus.
- **Umur harus terlihat dari proporsi** (`umur`: balita ±5 th, anak ±10 th, remaja 13–17 th, dewasa). Kepala sama besar, badan dan kaki makin pendek untuk yang lebih muda.
- **Beragam:** perempuan dan laki-laki, berbagai umur, dan gaya rambut/jilbab yang berbeda. Jangan membuat tokoh perempuan yang model rambut dan bajunya mirip-mirip.
- **Dalam satu video, setiap tokoh harus mudah dibedakan**, dilihat dari warna utama, penutup kepala/rambut, dan siluet. Jangan memakai dua tokoh yang mirip dalam satu adegan.
- Tulis daftar pemeran di naskah video: peran → ID tokoh (tokoh pustaka atau tokoh baru).
- Tokoh baru: buat lembar ekspresi & pose, lihat sendiri hasilnya (tanda ekspresi tidak tertutup, tangan tidak terpotong), lalu kirim ke pemilik. Setelah pemilik bilang **oke**, masukkan ke pustaka supaya bisa dipakai lagi dan desainnya tetap sama di video berikutnya.

## 2. Ekspresi & akting

**10 ekspresi resmi** (`EKSPRESI` di `pustaka/tokoh2d.js`, lihat `pustaka/ekspresi-ibu-bapak.png`):
senang, sedih, marah, kesal, terkejut, takut, bingung, curiga, tidak-percaya, gugup.

Masing-masing punya ciri alis + mata + mulut, dan sebagian punya **tanda bergambar** di luar kepala, kanan atas (urat marah, `?`, `...`, garis kaget, keringat, air mata). Tanda digambar paling akhir supaya tidak tertutup topi atau kerudung.

**6 pose tangan resmi** (`POSE`, lihat `pustaka/pose-ibu-bapak.png`): diam, tunjuk, pinggang, angkat, dada, garuk. Ditambah kemiringan kepala `tilt` (maks. ±8°).

Aturan akting:
- Ekspresi **mengikuti dialog dan situasi**. Jangan memakai ekspresi yang sama sepanjang adegan.
- Mata mengikuti arah perhatian (`look`, `lookY`). Alis berubah sesuai emosi.
- Kepala bergerak alami (`tilt` kecil). Tubuh dan tangan mendukung bahasa tubuh, misalnya marah = tunjuk atau pinggang, gugup = dada, bingung = garuk, terkejut = angkat.
- Saat dianimasikan: gerakan punya jeda dan kecepatan yang wajar (ada perlambatan di awal dan akhir, dan ada momen diam sebelum reaksi).
- Jangan mengorbankan ekspresi demi efek visual.

## 3. Lingkungan 3D

- Latar selalu 3D (Three.js) bergaya kartunis, tidak boleh diganti gambar datar.
- Detail: bangunan (genteng bertekstur, bubungan, talang, teras, pintu berpanel, jendela bergorden/teralis), jalan (aspal, marka, selokan), pagar, lantai, pepohonan (gumpalan daun kecil dengan 3 nada hijau), benda sehari-hari (pot, AC, lampu, tiang listrik & kabel).
- Tekstur bersih, halus, dan kartunis. **Jangan terlalu realistis**, dan jangan terlalu detail sampai mengganggu tokoh.
- Setiap shot punya kedalaman: latar depan, tengah, dan belakang.
- **Tata letak lingkungan tidak berubah** antar-shot tanpa alasan cerita.

## 4. Menyatukan tokoh & lingkungan

- Arsiran tokoh **searah dengan matahari** (cahaya dari kiri berarti sisi kiri terang). Kalau arah matahari diubah, `shade()` ikut dibalik.
- Selalu ada **bayangan kontak** di bawah kaki (`blobMat`) dan **bayangan siluet** di lantai sesuai arah cahaya (papan `caster`).
- Ada bayangan halus di badan (bayangan kepala di badan).
- Tidak ada efek cahaya berlebihan. Tokoh tidak boleh terlihat seperti stiker.

## 5. Cahaya & warna

- Matahari sore hangat (`#ffd09a`) + cahaya langit (hemisphere) + sedikit cahaya isi kebiruan. Arahnya **sama di semua shot** dalam satu adegan.
- Bayangan lembut, warna harmonis dan tidak terlalu jenuh, vignette tipis. Suasana hangat dan nyaman.

## 6. Keburaman latar (kedalaman bidang) per jenis shot

**Jangan pakai keburaman yang sama untuk semua shot.** Nilai `blur` di daftar shot:

| Shot | `blur` | Aturan |
|---|---|---|
| Wide | ~0.1 | Lingkungan relatif tajam, bangunan jelas, terlihat hubungan tokoh dengan lokasi |
| Medium wide | ~0.3 | Latar hampir tajam, interaksi terlihat |
| Medium | ~0.6 | Latar sedikit buram, tokoh jadi fokus, lingkungan tetap dikenali |
| Over the shoulder | ~0.9 | Tokoh latar depan buram sebagai bingkai, fokus pada yang bicara/bereaksi |
| Close-up / Reaction | ~1.2 | Latar lebih buram, mata dan ekspresi harus tajam |

Hindari blur berlebihan (jangan melebihi 1.4).

## 7. Penyutradaraan kamera

Setiap shot **wajib punya tujuan cerita** (kolom `tujuan` di daftar shot). Jangan memindah kamera tanpa alasan dramatis.

| Jenis shot | Dipakai untuk |
|---|---|
| Wide | Memperkenalkan lokasi |
| Medium wide | Memperlihatkan interaksi dua tokoh |
| Medium | Dialog |
| Over the shoulder | Percakapan. Tokoh latar depan membingkai tepi layar, **maks. ±30% lebar layar**, dan tidak menutupi wajah atau tangan tokoh yang bicara |
| Close-up | Menonjolkan emosi |
| Reaction | Menunjukkan respons tokoh yang mendengar |

- Tokoh tidak berdiri simetris atau sejajar. Ruang tidak terlalu padat.
- Wajah, tangan, dan gerakan penting tidak tertutup benda, tokoh lain, atau teks.

## 8. Kesinambungan visual

- **Aturan 180°:** kamera selalu berada di satu sisi garis antara dua tokoh (sisi jalan, z positif). Akibatnya **ibu selalu di kiri layar dan bapak di kanan**, sehingga penonton tidak kehilangan arah.
- Arah pandang logis: tokoh melirik ke lawan bicara (ibu `look` +, bapak `look` −), kecuali sedang melihat benda lain (misalnya menunjuk rumah).
- Posisi tokoh di lingkungan tidak berubah tiba-tiba (posisi tetap di `makeCharacter`, hanya kamera yang pindah).
- Desain, pakaian, dan arah cahaya tidak berubah. Ukuran tokoh mengikuti perspektif kamera (tinggi tokoh tetap 1,85 di dunia 3D).

## 9. Teks (subtitle)

- Huruf tebal mudah dibaca: Inter ExtraBold (800), putih, garis tepi hitam tebal.
- **Ukuran tetap 72 px**, posisi tetap di area aman bawah: mulai y = 1370 (dari 1920), margin kiri 90 px dan kanan 150 px (sisi kanan dipakai tombol TikTok).
- Frasa pendek (maks. ±3–4 kata per tampilan), muncul **sesuai waktu dialog**.
- Tidak menutupi wajah, tangan, atau gerakan penting. Kalau bertabrakan, **atur kamera**, bukan memindah teks.
- Hindari teks yang terlalu besar.

## 10. Kualitas produksi (cek sebelum dikirim)

- [ ] Garis tokoh bersih, tidak bergerigi (`alphaToCoverage` + MSAA, tekstur canvas 2× resolusi desain).
- [ ] Tidak ada distorsi wajah atau anatomi. Tangan tidak keluar bidang gambar.
- [ ] Tidak ada benda melayang. Semua menyentuh lantai dan punya bayangan.
- [ ] Desain tokoh sama di semua shot.
- [ ] Tokoh sesuai skrip (umur, peran, pakaian) dan setiap tokoh dalam satu adegan mudah dibedakan.
- [ ] Keburaman sesuai tabel §6, ekspresi bervariasi sesuai dialog.
- [ ] Aturan 180° dipatuhi. Teks tidak menutupi wajah atau tangan.
- [ ] Render 1080 × 1920, peta bayangan 4096.
- [ ] Lihat setiap hasil render sendiri sebelum dikirim ke pemilik.
- [ ] Suara: setiap tokoh suaranya beda dan kontras, emosi suara sama dengan ekspresi wajah, jeda bervariasi, semua kata terbaca benar, riwayat pemakaian suara sudah dicatat (§12).
- [ ] Ada pembawa acara/narasi dan tidak ada bagian kosong tanpa suara lebih dari 1 detik (§12). Cerita mengikuti pola cerita viral, bukan komedi (§13).

## 11. Larangan

- Mengubah desain tokoh, warna pakaian, bentuk wajah, identitas visual, atau proporsi tubuh.
- Mengubah gaya 2D menjadi 3D, atau mengubah konsep hybrid 2D–3D.
- Memakai blur berlebihan atau blur yang sama untuk semua shot.
- Memakai sudut kamera secara acak (tanpa tujuan cerita).
- Mengorbankan ekspresi tokoh demi efek visual.
- Menambahkan tokoh atau benda yang tidak diperlukan cerita.
- Memaksakan tokoh pustaka yang tidak cocok dengan skrip, atau memakai dua tokoh yang mirip dalam satu adegan.
- Memakai suara yang sama untuk dua tokoh dalam satu video, suara datar tanpa emosi, atau suara yang sama terus-menerus sebagai peran utama di setiap video.
- Menghilangkan elemen penting dari gambar rujukan.
- Video tanpa pembawa acara/narasi, atau bagian kosong tanpa suara lebih dari 1 detik.
- Membuat cerita komedi/lucu kalau pemilik tidak memintanya (lihat §13).

## 12. Suara (pengisi suara dari VoxCPM2)

Daftar suara dan cara membuatnya: `projects/suara/DAFTAR-SUARA.md`. Tujuannya: suara **tidak itu-itu saja** dan **tidak membosankan**, di dalam satu video maupun dari video ke video.

### Memilih suara (casting)

- **Satu tokoh = satu suara** dalam satu video. Dua tokoh yang muncul di video yang sama **tidak boleh** memakai suara yang sama.
- Pilih suara yang **paling kontras** satu sama lain: laki-laki vs perempuan, muda vs tua, nada tenang vs meledak-ledak. Lawan bicara jangan punya warna suara yang mirip.
- Suara harus cocok dengan **umur & sifat tokoh** di skrip (lihat kolom "Cocok untuk" di `DAFTAR-SUARA.md`). Tokoh anak/balita memakai suara anak (Fira `--naik 3`).
- Narator (kalau ada) memakai suara yang **berbeda** dari semua tokoh di video itu.
- Tulis daftar pemeran suara di naskah: tokoh → ID suara (+ geser nada kalau ada).

### Rotasi antar video

- Suara untuk peran utama **diputar**. Satu suara tidak boleh jadi peran utama lebih dari **2 video berturut-turut**.
- Kalau satu suara terpaksa dipakai lagi untuk tokoh lain di video berbeda, beri **tanda tangan suara** sendiri untuk tokoh itu: geser nada ±1–1,5 semiton (`--naik`) dan/atau tempo (`--tempo`), supaya terdengar sebagai orang lain. Dalam satu video, geseran itu **tetap sama** untuk tokoh tersebut.
- Setiap video dicatat di tabel **Riwayat pemakaian suara** di `DAFTAR-SUARA.md` (video, tokoh → suara). Cek tabel itu sebelum memilih pemeran.

### Akting suara per kalimat

- Buat suara **per kalimat/per giliran bicara**, jangan satu skrip sekaligus, supaya setiap kalimat bisa punya emosi sendiri.
- Emosi kalimat harus **sama dengan ekspresi wajah tokoh** di shot itu (§2). Tulis dialognya supaya emosinya terbaca dari kata-kata dan tanda baca:

| Emosi | Cara menulis dialog | Atur tempo (`--tempo`) |
|---|---|---|
| Marah / kesal | kalimat pendek, tegas, tanda seru, kata seru ("Lho!", "Astaga!") | 1,05–1,10 |
| Terkejut | kata seru di depan ("Hah?!", "Eh, serius?") | 1,05 |
| Senang | kalimat mengalir, tawa kecil ("hehe") | 1,0–1,05 |
| Sedih | kalimat pelan, ada jeda ("…"), kata lirih | 0,90–0,95 |
| Takut / gugup | terputus-putus ("A-aku… nggak tahu…") | 1,0 |
| Bingung / curiga | pertanyaan, "hmm…", "masa sih?" | 0,95–1,0 |

- Pakai bahasa lisan sehari-hari ("nggak", "udah", "kok", "sih", "dong"), bukan bahasa buku.
- Variasikan panjang kalimat: campur kalimat pendek (1–4 kata) dengan yang lebih panjang. Jangan semua kalimat sama panjang.
- Satu giliran bicara **maksimal 2 kalimat**; kalau lebih, pecah dengan reaksi tokoh lain atau potongan shot.

### Pembawa acara (narasi)

- Setiap video memakai **pembawa acara / pencerita** supaya video **tidak pernah kosong**. Bentuk yang dipakai: tokoh utama bercerita sendiri sebagai orang pertama ("Gue…"), dengan bahasa sehari-hari.
- **Setiap shot punya suara** (narasi atau dialog). Jeda tanpa suara **maksimal 1 detik**, dan itu pun hanya untuk efek dramatis (akhir bagian, sebelum kejutan).
- Narasi mengisi: perkenalan tokoh & latar, apa yang dipikirkan/dirasakan pencerita, jembatan antaradegan ("Besoknya…", "Malamnya…"), reaksi setelah dialog penting, dan penutup yang mengajak penonton berkomentar.
- Saat narasi berbunyi, **mulut tokoh tidak bergerak** (suara di luar adegan). Mulut hanya bergerak untuk dialog.
- Kalau pencerita adalah tokoh di cerita, narasi dan dialog tokoh itu memakai suara yang sama. Pencerita yang bukan tokoh memakai suara yang berbeda dari semua tokoh.

### Irama percakapan

- Jeda antar giliran bicara **bervariasi** 0,15–0,6 detik: cepat saat bertengkar/kaget, lebih lama sebelum kalimat penting atau setelah kejutan.
- Sesekali tokoh **menyela** (kalimat berikutnya mulai sebelum yang lain selesai, tumpang tindih ±0,2 detik) atau memberi **reaksi pendek** ("Hah?", "Hmm…", "Lho?") supaya terasa hidup.
- Hindari pola "A bicara, B bicara, A bicara" yang terlalu rata. Selingi dengan narasi pencerita atau reaksi diam singkat (≤1 detik).

### Kualitas suara

- Kalimat penting dibuat **2–3 kali**, pilih yang paling ekspresif.
- Setiap hasil dicek dengan Whisper: semua kata harus terbaca benar. Kalau ada kata salah, suara robot, atau bunyi aneh, buat ulang.
- Semua kalimat diseragamkan kerasnya (sekitar −16 LUFS) supaya tidak ada tokoh yang terlalu pelan atau terlalu keras.

### Efek suara (SFX)

- **Mixkit boleh dipakai** (dikonfirmasi pemilik, 7 Des 2026; lisensi Mixkit Sound Effects Free License: boleh untuk video komersial tanpa kredit). Daftar: `projects/sfx-saya/mixkit/KATALOG.md`, pakai versi rapi di `normal/`. **File audionya tidak boleh diunggah ke GitHub publik**; kalau belum ada di sesi, minta pemilik mengirimnya.
- Urutan sumber: Mixkit → efek ElevenLabs milik pemilik (`projects/sfx-saya/`) → `repos/sfx-kit` (CC0).
- **Efek dipilih menyesuaikan kebutuhan dan adegan**, bukan hiasan: bunyi benda yang terlihat di layar (HP bergetar, notifikasi, ketukan pintu, bus, langkah), suasana tempat (jalan raya, kamar malam, hujan), dan penekanan emosi (kejutan, tegang). Setiap efek harus jelas sumbernya di adegan atau fungsinya untuk emosi.
- Waktu efek pas dengan gerakan/kejadian di layar, kerasnya di bawah suara dialog, dan jangan menumpuk banyak efek sekaligus.

---

## 13. Jenis cerita

- Cerita mengikuti pola cerita animasi yang **sedang viral di TikTok**: diceritakan orang pertama, masalah sehari-hari yang dekat dengan penonton (keluarga, sekolah, tetangga), ada **rahasia** yang membuat penasaran, tebakan penonton yang ternyata salah, lalu **kejutan** di akhir yang menyentuh atau mengagetkan.
- **Bukan komedi.** Nadanya drama keluarga, haru, atau misteri, kecuali pemilik meminta yang lain.
- Pembuka (3 detik pertama) langsung menjanjikan akhir cerita atau masalah utamanya. Contoh: "Dua minggu, uang jajan adik gue hilang…".
- Boleh dibagi **3 bagian bersambung** (±1 menit per bagian), dan setiap bagian berakhir menggantung.
- Cari dulu contoh cerita yang sedang viral sebelum menulis naskah baru. Tiru **polanya**, jangan tiru ceritanya.

## 14. Gaya 3D penuh (tokoh manusia 3D) — wajah & tangan

Berlaku bila video memakai tokoh 3D penuh (uji: `uji3d/`, kode: `uji3d/rapi.js`).

**Wajah**
- **Tidak boleh seram.** Mata hitam kosong bawaan model dilarang. Wajah wajib memakai mata kartun yang ramah: putih mata, iris berwarna, pupil, kilau putih, kelopak, dan alis tebal.
- **Wajib berekspresi.** Tiap kalimat/adegan memilih ekspresi yang sesuai cerita: senang, datar, sedih, kaget, curiga, takut, cemas. Alis, kelopak, dan mulut harus ikut berubah, bukan hanya mulut.
- **Mulut bergerak saat bicara** (sinkron dengan suara). Tokoh yang diam tetap berkedip sesekali (tiap 2–5 dtk).
- Cahaya wajah: selalu ada cahaya depan lembut dari arah kamera. Wajah tidak boleh gelap separuh atau bayangan tajam menutup mata, kecuali adegan itu memang sengaja gelap.
- Tokoh tua dibedakan dengan kerutan tipis (dahi, ujung mata, pipi), rambut/alis abu-abu. Kerutan tidak boleh membuat wajah menakutkan.

**Tangan & jari**
- Tangan "sarung" bawaan model (tanpa jari) dilarang. Pakai tangan dengan **5 jari**: telapak, buku jari, jari yang menyambung halus (bukan ruas manik-manik), kuku, dan jempol.
- Pose jari mengikuti kegiatan: santai (menggantung), genggam, tunjuk, pegang (HP/benda), buka. Tangan yang memegang benda harus benar-benar melingkari benda itu.
- Tangan menggantung wajar: telapak menghadap paha, jempol di depan. Cek dari depan dan samping sebelum render.
- Saat shot dekat tangan, periksa: jari tidak menembus benda/badan, tidak ada sambungan pergelangan yang bolong.

## 15. Gaya 3D penuh: menarik, modern, manusiawi, hidup

Berlaku untuk semua video tokoh 3D penuh (`film/film3d.js`, `film/tokoh3d.js`, `film/rapi3d.js`). Tujuannya: penonton betah menonton karena tokohnya **menarik, tidak kaku, tidak seram, dan terasa nyata**. Semua poin di bawah wajib dicek sebelum render akhir.

Rujukan gaya yang dipelajari (bukan untuk ditiru persis): film pendek Blender Studio *Sprite Fright* & *Charge* (bentuk kepala bulat sederhana, mata besar bercahaya), artikel 80.lv tentang karakter stylized (siluet jelas, detail sedikit tapi rapi), riset Disney Research tentang mata & kedipan yang terasa hidup, pelajaran Animation Mentor/Bloop Animation (12 prinsip animasi, *secondary action*, *overlap*), serta diskusi forum three.js tentang tone mapping & cahaya.

### 15.1 Daya tarik (appeal), bukan seram
- **Bentuk sederhana dan bersih:** kepala bulat lembut, pipi sedikit penuh, dagu tidak runcing. Hindari wajah "setengah realistis" (kulit kusam, mata kecil, mulut garis kaku): itulah sumber kesan creepy (*uncanny valley*).
- **Mata menjadi pusat:** mata cukup besar, iris bergradasi dengan **dua titik kilau**, pupil jelas, garis kelopak atas tebal, kelopak bawah tipis. Mata tidak boleh melotot terus: kelopak atas menutup ±10–15% iris saat santai.
- **Satu pasang alis saja.** Alis bawaan model (material `Eyebrows`, dan alis yang tercetak di tekstur rambut) wajib disembunyikan sebelum alis kartun digambar. Cek di foto uji: tidak boleh ada alis ganda.
- **Warna kulit hangat** (jangan abu-abu/kehijauan). Pipi sedikit merona. Bibir sedikit lebih gelap dari kulit.
- **Cahaya lembut + cahaya tepi (rim)** dari belakang tokoh supaya tokoh terpisah dari latar. Tone mapping `NeutralToneMapping` (warna tidak pudar seperti ACES).
- Bila satu foto uji terasa "aneh" atau seram, **perbaiki dulu**, jangan dirender.

### 15.2 Anatomi manusia yang benar (cek satu per satu)
| Bagian | Aturan |
|---|---|
| Rambut | Bentuk ikut model zaman sekarang (quiff/undercut, rambut lurus belah samping, bob, rambut panjang lurus). Warna rambut alami (hitam kecokelatan, cokelat tua); uban hanya untuk tokoh tua. Tepi rambut menutup dahi atas dengan rapi, tidak ada kulit kepala bolong. |
| Telinga | Selalu ada di kedua sisi kepala, sejajar antara alis dan ujung hidung, tidak tertutup aksesori secara aneh. |
| Hidung | Punya batang hidung dan **dua lubang hidung** kecil (bayangan lembut), bukan satu titik. |
| Mulut | Saat diam: bibir tertutup dengan sudut mulut kecil; perempuan memakai warna bibir. Saat bicara: mulut membuka sesuai suku kata (lebar/sempit/bundar), **gigi atas terlihat** saat mulut terbuka lebar, lidah gelap di dalam. Mulut tidak boleh membuka di luar suara. |
| Leher | Leher tidak terlalu panjang/kurus; menyambung halus ke kerah. |
| Jakun | Pria dewasa punya jakun kecil di leher depan (halus, tidak menonjol berlebihan). Perempuan dan anak tidak. |
| Tangan | 5 jari, pose sesuai kegiatan (lihat §14). |
| Proporsi | Tinggi dewasa ±1,65–1,80 m (perempuan ±1,55–1,65 m). Kepala ±1/7 tinggi badan. Anak lebih kecil dengan kepala relatif lebih besar. |

### 15.3 Pakaian modern sesuai situasi
- **Pakaian zaman sekarang** (gaya 2020-an), bukan gaya tahun 2000-an ke bawah: kaos polos + *overshirt* terbuka, kemeja lengan pendek dengan kaos dalam, hoodie/jaket bomber, celana chino/jogger, jeans potongan lurus, sneakers putih. Tidak ada celana cutbray, rompi rajut jadul, atau kemeja motif norak (kecuali cerita memang menuntut).
- **Pakaian ikut tempat & waktu** (gunakan `varian` per tempat atau `pakaian` per shot):
  - Rumah/malam: kaos santai, *overshirt* lembut, warna tenang (sage, krem, abu muda).
  - Kantor: kemeja/overshirt rapi (navy, abu, putih), chino krem/abu, sneakers bersih, **lanyard ID** + jam tangan.
  - Keluar malam / tempat berbahaya: jaket gelap (zaitun, hitam, navy), kaos gelap, celana gelap.
  - Hujan: jaket/hoodie, payung. Panas/siang: lengan pendek, warna terang.
  - Ojek/kurir: jaket hijau/hitam + **helm** (selalu, kalau sedang di motor).
- **Kesinambungan:** pakaian hanya boleh berganti bila waktunya berganti (hari lain, pulang, berangkat). Dalam satu adegan pakaian tetap sama.
- Palet tiap tokoh dibuat beda supaya penonton langsung mengenali (Raka: sage/navy; Bima: marun + kacamata; dll.). **Warna baju tidak boleh mirip warna kulit** (tokoh terlihat telanjang).

### 15.4 Tokoh pendukung harus berbeda dari tokoh utama
- Hanya "kembaran" atau "diri dari masa depan" yang boleh berwajah sama dengan tokoh utama. Tokoh lain wajib beda **minimal 3 dari 5**: model tubuh, gaya rambut, warna rambut/kulit, pakaian, aksesori (kacamata, jam, helm, lanyard, topi).
- **Perempuan memakai model perempuan** (`wanita`, `wanitaTank`, `wanitaAlt`, `wanitaGaun`), rambut panjang/bob, **bulu mata** di ujung mata, alis lebih tipis & melengkung, warna bibir, tinggi lebih pendek. Jangan memakai tubuh/kepala pria untuk tokoh perempuan.
- Diri dari masa depan dibedakan dengan uban, kerutan halus, pakaian lebih gelap/formal.

### 15.5 Orang latar (figuran) & tempat ramai
- Tempat umum (halte, jalan, kantor, pasar, kafe) **tidak boleh kosong**: ada 2–4 figuran yang berjalan, duduk bekerja, atau main HP. Tulis di cast dengan `figuran: { tempat, st }`; pejalan memakai `st.jalan { dari, ke, lama, mulai }`.
- Figuran tidak menarik perhatian: ekspresi datar, warna pakaian lebih kalem, jalur jalan tidak melewati tokoh utama (cek `PERIKSA=1`).
- Kendaraan: pakai model mobil/bus (`mobilAset`), bergerak pelan di lajur, bukan kotak.
- Adegan sepi yang **sengaja** (jalan kosong malam, lorong) boleh tanpa figuran, dan itu harus jadi bagian cerita.

### 15.6 Suara tempat ramai (wajib)
- Tempat ramai memakai **lapisan suasana** di `rakit.json` → `latar`: halte/jalan siang = keramaian kota (orang bicara) + lalu lintas; kantor = suara ruangan kantor + ketikan; hujan = hujan; malam = lalu lintas jauh yang pelan.
- Volume suasana kecil (−20 s/d −30 dB) supaya dialog tetap jelas. Mulai & berhenti bersama adegannya.
- Aksi tubuh punya suara: batuk, menguap, kain saat mengambil HP dari saku, langkah, pintu.

### 15.7 Gerak pendukung (supaya tokoh tidak kaku)
Setiap shot yang lebih dari 2 detik minimal punya **satu gerak kecil** selain bicara. Daftar aksi (`aksi: [['nama', detik]]`):
`ambilHp` (mengeluarkan HP dari saku), `simpanHp`, `telepon` (HP ke telinga), `ketik` (dua jempol mengetik), `batuk`, `bersin`, `menguap`, `garuk` (garuk kepala: bingung/canggung/bohong), `lambai`, `usapMata` (lelah/mengantuk/sedih), `angkatBahu`; keadaan `lelah: true` (bahu turun, kelopak berat).
- **HP tidak muncul tiba-tiba:** sebelum membaca pesan, tokoh mengeluarkannya dari saku (`ambilHp`) atau HP sudah di tangan sejak shot sebelumnya.
- Aksi harus punya alasan cerita: lelah setelah tidak tidur → `usapMata`/`menguap`; tempat berdebu → `batuk`; bingung/bohong → `garuk`; menelepon → `telepon`. **Jangan menempel aksi lucu di momen tegang** (misalnya bersin saat klimaks).
- Contoh lain yang boleh dikembangkan: membetulkan kacamata, menyisir rambut dengan jari, melipat tangan saat menunggu, mengetuk meja saat cemas, menarik napas panjang sebelum bicara penting, menoleh ke sumber suara, mundur selangkah saat kaget, memeluk diri saat dingin, menyeka keringat saat panas.

### 15.8 Mata, pandangan, dan kepala
- **Kedipan acak**, bukan berirama: jeda 1,8–5 dtk, kadang kedip ganda; durasi kedip ±0,15–0,25 dtk. Kedip lebih jarang saat tegang/fokus, lebih sering & lambat saat lelah, dan berkedip saat menoleh.
- **Lirikan (saccade):** mata berpindah titik pandang cepat setiap 0,8–2,5 dtk dengan simpangan kecil; saat berpikir mata melirik ke samping atas.
- Arah pandang: tokoh melihat lawan bicara, benda yang dibicarakan, atau sumber suara. Kepala mengikuti mata dengan sedikit terlambat. Menoleh kiri-kanan saat cemas/mencari.
- Tidak boleh menatap kosong ke kamera kecuali disengaja (momen menyeramkan/kejutan).

### 15.9 Tangan saat bicara
- Tangan **tidak boleh diam menggantung** sepanjang kalimat panjang. Saat menjelaskan: tangan naik ke depan dada, telapak terbuka, bergantian kanan-kiri, mengikuti tekanan kata. Saat menunjuk: `tunjuk: [x,y,z]`.
- Gerak tangan secukupnya (tidak seperti dirigen). Orang tua/tenang: gerak pelan & kecil; orang panik: gerak cepat & tidak beraturan.
- Jari ikut hidup: menggenggam, membuka, mengetuk. Saat diam tangan boleh di saku, memegang tali tas, atau terlipat.

### 15.10 Penempatan benda & HP
- Benda berdiri **di atas** permukaan (tidak melayang, tidak tenggelam). Laptop di meja, HP di tangan/meja/saku, gelas di meja.
- HP dipegang di depan dada dengan layar menghadap wajah, tinggi ±perut atas–dada; saat mengetik dipegang dua tangan dan sedikit ke tengah; saat menelepon di telinga.
- Rumah harus terasa ditinggali: sofa model asli, meja, karpet, rak buku, tanaman, lampu lantai, foto keluarga, kalender, jam dinding, AC, saklar, rak sepatu. Kamar: lemari, rak, laptop menyala, lampu tumblr, tanaman. Hindari dinding polos besar tanpa apa-apa.

### 15.11 Kamera sesuai situasi
| Situasi | Kamera |
|---|---|
| Pembuka/mengenalkan tempat | wide/establishing, kamera agak tinggi, gerak dorong pelan |
| Dialog biasa | medium atau OTS bergantian, mata tokoh di sepertiga atas |
| Emosi kuat / reaksi | close-up, dorong pelan masuk |
| Ancaman/misteri | sudut rendah atau dari belakang punggung, banyak ruang kosong di belakang tokoh |
| Tokoh lemah/takut | sudut sedikit tinggi (kamera melihat ke bawah) |
| Membaca HP | sisipan layar chat, atau OTS melihat layar |
| Berjalan | kamera mengikuti dari depan/samping, jangan menembus tembok |
| Jeda/hening | shot sunyi 3–5 dtk dengan suasana suara (bukan layar diam) |
- Jangan memakai sudut yang sama dua kali berturut-turut tanpa alasan. Kamera tidak boleh berada di dalam benda (cek `PERIKSA=1`).

### 15.12 Cahaya, warna, dan waktu (jangan asal)
| Waktu/suasana | Cahaya utama | Warna | Catatan |
|---|---|---|---|
| Pagi (06–09) | matahari rendah, hangat | kuning-oranye lembut + langit biru muda | bayangan panjang |
| Siang | matahari tinggi, putih | netral cerah | bayangan pendek, kontras sedang |
| Sore | matahari rendah oranye | oranye/merah muda | langit jingga, lampu belum menyala |
| Malam di rumah | lampu ruangan kuning hangat + lampu meja | hangat di dalam, biru di jendela | jangan gelap total; wajah tetap terbaca |
| Malam di luar | lampu jalan kuning + cahaya bulan biru | kontras hangat-dingin | ada genangan cahaya di bawah lampu |
| Hujan | langit abu, cahaya datar | dingin kebiruan | titik hujan di kaca |
| Tegang/misteri | satu sumber cahaya kuat dari samping/bawah | biru tua/teal | boleh lampu berkedip; wajah tokoh utama tetap terlihat |
| Lab/sci-fi | cahaya mesin biru/cyan + rim | biru-ungu | jangan sampai hitam total |
- Kantor siang: lampu panel putih + cahaya jendela. Kamar malam: lampu tumblr hangat + layar laptop.
- Jam di dinding, langit di jendela, dan teks waktu ("19.21") harus cocok dengan cahaya.

### 15.13 Musik
- Pakai musik **bebas hak cipta** (CC0) lewat `projects/musik/ambil_musik.py`. Musik ganti mengikuti suasana (tenang → tegang → klimaks), volume −16 s/d −20 dB di bawah dialog.

### 15.14 Prosedur uji sebelum render penuh
1. Uji pemeran di bangku uji: `M=... W=... A=... node uji3d/badan.mjs <jobs.json>` (lihat wajah depan, samping, seluruh badan).
2. Foto uji shot: `FOTO=<detik> node render-film.mjs <ep> <id,...>`; cek alis ganda, wajah, tangan, HP, pakaian, figuran, cahaya.
3. `PERIKSA=1` untuk tabrakan tokoh/kamera dengan tembok/benda.
4. Setelah render: lembar kontak + cek LUFS.

### 15.15 Aset 3D
- Model CC0 Quaternius dari dataset Hugging Face `codepawl/quaternius-glb` (`objects/<nama>/<nama>.glb`): furnitur, mobil, bus, lampu jalan, tanaman, dll. Daftar di `aset3d/SUMBER.md`. Pasang lewat `aset(G, nama, {x, z, ry, tinggi|panjang, warna})` (ukuran dinormalkan otomatis).

## Catatan teknis (pelajaran dari uji gaya, supaya tidak terulang)

- **Bayangan tokoh 2D:** papan tokoh menghadap kamera, sehingga sering hampir sejajar dengan sinar matahari dan bayangannya hanya garis tipis. Karena itu dipakai papan kedua (`caster`) yang tidak terlihat dan selalu menghadap matahari (`faceSun`).
- Material papan bayangan **harus** punya `map` + `alphaTest` + `side: DoubleSide`. Three.js menyalin `map`/`alphaTest` dari material objek ke material bayangan (tanpa itu bayangannya kotak), dan hanya menggambar sisi belakang (tanpa DoubleSide bayangan hilang).
- **Shadow acne:** kalau seluruh adegan tampak gelap rata tanpa bayangan jelas, naikkan `normalBias` (sekarang 0.06, `bias` -0.0008) dan perkecil kotak kamera bayangan (±11). Setelah mengubah kotaknya, panggil `updateProjectionMatrix()`.
- Bayangan kontak dibuat dengan shader (`blobMat`), bukan tekstur canvas (versi tekstur tidak muncul).
- Efek fokus kamera memakai shader DOF sendiri yang membaca kedalaman. Jangan pakai `BokehPass` bawaan, karena kedalamannya mengabaikan bagian transparan papan tokoh sehingga muncul kotak tajam di sekitar tokoh.
- Tangan dibatasi di dalam bidang 700 px (`cl()` di `arms`), supaya tidak terpotong.
- Cek bayangan: render dengan `?nodof=1&nohemi=1&top=1` (hanya cahaya matahari, kamera dari atas).
- Render satu shot: `node render.mjs uji-gaya <keluaran.png> "?shot=3-medium"` (shot: `1-wide`, `2-medium-wide`, `3-medium`, `4-ots`, `5-reaction`, `6-closeup`).
- Lembar ekspresi/pose/pustaka: `PAGE=lembar.html node render.mjs pustaka <keluaran.png> "?mode=ekspresi&id=ibu,bapak"` (atau `mode=pose`, `mode=pustaka`).

---

## Riwayat saran pemilik

| # | Tanggal | Isi saran | Masuk ke bagian |
|---|---|---|---|
| 1 | 4 Des 2026 | Peningkatan kualitas hybrid 2D–3D: tokoh 2D asli, lingkungan detail, integrasi cahaya & bayangan, komposisi, kualitas produksi, larangan | §1, §3, §4, §5, §10, §11 |
| 2 | 4 Des 2026 | Penyempurnaan: keburaman per jenis shot, penyutradaraan kamera (6 jenis shot + tujuan), 10 ekspresi & akting, kesinambungan visual (180°), subtitle, kualitas lingkungan | §2, §6, §7, §8, §9, §3, §11 |
| 3 | 4 Des 2026 | Jangan cuma 2 tokoh: buat pustaka karakter, tokoh menyesuaikan judul/skrip. Tambah tokoh perempuan (rambut & model beragam), anak 5 th, 10 th, remaja, dan dewasa 25–30 th | §1 (Tokoh mengikuti skrip), §10, §11, `PUSTAKA-KARAKTER.md` |
| 4 | 4 Des 2026 | Jangan terlalu terpaku pada pustaka: kalau skrip butuh, buat tokoh sendiri | §1 (Tokoh mengikuti skrip), §11 |
| 5 | 5 Des 2026 | Aturan suara supaya tidak itu-itu saja dan tidak membosankan: casting kontras, rotasi antar video, akting suara per kalimat, irama percakapan | §12, §10, §11, `projects/suara/DAFTAR-SUARA.md` |
| 6 | 5 Des 2026 | Bukan cerita lucu: ikuti pola cerita viral TikTok. Tambah suara pembawa acara dan perbanyak narasi supaya video tidak kosong | §12 (Pembawa acara), §13, §11 |
| 7 | 7 Des 2026 | Mixkit boleh dipakai; efek suara menyesuaikan kebutuhan dan adegan | §12 (Efek suara) |
| 8 | 7 Des 2026 | Gaya 3D: wajah jangan seram, harus ada ekspresi; jari dan tangan harus bagus | §14 |
| 9 | 8 Des 2026 | Alis ganda, rumah membosankan, gaya creepy → gaya 3D menarik & modern; anatomi manusia benar (rambut, telinga, lubang hidung, mulut, gigi, leher, jakun); pakaian modern sesuai situasi; suara keramaian; penempatan benda & HP; gerak pendukung (HP dari saku, telepon, ketik, batuk, bersin, menguap, lelah); kedipan & lirikan hidup; kamera & cahaya sesuai situasi/waktu; musik bebas hak cipta; tokoh pendukung & perempuan berbeda dari tokoh utama; tangan hidup saat bicara | §15 |

# Pustaka adegan: video cepat dari data

Video Canvas tidak perlu lagi digambar dari nol. Isinya ditulis sebagai **daftar adegan** (data), sedangkan gambar, gerak, Adriy, SFX, transisi, caption, stempel nama channel, dan kartu penutup dikerjakan pustaka.
Contoh lengkapnya ada di `projects/contoh-pustaka/index.html` (11 adegan, sekitar 25 baris).

| File | Isi |
|---|---|
| `gaya.js` | **50 gaya**. Kertas/terang: `cukil-kayu`, `sketchbook`, `cat-air`, `line-art`, `papan-gabus`, `manga`, `papercut-senja/laut/hutan/permen`, `kolase-kraft/koran/kotak/garis`, `papan-tulis`, `infografis-terang`, `krayon`, `pastel`. Nuansa Indonesia: `batik`, `wayang`. Non-kertas: `neon`, `pixel`, `papan-kapur`, `clay`, `flat-cerah`, `retro-80an`, `blueprint`, `kaca`, `minimal-hitam`, `pop-art`, `noir`, `kartun`, `hologram`, `terminal`, `emas`, `gradien`, `stiker`, `vaporwave`, `es`, `tropis`, `microgame`, `flat-malam`, `peta-bintang`, `studio-gelap`, `kosmik`, `papercut-malam`, `dokumenter-arsip/modern`, `infografis-gelap`, `kinetik`. Daftar: `SEMUA_GAYA()` |
| `ikon.js` | 108 ikon (+ `peti` harta) yang ikut gaya aktif |
| `latar.js` | 50 latar tempat (§6): kamar, kelas, dapur, kota, hutan, pantai, bawah-laut, angkasa, lab, kantor, taman, malam, panggung, rumah, rumah-sakit, pasar, sawah, gunung, perpustakaan, kamar-mandi, warung, stasiun, museum, bioskop, kebun, lapangan, kantin, minimarket, halte, angkot, kos, gang, sungai, air-terjun, gurun, kutub, gua, atap + 12 baru (pustaka 21): masjid, gerbang-sekolah, pasar-malam, bandara, gerbong, pelabuhan, restoran, bengkel, stadion, ruang-tamu, kampung, jalan-raya |
| `objek_peta.js` + `cari_objek.py` | 671 gambar hewan darat/laut & benda dari aset, dipanggil dengan nama: `objek: 'kucing'` |
| `adegan.js` | 126 templat adegan (termasuk **adegan khas semua 50 gaya** `pakai: 'khas'`, eksperimen, tumbuh, lampu lalu lintas, peta harta, roket meluncur, ekspektasi vs realita, surat, podium, foto polaroid, stopwatch, baterai, jam berputar, kalender sobek, celengan, gelas air, dadu/koin, senter, jejak langkah, detak jantung, layar memuat, balas komentar, kartu profil, geser kartu, rumus bergambar, alur keputusan, kotak misteri, struk, barisan tinggi, peringatan, resep, ADRIY close-up berbicara, 24 diagram sains, pencarian, berita, tebak gambar, bagaimana-jika, rekor, zoom skala, polling, termometer, tokoh pendamping & peta, 120 situasi siap pakai, kartu bab/stop/kejutan, layar belah, 10 layar aplikasi HP, 10 templat gerak cerita & 7 adegan khas gaya skill) + pustaka animasi (gerak, kamera, transisi, partikel, cahaya, tandai, judulGerak) + 8 efek + cuaca + SFX otomatis |
| `tokoh.js` + `tokoh_peta.js` | tokoh orang ADRIY (pengganti burung hantu, aturan §15): `pakaiTokoh('lab')` |
| `render.mjs` | perender paralel (±2× lebih cepat) + lembar cuplikan |

## Alur video baru

1. Siapkan naskah dan narasi seperti biasa (aturan.md, pustaka suara §17), sampai ada `timeline.json` (id kalimat `h1`, `m1`, …, `a1` nama channel, `z` penutup).
2. Salin `projects/contoh-pustaka/index.html` ke `projects/<nama>/`, pilih gaya (§9, tidak boleh sama dengan video sebelumnya) dan outfit ADRIY sesuai topik (§15), lalu tulis `ADEGAN([...])`. Aset tokoh harus sudah diambil (`bash projects/karakter/ambil_aset.sh`).
3. Cek: `node projects/_bersama/render.mjs projects/<nama> --lembar`. Hasilnya **1 gambar** berisi satu cuplikan per adegan. Lihat gambar ini, bukan banyak still terpisah.
   - Mau mencoba gaya/outfit lain tanpa mengubah file? Tambahkan `--gaya=manga` atau `--tokoh=lab` (halaman harus membaca `?gaya=` seperti di contoh).
4. Uji gerak: `… --cepat` (540p, ±15 s untuk video 50 s). Hasilnya `uji.mp4`.
5. Render final: `node projects/_bersama/render.mjs projects/<nama>`. Hasilnya `video-tanpa-suara.mp4` + `cues.json`. Lalu jalankan `python3 projects/_bersama/campur.py projects/<nama>`.

## Kolom umum setiap adegan

| Kolom | Arti |
|---|---|
| `pakai` | nama templat |
| `baris` | `'h1-h4'`, `['h1','h2']`, atau `'h1'` |
| `judul` | `'teks'` atau `{ h1: 'teks', h3: 'teks lain' }`. `*kata*` = disorot. Teks berganti mengikuti kalimat. |
| `adriy` | `'curious'` atau `{ h1: 'curious?', h3: 'shock!' }`. `false` = tanpa Adriy. Lihat daftar muka & tanda di bawah. |
| `posisi` | `'bawah'`, `'kiri'`, `'kanan'`, `'tengah'`, atau `[x, y, ukuran]` (bawaan sesuai templat) |
| `kata` | `{ 'h3+0.4': 'KRUUUK!' }`: kata besar bergetar + gelombang + kamera menyentak + bunyi benturan |
| `pada` | waktu isi utama muncul (bawaan: awal adegan + 0,3 s) |
| `sfx` | `false` = matikan SFX otomatis. Atau tambahan `[['h3+0.2', 'saya:tubuh_detak_jantung.wav', .8]]` (nama dari `projects/sfx/ANDALAN.md`) |
| `fokus` | `[x, y]` titik zoom kamera |
| `latar` | tempat kejadian dari `latar.js`, mis. `'kelas'`. Untuk semua adegan sekaligus: `ADEGAN([...], { latar: 'kamar' })`. Latar **menyatu dengan gaya**: gaya terang → tembus pandang, gaya gelap → siluet berwarna aksen. Atur dengan `latarKuat` (0–1); `latarAsli: true` = warna asli latar |
| `efek` | `{ 'h3': 'konfeti', 'h4+0.3': ['kilat', 'getar'] }`. Pilihan: `konfeti`, `kilat` (layar putih sekejap), `getar` (kamera bergetar), `garis-cepat` (garis manga), `ledakan` (ledakan komik di belakang isi), `bintang` (kilau), `sorot` (lampu sorot sampai akhir adegan), `freeze` ("TUNGGU DULU!"). Masing-masing punya SFX otomatis. |
| `cuaca` | `'hujan'` atau `'salju'` sepanjang adegan |
| `gerak` | isi adegan bergerak: `mantul`, `putar`, `goyang`, `melayang`, `jatuh`, `masuk-kiri`, `masuk-kanan`, `zoom-in`, `denyut`, `getar`, `timbul` |
| `kamera` | `dorong` (zoom pelan), `tarik`, `geser-kiri`, `geser-kanan`, `naik`, `turun`, `tangan` (goyang kamera tangan), `fokus` (ke titik `fokus: [x, y]`) |
| `transisi` | cara masuk ke adegan ini: `geser-kiri`, `geser-atas`, `zoom`, `putar`, `lingkaran`, `tirai`, `kilat`, `larut` (bawaan: transisi gaya) |
| `partikel` | `debu`, `gelembung`, `daun`, `kunang`, `asap`, `bintang`, `hati`, `uang`, `zzz`, `not`, `air-mata` (boleh array) |
| `cahaya` | §7: `malam`, `pagi`, `siang`, `senja`, `lampu`, `hp` (gelap + cahaya layar), `gelap`, `sorot-atas`. Berganti halus per kalimat: `{ h1: 'malam', 'h3+0.5': 'pagi' }` |
| `tandai` | `[{ x, y, r, teks, pada, warna }]`: lingkaran tergambar tangan + panah + label pada bagian penting |
| `judulGerak` | animasi judul atas: `ketik`, `naik`, `stempel`, `gelombang`, `geser` |
| `caption` | gaya caption narasi: `kotak` (bawaan), `karaoke` (kata menyala ikut suara), `besar` (tebal bergaris), `gelembung` (balon bicara ke ADRIY), `minimal`, `false` (tanpa). Untuk semua adegan: `ADEGAN([...], { caption: 'karaoke' })` |
| `sumber` | catatan sumber fakta kecil di kiri bawah: `sumber: 'NASA, 2023'` |
| `pip` | `true` atau `[x, y, r]`: wajah ADRIY berbicara dalam lingkaran di pojok (badan penuh disembunyikan); pose dari kolom `adriy` |
| `reaksi` | stiker wajah: `{ h3: 'ngakak', 'h4+0.5': 'kaget' }`. Pilihan: ngakak, kaget, nangis, marah, cinta, mikir, malu, keren, mual, ngantuk, takut, bingung |
| `objek` | gambar hewan/benda dari katalog (templat `gambar`, `zoom`, `galeri`, `dialog`). Cari namanya: `python3 projects/_bersama/cari_objek.py kucing` |

**Muka Adriy:** `neutral`, `curious`, `happy`, `laugh`, `worried`, `sad`, `surprised`, `shock`, `sleepy`, `squint`, `star`. Untuk tokoh orang, muka diubah jadi pose (kaget→kaget, curious→pikir, worried→tanya, happy→senang, laugh→rayakan), atau tulis **nama pose langsung**: `netral`, `sapa`, `jelaskan`, `tunjuk`, `angkat`, `jalan`, `kaget`, `pikir`, `pegang`, `sentuh`, `lihat`, `ajak`, `senang`, `tanya`, `banding`, `rayakan`, `simpulkan`, `tunjukkan`. Tiap templat punya pose bawaan (daftar→tunjuk, banding→banding, pilihan→ajak, …).
**Tanda di belakang muka:** `!`, `?`, `idea`, `*` (kilau), `~` (not musik), `;` (keringat), `<3`, `z`.
Objek juga boleh, misalnya `{ muka: 'happy', arms: [.6, 1.45], phone: true }` (opsi `clawd()` di `dasar.js`).

**Waktu** di semua kolom bisa ditulis sebagai:
- `'h3'`: awal kalimat h3
- `'h3+0.5'`: setengah detik setelah awal h3
- `'h3>'`: akhir kalimat h3
- `1.2`: detik sejak adegan mulai

## Templat

| `pakai` | Untuk | Kolom khusus |
|---|---|---|
| `tanya` | hook, pertanyaan; Adriy besar | `ikon` |
| `daftar` | poin muncul satu per satu (≤6) | `item: ['a', {teks, ikon, pada, warna, coret}]`, `susun: 'baris'/'daftar'` |
| `angka` | angka besar menghitung naik | `angka`, `dari`, `satuan`, `label`, `desimal`, `depan`, `lama` |
| `banding` | A vs B | `kiri`/`kanan: {judul, ikon, warna, teks}`, `pemenang`, `pilihPada` |
| `langkah` | kartu tips bernomor | `no`, `teks`, `ikon`, `sub` |
| `cap` | stempel BENAR / SALAH / MITOS / FAKTA | `jenis`, `warna` |
| `waktu` | garis waktu | `titik: ['pagi', …]`, `penanda: [{teks, di: 0..1, pada, ikon}]`, `jalan` |
| `persen` | cincin persen | `nilai`, `label`, `warna` |
| `ikon` | 1–3 ikon besar | `ikon: 'otak'` atau `[...]`, `label` |
| `gambar` | PNG (aset hewan/benda) | `objek: 'gajah'` atau `src: 'projects/…png'`, `lebar`, `label`, `y` |
| `pilihan` | CTA: pilih di komentar | `pilihan: [...]`, `ajakan`, `ajakanPada` |
| `nama-akun` | stempel channel + Adriy gembira + sting §10 | `pada` |
| `chat` | percakapan di HP | `nama`, `pesan: [{dari: 'kiri'/'kanan', teks, pada}]` |
| `notif` | notifikasi menumpuk di layar kunci | `jam`, `notif: [{app, teks, ikon, pada}]` |
| `sebab` | rantai sebab-akibat ke bawah (≤4) | `rantai: ['a', {teks, ikon, pada}]` |
| `proses` | siklus melingkar dengan panah | `langkah: [...]` (3–6), `tengah` |
| `peringkat` | top-N, dibuka dari juara terakhir | `item: [#1, #2, …]` (`{teks, ikon}`) |
| `sebelum-sesudah` | perubahan atas → bawah | `sebelum`/`sesudah: {judul, teks, ikon, warna}`, `pada` |
| `grafik` | grafik batang sederhana | `data: [{label, nilai, warna}]`, `satuan`, `sorot`, `desimal` |
| `kutipan` | kartu kutipan | `teks`, `sumber` (wajib untuk kutipan nyata) |
| `checklist` | kotak centang terisi berurutan | `item: ['a', {teks, silang: true}]` |
| `skala` | perbandingan ukuran (lingkaran) | `item: [{label, nilai, ikon, warna}]` |
| `hitung-mundur` | 3, 2, 1 besar | `dari`, `akhir`, `jeda` |
| `kata-kunci` | satu kata/frasa raksasa | `teks`, `sub`, `warna` |
| `mitos-fakta` | mitos dicoret, fakta muncul | `mitos`, `fakta`, `pada` |
| `pro-kontra` | dua kolom ✓ / ✗ | `pro: [...]`, `kontra: [...]`, `judulPro`, `judulKontra` |
| `zoom` | kaca pembesar memperbesar ikon/gambar | `ikon`, `objek`, atau `src`, `label` |
| `kuis` | tebak-tebakan pilihan ganda + hitung mundur + jawaban dibuka | `tanya`, `pilihan: [...]`, `jawab` (indeks), `pada`, `jawabPada` |
| `dialog` | ADRIY mengobrol dengan hewan/benda | `lawan: 'kucing'` atau `{objek, ikon, nama}`, `bicara: [{siapa: 'adriy'/'lawan', teks, pada}]` |
| `galeri` | kisi gambar objek/ikon berlabel (≤6) | `item: [{objek, ikon, src, label, pada}]` |
| `timbangan` | mana yang lebih berat/penting | `kiri`/`kanan: {label, ikon/objek, berat}`, `pada` |
| `venn` | dua hal: beda & samanya | `kiri`/`kanan: {label, item: [...]}`, `tengah: [...]` |
| `piramida` | tingkatan (puncak → dasar) | `tingkat: [...]` |
| `tabel` | perbandingan berbaris | `kolom: ['', 'A', 'B']`, `isi: [['Gula', '✗', '✓'], …]`, `sorot` (kolom) |
| `jam-24` | pembagian waktu sehari | `segmen: [{dari, sampai, label, warna}]`, `jarum`, `jalan` |
| `tubuh` | bagian tubuh yang disorot | `sorot: ['otak', 'perut']` (otak, mata, telinga, mulut, leher, jantung, paru, perut, usus, hati, ginjal, tangan, kaki, lutut, tulang, kulit), `label` |
| `meteran` | tingkat/level (hijau → merah) | `nilai` (0–100), `kiri`, `kanan`, `label` |
| `tangga` | langkah menuju tujuan | `langkah: [...]` (≤5), `tujuan` |

**Situasi siap pakai** (`pakai: 'situasi', jenis: '…'`). Latar, benda dari aset, gerak, partikel, cahaya, dan pose ADRIY sudah terpasang. Semua kolom umum tetap bisa ditimpa, dan benda bisa ditambah dengan `tambah: [{ objek, x, y, w, gerak }]`:

| `jenis` | Isi |
|---|---|
| `kasur-malam` | HP melayang, kasur, jam dinding, cahaya HP |
| `alarm-pagi` | jam weker bergetar + bunyi alarm, kasur, cahaya pagi |
| `kelas-ujian` | meja, buku, jam berdenyut |
| `belanja-online` | HP, keranjang memantul, dompet, hujan uang |
| `kerja-laptop` | meja, laptop, kopi beruap, cahaya lampu |
| `makan` | meja, mangkuk beruap |
| `macet` | bus, mobil, motor bergetar, kamera tangan |
| `hujan` | jendela, payung, hujan, cahaya malam |
| `olahraga` | bola memantul, sepatu, cahaya pagi |
| `tidur` | kasur, lampu, zzz, cahaya malam |
| `belajar` | meja, buku melayang, lampu |
| `sakit` | kasur, termometer, pil, gelas air, cahaya redup |
| `liburan` | pantai, payung, bola |
| `peliharaan` | kucing, anjing, hati beterbangan |
| `nonton-tv` | televisi berdenyut, cahaya layar |
| `musik` | gitar bergoyang, not musik |

30 situasi tambahan (dikelompokkan per tema §1):

| Tema | `jenis` |
|---|---|
| 📱 Digital | `chat-malam`, `notif-banyak`, `main-game`, `foto-selfie` |
| 🌊 Laut | `menyelam`, `pantai-kapal` |
| 🐾 Hewan & alam | `hewan-hutan`, `peternakan`, `berkebun` |
| 😳 Perasaan | `galau-hujan`, `senang-teman`, `malu-merah` |
| 🤖 Teknologi | `robot-ai`, `internet-lemot`, `bengkel-alat` |
| ⏰ Waktu | `deadline`, `telat-sekolah` |
| 🚀 Luar angkasa | `astronot`, `lihat-bintang` |
| 🚆 Kendaraan & kota | `naik-motor`, `naik-kereta`, `naik-pesawat` |
| 📜 Sejarah | `museum`, `zaman-dulu` |
| 💸 Uang | `nabung-uang`, `jajan-warung` |
| 🫀 Tubuh & sehari-hari | `masak-dapur`, `periksa-dokter`, `olahraga-bola`, `nonton-bioskop` |

30 situasi lagi (kebiasaan sehari-hari & tempat baru):

| Kelompok | `jenis` |
|---|---|
| Kebiasaan | `antre-kasir`, `makan-kantin`, `kos-berantakan`, `gosok-gigi`, `minum-air`, `timbang-badan`, `cuci-tangan`, `buka-paket`, `mati-lampu` |
| Jalan & kota | `tunggu-bus`, `naik-angkot`, `naik-taksi`, `mudik`, `main-gang`, `hujan-petir`, `kepanasan` |
| Alam & wisata | `mancing`, `wisata-air`, `gurun-panas`, `kutub-dingin`, `jelajah-gua`, `kemah`, `santai-kelapa` |
| Uang & kerja | `gajian`, `boros-belanja`, `jadwal-padat`, `kelas-online` |
| Perasaan & hiburan | `malam-atap`, `ulang-tahun`, `rekam-suara` |

24 situasi lagi: `kerja-kelompok`, `presentasi`, `piket-kelas`, `lomba-lari`, `kebanjiran`, `pagi-sarapan`, `masak-mie`, `begadang-tugas`, `nonton-konser`, `belanja-pasar`, `perpus-tenang`, `cek-kesehatan`, `ilmuwan-lab`, `gempa`, `nelayan`, `akuarium`, `kebun-binatang`, `langit-malam`, `peluncuran`, `macet-mudik`, `sepeda-sore`, `surat-lama`, `tabungan-naik`, `utang-numpuk`.
20 situasi lagi (pustaka 21, latar baru; contoh di `projects/contoh-pustaka-21/`): `ngabuburit`, `pagi-sekolah`, `telat-gerbang`, `pasar-malam`, `mudik-pesawat`, `pesawat-tunda`, `dalam-kereta`, `pelabuhan`, `makan-restoran`, `bayar-tagihan`, `motor-mogok`, `ganti-ban`, `nonton-bola`, `lomba-sekolah`, `tamu-datang`, `rebahan-sofa`, `pulang-kampung`, `sore-kampung`, `nyebrang-jalan`, `macet-jalan`.

**Templat gerak cerita.** Benda boleh berupa `'nama-objek'`, `{ objek, label }`, atau `{ ikon }`. Kalau objek tidak ada di katalog, yang tampil labelnya.

| `pakai` | Untuk | Kolom |
|---|---|---|
| `transformasi` | A berubah jadi B (kilau) | `dari`, `ke`, `pada` |
| `perjalanan` | benda menempuh rute bertitik (makanan lewat tubuh, paket dikirim) | `benda`, `titik: [[x,y],…]`, `label: [...]` |
| `hitung-objek` | benda muncul satu per satu + angka menghitung (≤ 20) | `benda`, `jumlah`, `label` |
| `tumpukan` | benda bertumpuk makin tinggi | `benda`, `jumlah`, `labelAtas`, `label` |
| `peta-pikiran` | pusat + cabang tumbuh (≤ 6) | `pusat`, `cabang: [{teks, ikon}]` |
| `kartu-balik` | kartu dibalik membuka jawaban | `depan`, `belakang`, `ikonDepan`, `ikonBelakang`, `pada` |
| `roda-putar` | roda keberuntungan berhenti di pilihan | `pilihan: [...]`, `hasil` (indeks), `lama` |
| `balapan` | batang berlomba + piala | `peserta: [{teks, nilai, objek/ikon}]`, `satuan` |
| `grafik-garis` | garis tergambar | `data: [...]`, `label: [...]`, `satuan`, `sorot` |
| `rantai-makanan` | rantai/siklus gambar dengan panah | `urutan: [{objek, label}]`, `melingkar` |

**Kartu & pembuka:**

| `pakai` | Untuk | Kolom |
|---|---|---|
| `bab` | kartu pergantian bagian | `no`, `teks`, `ikon` |
| `stop` | hook "STOP!" / peringatan besar bergetar | `teks`, `sub` |
| `kejutan` | angka/kata raksasa menghantam layar + ledakan | `teks`, `sub` |
| `belah` | layar dibagi atas/bawah (dulu vs sekarang, dua tempat) | `atas`/`bawah: {latar, objek/ikon, label, warna}`, `garis: 'vs'/'panah'` |

**Musik otomatis:** `python3 projects/_bersama/pilih_musik.py projects/<nama>` memilih lagu CC0 per bagian (masalah → penyebab → solusi → penutup, §5) yang belum dipakai video lain, mengunduhnya, dan menulis `musik.json`.

**ADRIY close-up & diagram sains:**

| `pakai` | Untuk | Kolom |
|---|---|---|
| `dekat` | ADRIY setengah badan besar. Mulutnya bergerak saat narasi berjalan (outfit santai memakai bentuk mulut asli; outfit lain memakai anggukan dan pergantian pose). | `adriy` (pose per kalimat: sapa, jelaskan, tunjuk, kaget, pikir, senang, rayakan, …), `ikon`/`benda` melayang |
| `sains` | diagram sains bergerak | `jenis`: `siklus-air`, `tata-surya`, `fotosintesis`, `fase-bulan`, `gerhana`, `peredaran-darah`, `pencernaan`, `gelombang-suara`, `listrik` (`nyalaPada`), `gravitasi`, `muson` (`musim: 'hujan'/'kemarau'`), `lapisan-bumi`, `siang-malam`, `musim` (4 musim & khatulistiwa), `gunung-api`, `lempeng` (gempa), `pelangi` (prisma), `sel`, `atom`, `pernapasan`, `saraf`, `rumah-kaca`, `magnet`, `wujud-zat`; `label: false` = tanpa label |

**Templat baru (pustaka 12).** Benda boleh `'nama-objek'`, `{ objek, label }`, atau `{ ikon }`:

| `pakai` | Untuk | Kolom |
|---|---|---|
| `cari` | kolom pencarian diketik + saran muncul ("orang paling sering mencari…") | `ketik`, `saran: [...]`, `sorot` (indeks), `laju` (huruf/detik), `hasil`, `hasilPada` |
| `berita` | siaran berita BREAKING + LIVE + teks berjalan | `headline`, `benda` atau `ikon`, `label`, `ticker` |
| `tebak-gambar` | benda disembunyikan lalu dibuka | `benda`, `mode: 'siluet'/'buram'/'kotak'`, `bukaPada`, `jawab`, `ukuran` |
| `bagaimana-jika` | "BAGAIMANA JIKA…" + cabang akibat (≤ 3) | `jika`, `benda`, `akibat: ['a', {teks, ikon, pada}]` |
| `rekor` | rekor dunia: sinar, benda, angka menghitung, medali | `benda`, `nilai`, `satuan`, `desimal`, `nama`, `label` |
| `zoom-skala` | zoom keluar beruntun dari kecil ke besar | `tahap: ['kucing_belang', {objek, label, ukuran}, {ikon: 'bumi', label: 'Bumi'}]` |
| `polling` | hasil jajak pendapat berbentuk batang persen | `tanya`, `pilihan: [{teks, nilai}]`, `hasilPada`, `total` |
| `termometer` | suhu naik ke nilai + penanda | `nilai`, `min`, `maks`, `dari`, `satuan`, `penanda: [{nilai, teks}]`, `label` |

**Adegan khas gaya (pustaka 16)** — `{ pakai: 'khas' }`. Berbeda dengan templat biasa yang hanya ganti warna, adegan ini **digambar penuh dengan ciri gayanya sendiri**. Tanpa `jenis`, otomatis mengikuti gaya aktif (`pakaiGaya('neon')` → adegan neon). Pakai 1–3 kali per video sebagai "momen khas"; sisanya templat biasa dengan gaya yang sama.

| `jenis` | Tampilan | Kolom |
|---|---|---|
| `neon` | dinding bata, papan neon berkedip per huruf (satu huruf rusak), tanda BUKA, panah MASUK, kabel, lantai basah memantulkan cahaya | `teks`, `sub`, `ikon`/`benda`, `warna` |
| `pixel` | game 8-bit buatan sendiri: langit bertingkat, bukit, pohon, rumput, blok bintang → permata, ADRIY versi 8-bit berjalan & melompat, slime, nyawa, skor, banner "LEVEL UP!" | `teks` |
| `terminal` | jendela konsol, pohon file, grafik CPU, hujan karakter samar, perintah diketik, progress bar, kotak hasil | `isi: ['> perintah', …]`, `teks` (hasil), `laju`, `warna` |
| `blueprint` | kisi berlabel A–H/1–7, pindaian benda, garis sumbu & ukur, catatan bergaris tunjuk, roda gigi berputar, kompas, kotak judul, stempel DISETUJUI | `benda`, `teks`, `lebar`, `tinggi`, `catatan: [...]`, `sub` |
| `pop-art` | panel komik, halftone, garis aksi, ledakan utama + "POW!", bintang berputar, benda bergaya komik, balon bicara | `teks`, `teks2`, `sub`, `benda`, `warna` |
| `noir` | kantor detektif hitam-putih: jendela berkerai, kota & bulan, hujan di kaca, lampu meja, kopi mengepul, berkas RAHASIA, siluet, butiran film | `teks`, `benda` (jadi siluet) |
| `hologram` | lantai kisi, proyektor, benda hologram + 3 cincin orbit, partikel naik, panel data & grafik, radar, glitch | `benda`/`ikon`, `teks`, `isi: [...]` |
| `papan-kapur` | bingkai kayu, judul & hari, rumus ditulis + batang kapur, coretan atom/panah/matahari, bekas hapusan, penghapus | `isi: ['rumus', …]`, `teks`, `hari` |
| `manga` | 3 panel, kotak narasi, garis kecepatan, efek suara, kilau, balon bicara, panel mata besar berkilau + keringat, screentone | `benda`, `teks` ('DOKI!'), `narasi`, `sub` |
| `wayang` | kelir berbingkai ukir, lampu blencong menyala, gunungan berukir, dua wayang berhadapan (tangan bergerak), bayangan ganda, gedebog | `teks` |
| `batik` | latar sogan + parang, bingkai kawung tumbuh, mega mendung di sudut, kartu isen-isen, pita judul, canting menetes | `teks`, `sub`, `benda`/`ikon`, `warna` |
| `retro-80an` | bintang & bintang jatuh, matahari bergaris, gunung garis neon, pohon palem, lantai kisi, teks krom, tampilan VHS (PLAY + waktu) | `teks`, `sub` |
| `clay` | stop-motion 12 fps: awan, matahari berwajah, bukit, pohon, bunga tumbuh, tokoh bulat memantul, sidik jari | `teks`, `benda`, `warna` |
| `kaca` | gumpalan warna, kartu kaca berlapis, bola & cincin kaca, notifikasi meluncur, chip, kursor mengklik | `teks`, `sub`, `ikon`/`benda`, `isi: [...]`, `notif` |

**Adegan khas 21 gaya lagi (pustaka 17).** Dengan ini **semua 50 gaya punya adegan khas**. Gaya skill (`papercut-*`, `kolase-*`, `papan-tulis`, `dokumenter-*`, `infografis-*`, `kinetik`) otomatis memakai adegan khas skill-nya: `diorama`, `kolase`, `papan`, `arsip`, `donat`, `kinetik`. Jadi `{ pakai: 'khas' }` aman dipakai di gaya apa pun.

| `jenis` | Tampilan | Kolom |
|---|---|---|
| `cukil-kayu` | kertas krem, serat kayu, matahari & gunung berarsir, ombak 2 warna, cetakan meleset, kertas ditarik dari papan cetak | `teks`, `benda` |
| `microgame` | latar berganti warna, instruksi kilat, target ditekan tangan, bom bersumbu, level & bintang, stempel BERHASIL | `teks`, `sub`, `benda`/`ikon`, `level` |
| `flat-malam` | kota malam: bulan, bintang jatuh, jendela menyala bergantian, lampu jalan, kucing di tembok, papan iklan | `teks`, `sub`, `benda` |
| `peta-bintang` | peta langit antik: cincin derajat berputar, rasi tergambar, mawar mata angin, kartus judul | `teks`, `sub` |
| `sketchbook` | buku spiral bergaris, sketsa pensil benda, pensil bergerak, catatan merah, sticky note | `teks`, `benda`, `isi: [...]` (catatan), `sub` |
| `cat-air` | warna mekar meresap, tetesan mengalir, sapuan kuas judul, cipratan | `teks`, `benda`, `warna` |
| `line-art` | garis tergambar (matahari, cangkir beruap, tanaman), lalu warna lembut mengisi | `teks`, `benda`, `warna` |
| `papan-gabus` | gabus, polaroid & kliping disematkan, sticky note, benang merah antar-pin | `teks`, `benda`, `isi: [...]`, `sub` |
| `studio-gelap` | lampu sorot, debu dalam cahaya, alas berputar, pantulan lantai, label elegan | `teks`, `sub`, `benda`/`ikon` |
| `kosmik` | nebula, bintang paralaks, planet bercincin, bulan mengorbit, komet | `teks`, `sub` |
| `flat-cerah` | matahari, awan, bukit berlapis, pohon, rumah, layang-layang, burung, papan judul | `teks` |
| `minimal-hitam` | tipografi raksasa, garis tipis, lingkaran aksen, penghitung | `teks` (angka/kata), `label`, `sub`, `warna` |
| `kartun` | bingkai TV kartun, benda melesat, asap POOF, bintang berputar | `teks`, `benda` |
| `emas` | beludru hitam, bingkai emas berornamen, benda berkilau emas, kilau naik, teks emas | `teks`, `sub`, `benda`/`ikon` |
| `gradien` | gradien bergerak, bola lembut, gelombang garis, label pil | `teks`, `sub`, `isi: [...]`, `benda` |
| `stiker` | latar kraft, stiker ikon bermunculan miring, stiker judul terkelupas | `teks`, `sub`, `isi: ['ikon', …]`, `benda`, `warna` |
| `krayon` | gambar anak: langit & rumput diarsir, matahari tersenyum, rumah, keluarga lidi, bunga, huruf krayon | `teks`, `benda` |
| `pastel` | pelangi pastel tergambar, awan, balon melayang, hati & kilau, kartu bulat | `teks`, `sub`, `benda`/`ikon` |
| `vaporwave` | matahari berpotong, lantai kotak-kotak, pilar, palem, jendela pop-up retro + progress | `teks`, `sub`, `jendela` |
| `es` | bunga es merambat, balok es membekukan benda, kristal salju, salju turun, teks beku | `teks`, `sub`, `benda` |
| `tropis` | matahari terbenam, laut & ombak, pasir, palem, bunga sepatu, papan selancar berjudul | `teks`, `sub`, `benda` |

**Templat baru (pustaka 13):**

| `pakai` | Untuk | Kolom |
|---|---|---|
| `balas-komentar` | stiker "Membalas komentar @nama" + jawaban | `nama`, `komentar`, `jawab`, `jawabPada` |
| `profil` | kartu profil hewan/benda/tokoh (≤ 5 baris data) | `nama`, `benda`, `data: [['Habitat', 'Hutan'], …]`, `label`, `cap`, `capPada` |
| `geser-kartu` | kartu digeser kanan (benar) / kiri (salah) + stempel | `kartu: [{teks, benda, benar, pada}]`, `kiri` ('MITOS'), `kanan` ('FAKTA') |
| `rumus` | persamaan bergambar | `rumus: ['telur', '+', 'gula', '=', 'kue']` (operator `+ - × ÷ = →`), `jeda` |
| `alur` | pohon keputusan YA / TIDAK | `tanya`, `ya`, `tidak` (`'teks'` atau `{teks, ikon}`), `pilih`, `pilihPada` |
| `kotak-misteri` | kotak hadiah bergetar lalu terbuka | `benda`, `bukaPada`, `jawab` |
| `struk` | nota belanja tercetak, total menghitung | `item: [{teks, harga}]` (≤ 7), `judulStruk`, `cap`, `capPada` |
| `tinggi` | benda berjajar dengan tinggi sebanding | `item: [{objek/ikon, label, nilai, satuan}]` (≤ 4) |
| `peringatan` | pita bahaya + segitiga "!" | `teks`, `sub` |
| `resep` | bahan masuk panci, lalu hasil muncul | `bahan: ['telur', …]`, `hasil`, `jeda`, `hasilPada` |

**Templat baru (pustaka 14):**

| `pakai` | Untuk | Kolom |
|---|---|---|
| `baterai` | baterai terkuras / terisi (energi tubuh, HP) | `dari`, `nilai` (0–100), `mengisi` (petir), `label` |
| `jam-maju` | jarum jam berputar cepat dari jam A ke B; ikon matahari/bulan ikut berganti | `dari: '22:00'`, `ke: '06:00'`, `label` |
| `kalender-sobek` | lembar kalender disobek satu per satu (bunyi kertas) | `dari` (1), `jumlah` (hari), `bulan` ('HARI KE-'), `label` |
| `celengan` | koin jatuh ke celengan, uang menghitung (bunyi koin) | `jumlah` (≤ 12), `nilai` (per koin), `label` |
| `gelas` | gelas terisi air satu per satu ("5 / 8 gelas") | `jumlah` (≤ 8), `isi`, `label` |
| `dadu` | dadu dikocok atau koin dilempar, lalu berhenti | `mode: 'dadu'/'koin'`, `hasil` (1–6 / 'angka' / 'gambar'), `berhentiPada`, `label` |
| `senter` | layar gelap, sorot senter mencari lalu menemukan benda | `benda`, `sekitar: ['buku', 'jam']` (ikon pengecoh), `ketemuPada`, `jawab` |
| `langkah-kaki` | jejak kaki berjalan, angka menghitung | `jumlah`, `satuan` ('langkah'), `label` |
| `detak` | monitor detak jantung (EKG) + BPM (bunyi detak) | `bpm`, `warna`, `label` |
| `memuat` | layar loading lucu lalu centang | `teks` ('Memuat'), `nilai`, `tips`, `label` |

**Templat baru (pustaka 15):**

| `pakai` | Untuk | Kolom |
|---|---|---|
| `eksperimen` | dua tabung dituang ke labu, warna berubah + gelembung | `warnaA`, `warnaB`, `hasil` (warna), `reaksiPada`, `label` |
| `tumbuh` | biji → tunas → tanaman → pohon → berbuah | `tahap: [...]` (label tiap tahap), `label` |
| `lampu-lalin` | lampu lalu lintas berganti + tulisan | `urutan: [{warna: 'merah'/'kuning'/'hijau', teks, pada}]` |
| `peta-harta` | peta kertas, jalur putus-putus menuju X, peti muncul | `harta` → pakai `benda`, `label` |
| `luncur` | hitung mundur 3-2-1 lalu roket meluncur + asap | `benda`, `luncurPada`, `hitung` (true), `label` |
| `ekspektasi` | panel EKSPEKTASI vs REALITA (bunyi piringan tergores) | `ekspektasi`/`realita: {teks, objek/ikon}`, `realitaPada` |
| `surat` | amplop terbuka, surat keluar berisi pesan | `teks`, `untuk`, `dari`, `bukaPada` |
| `podium` | juara 1-2-3 naik podium + tepuk tangan | `item: [juara1, juara2, juara3]` (`{objek/ikon, label}`), `label` |
| `jepret` | bidikan kamera, kilat, foto polaroid jadi | `benda`, `jepretPada`, `teks` |
| `stopwatch` | stopwatch menghitung sampai waktu tertentu | `detik` (mis. 9.58), `lama`, `label` |

**Adegan khas versi 2 (pustaka 19)**: semua 50 gaya punya adegan khas kedua dengan suasana lain, supaya dua video bergaya sama tidak kembar. Pakai `{ pakai: 'khas', versi: 2 }`. Tanpa `versi` = versi 1. `resep.py` memilih versi otomatis per video (sekarang 1–3). Contoh di `projects/contoh-pustaka-19/`.

| `jenis` | Versi 2 | Kolom |
|---|---|---|
| `neon` | studio radio: layar LED teks berjalan, equalizer neon, gelombang suara, piringan berputar, ● LIVE | `teks`, `sub`, `warna` |
| `pixel` | kotak dialog RPG 8-bit: peta petak, peti harta terbuka, potret ADRIY 8-bit, teks diketik | `teks`, `nama` |
| `terminal` | dasbor pemantau: daftar cek [OK], grafik ASCII, radar memindai, kotak hasil | `isi: [...]`, `teks`, `judul`, `warna` |
| `blueprint` | denah ruangan: dinding tergambar, pintu berayun, perabot, ukuran, arah utara | `teks`, `sub`, `isi: [3 nama ruang]`, `lebar` |
| `pop-art` | 4 panel sablon warna berbeda dengan benda yang sama, halftone, teks tebal | `benda`/`ikon`, `teks`, `sub` |
| `noir` | jalan hujan malam: lampu jalan, siluet berpayung, koran terbang dengan judul | `teks` (judul koran) |
| `hologram` | bola bumi kawat berputar, titik lokasi, garis rute, panel koordinat | `teks`, `sub`, `warna` |
| `papan-kapur` | grafik batang digambar kapur + garis tren + lingkaran + bintang BAGUS | `teks`, `data: [angka]`, `sub` |
| `manga` | halaman pembuka bab: garis fokus, benda beraura, judul, nomor bab, efek suara | `benda`, `teks`, `bab`, `efek`, `sub` |
| `wayang` | gunungan ditancapkan & berputar (ganti babak), gong bergetar | `teks`, `sub` |
| `batik` | kain truntum dijemur & berkibar, teks di kain, daun jatuh | `teks`, `sub`, `warna` |
| `retro-80an` | TV tabung menyala, layar CRT, boombox berdenyut, kaset berputar, VU meter | `teks`, `sub` |
| `clay` | dasar laut plastisin stop-motion: ikan bulat, rumput laut, gelembung, bintang laut | `teks`, `warna` |
| `kaca` | layar kunci HP kaca: jam, widget cuaca & langkah, notifikasi bertumpuk | `jam`, `tanggal`, `teks`, `notif: [{app, teks}]` |
| `cukil-kayu` | poster cetak: sawah berpetak, matahari terbit bergaris, bangau terbang, judul blok | `teks` |
| `microgame` | TANGKAP!: benda jatuh ke keranjang, skor naik, bar waktu, BERHASIL | `teks`, `sub`, `benda`/`ikon` |
| `flat-malam` | kamar jam 2 pagi: jendela bulan, lampu meja, HP menyala di bantal, zzz | `teks`, `sub`, `jam` |
| `peta-bintang` | teleskop kuningan + lingkaran lensa: rasi tergambar & bernama, catatan pengamat | `teks`, `sub`, `nama`, `rasi: [[x,y],…]` |
| `sketchbook` | storyboard 3 panel pensil, benda bergerak antar-panel, catatan merah, pensil | `teks`, `benda`, `isi: [3 catatan]` |
| `cat-air` | danau di kaki gunung: pantulan bergoyang, perahu layar, burung, sapuan judul | `teks`, `warna` |
| `line-art` | satu garis tanpa putus menggambar rumah, pohon, matahari, lalu diwarnai | `teks`, `sub`, `warna` |
| `papan-gabus` | papan rencana: kalender dilingkari, daftar tugas dicentang, kartu, benang | `teks`, `sub`, `isi: [3 tugas]`, `bulan` |
| `studio-gelap` | panggung presentasi: tirai, layar besar menyala, mikrofon, lampu sorot, penonton | `teks`, `sub`, `ikon`/`benda` |
| `kosmik` | roket melintas di depan planet raksasa, bintang warp, sabuk asteroid, panel misi | `teks`, `sub` |
| `flat-cerah` | taman kota: pesepeda lewat, bangku, kolam & bebek, balon terlepas, papan petunjuk | `teks` |
| `minimal-hitam` | garis waktu minimal: titik + tahun + kata muncul berurutan | `teks`, `sub`, `isi: [[tahun, kata], …]`, `warna` |
| `kartun` | acara TV kartun: tirai terbuka, papan judul berbohlam, benda memantul di panggung | `teks`, `sub`, `benda` |
| `emas` | piala emas berputar di podium marmer, sinar, konfeti emas, pita juara | `teks`, `sub` |
| `gradien` | kartu UI melayang: statistik + grafik, avatar, tombol | `teks`, `sub`, `label`, `angka` |
| `stiker` | laptop ditempeli stiker satu per satu, stiker judul terkelupas | `teks`, `isi: ['ikon', …]`, `warna` |
| `krayon` | gambar anak di laut: ombak diarsir, perahu layar, ikan, matahari tersenyum | `teks` |
| `pastel` | pesta teh: cangkir beruap hati, macaron bertumpuk, kue, vas bunga, kartu | `teks`, `sub` |
| `vaporwave` | desktop 90-an: ikon, jendela Paint menggambar hati, kursor, taskbar teks berjalan | `teks`, `sub`, `judul`, `jam` |
| `es` | danau beku di bawah aurora: retakan menjalar, penguin meluncur, cemara bersalju | `teks`, `sub` |
| `tropis` | hutan tropis: daun monstera, air terjun berkabut, burung beo, kupu-kupu, papan kayu | `teks` |
| gaya skill | papercut → diorama kota/gunung/ombak; kolase → huruf guntingan 2 baris + cap TERBUKTI; papan-tulis → grafik + panah + centang; dokumenter → arsip dengan kompas & tempat; infografis → piktogram; kinetik → mode tumpuk | sama seperti versi 1 (`isiAngka` untuk piktogram) |

**Adegan khas versi 3 (pustaka 22)**: suasana ketiga untuk semua 50 gaya, `{ pakai: 'khas', versi: 3 }`. `resep.py` memilih versi 1, 2, atau 3 otomatis per video. Contoh di `projects/contoh-pustaka-22/`.

| `jenis` | Versi 3 | Kolom |
|---|---|---|
| `neon` | terowongan neon: cincin cahaya melaju ke kamera, teks bersinar di ujung | `teks`, `sub`, `warna` |
| `pixel` | papan skor tertinggi 8-bit, skor baru berkedip, koin berputar, INSERT COIN | `isi: [[nama, skor], …]`, `skor`, `judul`, `teks` |
| `terminal` | obrolan dengan bot: wajah robot ASCII, pesan diketik bergantian | `isi: [['kamu'/'bot', pesan], …]`, `teks` |
| `blueprint` | roda gigi bertautan berputar, panah gaya, label bagian, rasio | `teks`, `sub` |
| `pop-art` | iklan retro: benda besar, ledakan "BARU!", sinar, pita slogan | `benda`, `harga`, `teks` |
| `noir` | ruang interogasi: lampu berayun, laporan diketik, kopi mengepul | `teks` |
| `hologram` | dinding panel data, panel ditarik ke tengah oleh tangan cahaya | `teks`, `sub`, `warna` |
| `papan-kapur` | peta konsep kapur: lingkaran tengah + 4 cabang bergambar | `teks`, `isi: [4]`, `ikon: [4]` |
| `manga` | komik 4 panel (yonkoma) dengan balon bicara | `benda`, `isi: [4 balon]`, `teks` |
| `wayang` | bayangan tangan di kelir: burung mengepak lalu anjing | `teks` |
| `batik` | proses membatik: canting menggambar lilin, lalu kain dicelup warna | `teks`, `warna` |
| `retro-80an` | konsol genggam retro rancangan sendiri + permainan penangkap | `teks`, `sub` |
| `clay` | huruf plastisin jatuh & memantul membentuk judul, alat clay | `teks` (≤ 10 huruf), `sub` |
| `kaca` | jam tangan pintar kaca: cincin aktivitas, detak, notifikasi | `jam`, `teks` |
| `cukil-kayu` | potret benda/hewan cukilan berbingkai ornamen + cap | `benda`, `teks`, `cap` |
| `microgame` | PILIH PINTU! satu dari tiga pintu terbuka berisi hadiah | `teks`, `sub`, `benda`, `jawab` (0–2) |
| `flat-malam` | desa malam: bulan purnama, rumah panggung, kunang-kunang | `teks`, `sub` |
| `peta-bintang` | planisfer: piringan langit berputar di balik jendela oval | `teks`, `sub` |
| `sketchbook` | halaman jurnal: judul, daftar dicoret, kotak PENTING, doodle | `teks`, `isi: [...]`, `sub` |
| `cat-air` | bunga cat air mekar kelopak demi kelopak, warna menetes | `teks`, `warna` |
| `line-art` | garis kontur topografi bergerak + penanda puncak | `teks`, `sub`, `puncak`, `warna` |
| `papan-gabus` | papan inspirasi: palet warna, polaroid, kain, kutipan, daun | `teks`, `sub`, `benda`, `warna2: [5 warna]` |
| `studio-gelap` | foto produk: benda di meja putar, softbox, kilat kamera, label | `benda`/`ikon`, `teks`, `sub` |
| `kosmik` | permukaan bulan berkawah, Bumi terbit, jejak kaki | `teks`, `sub` |
| `flat-cerah` | pantai cerah: payung, istana pasir, kepiting, camar | `teks` |
| `minimal-hitam` | kata raksasa terbelah, celah berwarna memperlihatkan kata kedua | `teks`, `sub`, `label`, `warna` |
| `kartun` | rumah kartun berwajah: jendela berkedip, benda mengintip | `teks`, `benda` |
| `emas` | peti harta terbuka bercahaya, koin berhamburan, permata | `teks`, `sub` |
| `gradien` | bola 3D mengilap berganti warna + cincin + judul gradien | `teks`, `sub` |
| `stiker` | album stiker: stiker ditempel tepat di kotak, satu kotak "?" | `teks`, `isi: ['ikon', …]`, `sub` |
| `krayon` | luar angkasa versi anak: roket meluncur, planet, alien | `teks` |
| `pastel` | kamar pastel: jendela awan, rak, lampu bulan, kucing tidur | `teks` |
| `vaporwave` | kolam renang retro: matahari berpotong, pelampung, palem, teks krom | `teks` |
| `es` | gua es: stalaktit menetes, kristal berkilau | `teks`, `sub` |
| `tropis` | terumbu karang: karang bercabang, anemon, ikan berenang | `teks`, `sub` |
| gaya skill | papercut → diorama ombak/kota/gunung (bergantian); kolase → judul + kliping + cap CATAT; papan-tulis → orang & bintang; dokumenter → arsip dengan buku; infografis → grafik batang; kinetik → gaya ketik/tumbuk | sama seperti versi 1 |

**Templat baru (pustaka 20)**, contoh di `projects/contoh-pustaka-20/`:

| Templat | Isi | Kolom |
|---|---|---|
| `antrean` | barisan orang maju ke loket, layar nomor antrean berganti | `jumlah` (5), `nomor`, `loket`, `label` |
| `venn3` | diagram Venn tiga lingkaran + irisan tengah | `a`, `b`, `c` (`'teks'` atau `{label}`), `tengah`, `label` |
| `kartu-ucapan` | kartu terlipat terbuka, ucapan muncul per baris, hati & bintang melayang | `depan`, `isi`, `dari`, `ikon` |
| `jam-sehari` | jadwal sehari vertikal (jam, kegiatan, ikon), penanda waktu turun, satu baris disorot | `jadwal: [['06:00', 'Bangun', 'matahari'], …]`, `sorot` |
| `pengumuman` | papan pengumuman berbingkai kayu, kertas ditempel, toa, stempel | `kepala`, `isi: [...]` (≤ 3), `cap` |
| `petunjuk` | tiang papan petunjuk jalan, panah kiri/kanan bergoyang | `arah: [{teks, ke: 'kiri'/'kanan', ikon}]`, `label` |
| `rapor` | kartu rapor, nilai naik, coretan merah di bawah batas, catatan, stempel | `mapel: [['Matematika', 85], …]`, `kepala`, `batas` (75), `catatan`, `cap` |
| `pesan-suara` | gelembung pesan suara diputar (gelombang, durasi), lalu transkrip diketik | `nama`, `durasi`, `teks` |
| `cuaca` | prakiraan cuaca: suhu hari ini besar + 3–5 hari, hujan turun bila ada hari hujan | `kota`, `hari: [['Sen', 'matahari', 31], …]`, `label` |
| `tiket` | tiket konser/kereta, barcode, bagian kanan disobek | `acara`, `tanggal`, `kursi`, `jenis`, `sobekPada`, `label` |

**Templat baru (pustaka 18)**, contoh di `projects/contoh-pustaka-18/`, dipakai juga oleh resep debat, tantangan-7-hari, pov-benda, wawancara, tiga-waktu, tiga-level, benar-salah-kilat, tiga-kantong, tiga-kata, pertanyaan-anak:

| Templat | Isi | Kolom |
|---|---|---|
| `skor` | papan skor debat, skor naik per ronde, piala & stempel MENANG/SERI | `kiri`, `kanan` (nama tim), `ronde: [[1,0],[0,1],…]`, `namaRonde` |
| `tantangan` | kalender tantangan N hari dicentang satu per satu + bar progres | `hari` (7), `selesai`, `judul`, `label` |
| `pov` | teks "POV:" ala video pendek + bingkai kamera merekam (REC) | `teks`, `benda`, `sub` |
| `wawancara` | studio wawancara: tamu (hewan/benda), mikrofon, lower third + LIVE, tanya-jawab | `benda`, `nama`, `peran`, `tanya`, `jawab`, `jawabPada` |
| `jadwal-hari` | kartu pagi / siang / malam, satu disorot TERBAIK | `isi: [pagi, siang, malam]`, `sorot` (0–2), `sorotPada`, `cap`, `label` |
| `level` | jalur level ala game, bintang, gembok terbuka, penanda naik | `level: [...]`, `aktif`, `label` |
| `benar-salah` | pernyataan + tombol BENAR/SALAH + hitung mundur 3 detik, lalu jawaban | `teks`, `benar` (true/false), `jawabPada`, `sub` |
| `kantong` | uang dibagi ke toples, isi & koin naik sesuai persen | `kantong: [{label, persen, ikon}]`, `total` |
| `kamus` | halaman kamus: kata distabilo, ejaan, arti diketik, asal, contoh | `entri`, `ejaan`, `jenis`, `arti`, `asal`, `contoh` |
| `kenapa` | anak terus bertanya "kenapa?" (gelembung menumpuk), lalu jawaban | `tanya: [...]`, `jawab`, `jawabPada`, `anak: {jenis, muka}` |

Catatan: kolom `kata` di adegan mana pun dipakai fitur sorot kata, jadi templat kamus memakai `entri`.

**Tokoh pendamping** (aturan §15: boleh ada, tidak memakai baju bertulisan ADRIY). Digambar dengan gaya aktif.
- Fungsi: `orangLain(x, y, tinggi, { jenis, muka, lengan, hadap, tanda })`.
- `jenis`: anak, remaja, guru, ibu (berhijab), bapak, nenek, dokter, polisi, koki, pelajar, teman-a, teman-b.
- `muka`: senang, kaget, sedih, marah, bingung, ngakak, netral, ngantuk.
- `lengan`: turun, lambai, angkat, tunjuk.

| `pakai` | Untuk | Kolom |
|---|---|---|
| `ngobrol` | ADRIY & tokoh pendamping bergantian bicara | `teman: {jenis, muka (boleh per kalimat), lengan}`, `bicara: [{siapa: 'adriy'/'teman', teks, pada}]` |
| `kerumunan` | banyak orang bereaksi bersama (≤ 7) | `jumlah`, `jenis: [...]`, `muka` (boleh per kalimat), `lengan`, `sorot` |
| `peta` | peta Indonesia / dunia + pin + rute | `wilayah: 'indonesia'/'dunia'`, `pin: ['Jakarta', {kota, teks, xy, pada}]`, `rute` |

Kota di peta Indonesia: Banda Aceh, Medan, Padang, Palembang, Jakarta, Bandung, Yogyakarta, Surabaya, Denpasar, Pontianak, Balikpapan, Makassar, Manado, Kupang, Ambon, Jayapura.
Negara di peta dunia: Indonesia, Jepang, Cina, India, Arab, Rusia, Inggris, Mesir, Afrika Selatan, Amerika, Brasil, Australia.

**Layar aplikasi HP** (`pakai: 'aplikasi', app: '…'`). Angka di layar berjalan otomatis sepanjang adegan:

| `app` | Kolom |
|---|---|
| `video-call` | `nama` |
| `peta` (rute tergambar) | `dari`, `ke` |
| `keranjang` (total menghitung) | `item: [{teks, harga}]` |
| `kalkulator` | `angka`, `rumus` |
| `kalender` | `tanggal: [..]`, `judulBulan` |
| `game` (nyawa berkurang) | `nyawa` (0–1), `skor` |
| `cuaca` | `suhu`, `kondisi`, `kota` |
| `galeri` | `jumlah` |
| `timer` | `detik` |
| `medsos` (suka bertambah) | `suka`, `teks` |

`rancang_adegan.py` otomatis memakai situasi, cahaya per bagian (§7), transisi per bagian, dan kamera di hook.

**Adegan khas gaya skill.** Pustakanya dimuat otomatis, dan bisa dipakai dengan gaya apa pun:

| `pakai` | Dari skill | Kolom |
|---|---|---|
| `diorama` | papercut: pemandangan kertas berlapis naik | `palet: senja/laut/hutan/malam/permen`, `isi: bukit/kota/ombak/gunung`, `teks` |
| `papan` | whiteboard: ditulis & digambar tangan | `isi: ['teks', {gambar: lampu/orang/grafik/centang/bintang/panah, warna}]`, `laju` |
| `arsip` | dokumenter: film lama, Ken Burns, kartu tanggal, lower third | `tahun`, `tempat`, `nama`, `peran`, `src` atau `ikon`, `label` |
| `donat` | infografis: donat | `data: [{label, nilai}]`, `tengah`, `sub`, `sumber` |
| `piktogram` | infografis: "3 dari 10 orang" | `total`, `isi`, `label`, `sumber` |
| `kinetik` | kinetic typography: kata narasi muncul ikut suara (caption disembunyikan) | `mode: ganti/tumpuk` |
| `kolase` | mixed media: huruf guntingan, kliping, cap | `guntingan: ['BARIS 1', …]`, `kliping`, `cap`, `capPada` |

| `pakai` | Untuk | Kolom khusus |
|---|---|---|
| `kustom` | adegan khusus yang tidak ada templatnya | `gambar(t, a, sp)` berisi kode Canvas biasa |
| `akhir` | kartu "Stay Curious, World!" (otomatis ditambahkan untuk kalimat `z`) | |

**Ikon** (`ikon.js`, 107; 40 terbaru: sendok, kue, roti, telur, susu, es-krim, permen, wortel, kucing, anjing, burung, kupu, semut, payung, sepatu, kaos, topi, kacamata, gunting, penggaris, kardus, troli, struk, kartu, mikroskop, magnet, tabung, atom, dna, otot, paru, colokan, stik-game, headphone, mikrofon, play, jempol, bagikan, simpan, lonceng): lampu, jam, hati, otak, tetes, api, bintang, petir, perisai, koin, uang, hp, mata, bicara, kaca-pembesar, piring, termometer, bulan, matahari, awan, centang, silang, tanya, seru, buku, gelas, kalender, rumah, pohon, ombak, bumi, roket, gembok, megafon, baterai, kamera, panah, mobil, pesawat, sepeda, sekolah, tas, pensil, laptop, jam-pasir, kunci, hadiah, piala, medali, bendera, lokasi, kompas, telinga, gigi, tulang, virus, pil, apel, mangkuk, kopi, hujan, gunung, daun, bunga, ikan, wifi, musik, tidur. Panggil dengan `ikon(nama, x, y, ukuran, {age, warna})`.

Contoh semua templat tambahan: `projects/contoh-pustaka-2/`, `-3/` (latar, objek, kuis, dialog, galeri), `-4/` (diagram, efek, latar baru), `-5/` (16 situasi + pustaka animasi), `-6/` (30 situasi tambahan + 6 latar), `-7/` (30 situasi, 12 latar, 10 layar aplikasi), `-8/` (10 templat gerak cerita + 24 situasi), `-9/` (caption, bab, stop, kejutan, belah, 40 ikon), `-10/` (tokoh pendamping, stiker reaksi, peta), dan `-11/` (ADRIY close-up, pip, 12 diagram sains), `-12/` (12 diagram sains tambahan + 8 templat baru), `-13/` (10 templat baru), `-14/` (10 templat baru lagi), `-15/` (10 templat baru lagi), `-16/` (adegan khas 14 gaya; cek tiap adegan dengan `--gaya=<jenis>`), `-17/` (21 gaya lagi + gaya skill). Data contoh, bukan fakta.

**Ciri khas gaya skill** (bukit kertas papercut, tangan menggambar whiteboard, Ken Burns dokumenter, grafik infografis, kata bergerak kinetik) dipakai lewat adegan `kustom` dengan fungsi pustakanya (`PC`, `MM`, `WB`, `DOK`, `IG`, `KT`, lihat SKILL.md masing-masing). Templat biasa memberi latar, tekstur, garis, dan transisi gaya itu.

**Warna:** `PAL.aksen`, `PAL.aksen2`, `PAL.aksen3`, `PAL.baik`, `PAL.teks` (`PAL.gelap` = latar gelap). Semuanya mengikuti gaya aktif.

## Kapan pakai `kustom`

Pakai templat untuk sebagian besar adegan, lalu `kustom` hanya untuk 1–3 adegan yang menjadi "momen khas" video (misalnya perut dibelah, peta rute burung). Cara ini menghemat waktu dan token tanpa membuat semua video terlihat sama.

**SFX otomatis** (bisa diubah lewat `SFX_BAWAAN.nama = ['saya:…wav', vol]`):

| Momen | SFX |
|---|---|
| pindah adegan | whoosh |
| item muncul | pop |
| `kata` | impact |
| `cap` benar | ding |
| `cap` salah/mitos | buzzer |
| `angka` | data-progress |
| `nama-akun` | sting-bright-short |
| penutup | sting-warm-long |

Tambahan lain bisa ditulis di `window.cuesTambahan = () => { c(waktu, 'kit:…', vol); }`.

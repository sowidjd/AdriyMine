# Resep video (hemat waktu)

Resep adalah **format video siap pakai** di atas alur wajib §12 (hook → masalah → dugaan umum → penyebab → nama channel → solusi → rangkuman → CTA → "Stay Curious, World!").

Satu perintah menyiapkan:
- **folder video**;
- **naskah**: 14 dari 44 kalimat langsung terisi kalimat pustaka suara, sehingga syarat §17 minimal 30% terpenuhi. Kalimat yang dipilih adalah kalimat yang belum pernah dipakai video lain;
- **16 adegan**: urutan templat, 1 adegan khas gaya, stempel nama channel, dan pilihan CTA.

Yang tersisa hanya mengisi **fakta topik** (tanda `…`). Bank fakta bersumber ada di `projects/_bersama/fakta/`.

```bash
python3 projects/_bersama/resep.py                                   # daftar resep
python3 projects/_bersama/resep.py mitos-atau-fakta kedutan "Mata kedutan, pertanda apa?" --nama N5
python3 projects/_bersama/buat_video.py projects/kedutan --tanpa-narasi --lembar   # cek tampilan dulu
python3 projects/_bersama/buat_video.py projects/kedutan                            # video final
```

Opsi: `--gaya` (bawaan: gaya resep yang belum dipakai 3 video terakhir), `--tokoh`, `--nama N<k>` (bentuk nama channel §16), `--suara amy`, `--timpa`.

## Daftar resep

| Resep | Format | Cocok untuk | Gaya saran |
|---|---|---|---|
| `fakta-beruntun` | 5 fakta beruntun | fakta umum, hewan, tubuh, alam | pop-art, kartun, flat-cerah, stiker |
| `mitos-atau-fakta` | Mitos atau fakta? | kepercayaan populer, kesehatan | noir, blueprint, minimal-hitam, papan-kapur |
| `kenapa-bisa` | Penjelasan ilmiah | sains sehari-hari | blueprint, papan-kapur, line-art, infografis-terang |
| `di-dalam-tubuh` | Yang terjadi di tubuh | tubuh & kesehatan | studio-gelap, hologram, kaca, flat-malam |
| `kisah-penemuan` | Asal-usul / penemuan | sejarah | dokumenter-arsip, cukil-kayu, noir, wayang |
| `dulu-vs-sekarang` | Dulu vs sekarang | teknologi, kebiasaan | retro-80an, vaporwave, pixel, sketchbook |
| `jebakan-hp` | Jebakan HP & internet | HP, scroll, fokus | terminal, neon, kaca, hologram |
| `uang-bocor` | Uang bocor halus | uang & belanja | emas, flat-cerah, stiker, pop-art |
| `isi-kepala` | Isi kepala & perasaan | perasaan, sosial | cat-air, pastel, krayon, manga |
| `bagaimana-jika` | Bagaimana jika…? | sains spekulatif | kosmik, hologram, retro-80an, es |
| `seberapa-besar` | Skala / rekor | perbandingan, hewan | kartun, tropis, papercut-hutan, stiker |
| `kuis-tebak` | Kuis, tebak dulu | jawaban mengejutkan | microgame, pixel, pop-art, flat-cerah |
| `eksperimen-dapur` | Eksperimen sederhana | sains dapur, wujud zat | papan-kapur, blueprint, clay, sketchbook |
| `dunia-hewan` | Kenalan sama hewan | alam & hewan | papercut-hutan, tropis, cat-air, kartun |
| `luar-angkasa` | Jelajah luar angkasa | astronomi | kosmik, peta-bintang, hologram, retro-80an |
| `rutinitas-harian` | Satu hari bersama kebiasaan | waktu, tidur | flat-cerah, flat-malam, krayon, sketchbook |
| `cerita-pendek` | Cerita dengan pelajaran | sosial, perasaan | papan-tulis, kolase-kraft, wayang, krayon |
| `kabar-viral` | Lagi ramai: cek fakta | pertanyaan penonton | terminal, minimal-hitam, gradien, noir |
| `langkah-praktis` | Langkah praktis | solusi kebiasaan | stiker, flat-cerah, pastel, clay |
| `misteri` | Misteri terpecahkan | fakta aneh, teknologi | noir, flat-malam, dokumenter-arsip, minimal-hitam |

## Resep 3 poin (30 resep)

Isi utama video dibagi jadi **3 poin**: poin 1 di `p1–p3`, poin 2 di `p4–p5`, nama channel, lalu poin 3 di `p6–p8`. Kalimat penanda poin diambil otomatis dari pustaka suara, satu set per video supaya tidak campur:
- "Yang pertama / Yang kedua / Yang ketiga";
- "Nomor satu / dua / tiga";
- "Nomor tiga / Nomor dua / Dan nomor satu yang paling mengejutkan" (hitung mundur);
- "Bagian pertama / kedua / ketiga";
- "Pertama, / Kedua, / Ketiga,".

Rangkuman `r1` otomatis "Kita rangkum jadi tiga poin, ya." Beberapa resep juga mengisi kalimat pengantar ("Ada tiga alasan utama.", "Ini dia tiga fakta yang jarang diketahui.", "Ada tiga cara gampang.", "Kita bagi jadi tiga bagian."). Hasil uji: 36–43% kalimat dari pustaka.

| Resep | Format | Cocok untuk | Gaya saran |
|---|---|---|---|
| `tiga-alasan` | 3 alasan kenapa… | kebiasaan aneh, otak | line-art, papan-gabus, kinetik, sketchbook |
| `tiga-tanda` | 3 tanda kamu… | perasaan, sosial, HP | cat-air, manga, pastel, kolase-kraft |
| `tiga-kesalahan` | 3 kesalahan saat… | belajar, tidur, uang | noir, studio-gelap, minimal-hitam, terminal |
| `tiga-fakta` | 3 fakta jarang diketahui | hewan, alam, sains | tropis, papercut-hutan, kartun, cukil-kayu |
| `tiga-cara` | 3 cara gampang… (3 langkah di solusi) | solusi kebiasaan | clay, pastel, microgame, gradien |
| `tiga-mitos` | 3 mitos yang masih dipercaya | kesehatan, tubuh | blueprint, papan-kapur, infografis-terang, es |
| `tiga-tahap` | Yang terjadi dalam 3 tahap | proses tubuh & sains | hologram, kaca, line-art, studio-gelap |
| `tiga-tipe` | 3 tipe orang saat… | sosial, chat, uang | pop-art, manga, stiker, vaporwave |
| `tiga-kebiasaan` | 3 kebiasaan kecil yang diam-diam… | uang, fokus, HP | emas, flat-malam, neon, batik |
| `tiga-pertanyaan` | 3 pertanyaan kalian soal… | teknologi, komentar penonton | terminal, gradien, kaca, hologram |
| `tiga-zaman` | Dari 3 zaman | sejarah & asal-usul | dokumenter-arsip, cukil-kayu, wayang, retro-80an |
| `tiga-ronde` | A vs B dalam 3 ronde | perbandingan dua pilihan | microgame, pixel, neon, pop-art |
| `tiga-angka` | 3 angka yang bikin kaget | statistik kebiasaan | infografis-terang, minimal-hitam, gradien, emas |
| `tiga-di-otak` | 3 hal yang terjadi di otak | otak & perasaan | studio-gelap, kosmik, neon, flat-malam |
| `tiga-trik` | 3 trik 1 menit (3 langkah di solusi) | trik praktis cepat | krayon, stiker, papan-tulis, clay |
| `tiga-hewan` | 3 hewan dengan kemampuan… | hewan & alam | papercut-laut, tropis, cat-air, kartun |
| `tiga-benda` | 3 benda di rumah yang ternyata… | sains sehari-hari | flat-cerah, clay, sketchbook, kolase-kraft |
| `tiga-sinyal` | 3 sinyal tubuh yang sering diabaikan | tubuh & kesehatan ringan | kaca, studio-gelap, pastel, line-art |
| `tiga-skenario` | Kalau terjadi, 3 kemungkinan | sains spekulatif | kosmik, vaporwave, es, hologram |
| `tiga-waktu` | Pagi, siang, malam | waktu, tidur, makan | flat-malam, gradien, krayon, papan-gabus |
| `tiga-level` | 3 level, kamu di mana? | kebiasaan, HP, uang | microgame, pixel, neon, manga |
| `tiga-kebetulan` | 3 penemuan karena kebetulan | sejarah penemuan | dokumenter-arsip, cukil-kayu, kolase-koran, noir |
| `tiga-tempat` | 3 tempat paling… | geografi, rekor dunia | peta-bintang, papercut-hutan, tropis, es |
| `tiga-kantong` | Bagi uang ke 3 kantong | uang & menabung | emas, stiker, flat-cerah, batik |
| `tiga-kata` | 3 kata yang ternyata… | bahasa & asal-usul kata | kinetik, papan-tulis, line-art, wayang |
| `tiga-ilusi` | 3 trik otak yang menipumu | otak & persepsi | vaporwave, pop-art, hologram, kolase-koran |
| `tiga-fitur` | 3 fitur HP yang jarang dipakai | teknologi & HP | terminal, kaca, gradien, neon |
| `tiga-eksperimen` | 3 eksperimen di rumah (3 langkah di solusi) | sains dapur | papan-kapur, blueprint, clay, krayon |
| `tiga-tanda-alam` | 3 tanda dari alam | cuaca & alam | cat-air, papercut-hutan, batik, sketchbook |
| `tiga-kalimat` | 3 kalimat kecil yang sering kita ucapkan | sosial & perasaan | manga, pastel, kolase-kraft, pop-art |

```bash
python3 projects/_bersama/resep.py tiga-alasan kulkas "3 alasan kamu buka kulkas padahal nggak lapar" --nama N3
```

## Format lain (15 resep)

| Resep | Format | Cocok untuk | Gaya saran |
|---|---|---|---|
| `hitung-mundur-5` | Top 5 hitung mundur ("Nomor lima… Dan nomor satu yang paling mengejutkan" otomatis) | fakta, rekor | pop-art, retro-80an, neon, kartun |
| `pov-benda` | POV: kalau aku jadi… | tubuh, sains, benda | kartun, clay, krayon, papercut-laut |
| `wawancara` | Wawancara dengan hewan/benda | hewan, benda, organ | manga, stiker, flat-cerah, papercut-hutan |
| `debat` | Tim A vs tim B (CTA "Kamu tim yang mana?") | dua pilihan sehari-hari | pop-art, microgame, gradien, neon |
| `surat-diri` | Surat untuk diriku | perasaan & motivasi | cat-air, pastel, sketchbook, krayon |
| `tantangan-7-hari` | Tantangan 7 hari | kebiasaan baru | stiker, flat-cerah, microgame, papan-gabus |
| `sehari-tanpa` | Sehari tanpa… | HP, gula, kebiasaan | minimal-hitam, noir, line-art, es |
| `rumus-sukses` | Rumus rahasia… | belajar, uang, kebiasaan | papan-kapur, blueprint, emas, infografis-terang |
| `enam-puluh-detik` | Dalam 60 detik… | tubuh, dunia, internet | hologram, terminal, studio-gelap, infografis-terang |
| `perjalanan-benda` | Perjalanan sebuah… | makanan dalam tubuh, sampah, paket | papercut-hutan, kolase-kraft, flat-cerah, cat-air |
| `benar-salah-kilat` | Benar atau salah? Jawab 3 detik | kumpulan mitos cepat | microgame, pop-art, stiker, neon |
| `sebelum-sesudah` | Sebelum & sesudah | tubuh & kebiasaan | kaca, gradien, pastel, line-art |
| `angka-sehari` | Dalam sehari, tubuhmu… | tubuh & angka | infografis-terang, studio-gelap, kosmik, blueprint |
| `ekspektasi-realita` | Ekspektasi vs realita | rencana, liburan, belanja | manga, pop-art, vaporwave, kolase-koran |
| `pertanyaan-anak` | Pertanyaan anak kecil yang susah dijawab | sains dasar | krayon, kartun, papan-tulis, papercut-laut |

## Yang diisi otomatis vs yang harus ditulis

| Kalimat | Isi otomatis dari pustaka suara |
|---|---|
| `m1` | pembuka masalah "gue banget" (kategori `ua`, atau yang sesuai resep) |
| `d1` | pengantar mitos/dugaan umum |
| `p1`, `p7` | transisi masuk penjelasan |
| `p5` | reaksi ("Hah, kok bisa?") |
| `p11` | penutup penjelasan ("Masuk akal, kan?") |
| `s1`, `s5` | pembuka & penyemangat solusi |
| `r1` | kesimpulan umum |
| `a1` | nama channel (kode N) |
| `c1` | "Nah, sekarang giliran kamu." |
| `c3` | alasan menjawab |
| `c4` | CTA kedua (simpan/kirim) |
| `z` | "Stay Curious, World!" |

**Ditulis sendiri:** hook `h1–h3`, contoh masalah, fakta & penjelasan inti, langkah solusi, dan pertanyaan CTA `c2`.

Kalimat otomatis boleh diganti dengan kalimat lain dari kategori yang sama (`python3 projects/suara/pustaka/cari.py <kata>`). Tetap cek aturan variasi §16 dengan `rencana.py`: hook, bentuk nama channel, pertanyaan CTA, alasan, dan CTA kedua.

## Menambah resep

Tambah entri di `resep/resep.json`:
- `adegan` berisi 14 pasangan `[templat, kolom]` untuk kelompok kalimat: `h1-h3`, `m1-m3`, `m4-m6`, `m7-m9`, `d1-d2`, `d3-d4`, `p1-p3`, `p4-p5`, `p6-p8`, `p9-p11`, `s1-s3`, `s4-s6`, `s7-s8`, `r1-r2`.
- Adegan `nama-akun` (`a1-a1b`) dan `pilihan` (`c1-c4`) ditambahkan otomatis.
- `pustaka` (opsional) menimpa kategori kalimat per id. Contoh: `{"p1": "vx"}` untuk pembuka cerita, `{"d4": "#vu12"}` untuk satu kalimat tertentu.
- `poin` (opsional, resep 3 poin) memberi beberapa set penanda poin, misalnya `{"p1 p4 p6": [["vb11","vb12","vb13"], ["vu06","vu07","vu08"]]}`. Satu set dipilih per video.

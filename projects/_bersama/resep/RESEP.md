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
- `pustaka` (opsional) menimpa kategori kalimat per id. Contoh: `{"p1": "vx"}` untuk pembuka cerita.

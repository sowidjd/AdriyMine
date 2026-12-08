# Naskah 07: Dia Menerima Pesan dari Dirinya Sendiri 10 Tahun ke Depan!

Serial "Pesan dari Masa Depan" (3 part). Cerita, susunan adegan, dan dialog **dari pemilik** (7 Des 2026), dipakai apa adanya.
Part 1 dibuat dan dievaluasi dulu, baru Part 2 dan Part 3 (keputusan pemilik).

## Pemeran

| Tokoh | Id pustaka | Suara |
|---|---|---|
| Raka (pencerita "gue") | `raka7` | dimas (1,0–1,02); isi pesan dibacakan Raka sendiri |
| Pria tua (Raka dari masa depan) | `raka-tua` | dimas, nada −2 semiton, tempo 0,93 |
| Ibu (hanya di foto) | `ibu7` | – |

## Part 1: Pesan Pertama (susunan adegan pemilik)

1. Raka di kamar, malam, main HP. Pesan dari nomor tak dikenal: "Besok pukul 08.15, jangan naik bus yang biasa kamu naiki." → "Siapa ini? Orang iseng?" → diabaikan.
2. Pagi: hampir terlambat kerja, lari ke halte, bus langganan menunggu, teringat pesan, menunggu bus berikutnya. Kabar: bus itu kecelakaan. Raka terdiam.
3. Malam berikutnya: "Aku tahu kamu mulai percaya." / "Siapa kamu sebenarnya?" / "Aku adalah kamu. Sepuluh tahun dari sekarang." / "Lucu sekali. Kalau memang kamu aku, apa yang sedang kupikirkan sekarang?" / "Kamu sedang melihat foto ibu di atas meja, dan kamu masih merasa bersalah karena kejadian tiga tahun lalu." Foto Ibu benar ada di meja.
4. Raka mulai mengikuti pesan. Pesan baru: "Besok pukul 19.30, jangan percaya kepada siapa pun yang datang ke rumahmu." / "Kenapa? Apa yang akan terjadi?" / "Karena mereka akan mencarimu."
5. 19.30 pintu diketuk. Raka mengintip lewat jendela: pria familiar, mengangkat wajah: wajahnya sama, jauh lebih tua.
6. Pintu dibuka: "Siapa kamu?" / "Aku sudah bilang melalui pesan. Aku adalah kamu." / "Bagaimana mungkin?" / "Tidak ada waktu untuk menjelaskan semuanya. Kamu harus ikut denganku." / "Kenapa aku harus percaya?" / pria tua terdiam / "Sepuluh tahun dari sekarang, kamu akan melakukan sesuatu yang menghancurkan hidup kita."

Latar: `kamar7` (+ benda depan `kasur07`), `halte`, `ruangdepan`. Sisipan: `chat07`, `berita07`, `fotoibu07`, `jendela07`, `lanjut`.

## Part 2: Dua Diri dari Masa Depan (Adegan 5–6 pemilik)

Dialog `../07-pesan-part2/dialog.json` (b1–b40). Lanjut langsung dari pintu depan, malam yang sama.
Kalimat yang **ditulis dari poin kerangka pemilik** (bukan dialog asli pemilik): b3 "Tolong jelasin semuanya.", b4–b7 (penjelasan mesin), b18 "Jangan pernah membuat mesin itu.", b25 (Raka mulai curiga).
Isi pesan nomor tak dikenal: "Jangan percaya dia." / "Bagus. Sekarang kamu sudah tidak bersama dia." / "Aku adalah kamu. Sepuluh tahun dari sekarang." / "Tapi kali ini, aku adalah masa depan yang berbeda."

## Part 3: Laboratorium (Adegan 7–9 pemilik, akhir musim pertama)

Dialog `../07-pesan-part3/dialog.json` (c1–c27). Hampir seluruhnya ditulis dari poin kerangka pemilik, termasuk ucapan diri kedua c11–c14 dan rekaman Raka c23.
Tokoh tambahan: **diri kedua** (rambut beruban, kemeja merah tua, hanya tampil di layar mesin), suara dimas nada −3, tempo 0,95.

## Versi 3D penuh (dipakai untuk unggahan)

Folder `../07-3d-part1/`, `../07-3d-part2/`, `../07-3d-part3/` (shots.js + rakit.json; dialog.json = tautan ke naskah di atas). Mesin: `film/film3d.js` (+ `tokoh3d.js`, `dunia3d.js`, `rapi3d.js`).
Tempat 3D: `kamar`, `halte`, `ruangdepan`, `lab`. Sisipan 2D yang tetap dipakai: `chat07`, `berita07`, `lanjut`.

## Perpanjangan 8 Des 2026 (permintaan pemilik: tiap part ≥ 2:45, pindah tempat, lebih banyak SFX, akhir Part 3 bikin penasaran)

Alur dan dialog asli pemilik **tidak diubah**. Kalimat dan adegan di bawah **ditulis Claude** dari arahan pemilik ("dia ke tempat lain, misal tempat kerja, lalu mendapat ini dan itu"):

- **Part 1** (`07-3d-part1`): adegan kantor C1–C7 (rekan kerja **Bima** membaca berita kecelakaan bus, Raka menelepon balik nomor tak dikenal → "nomor tidak terdaftar"), kalimat a13a–a13g;
  pesan "Bawa payung hari ini." dan "Jangan lewat jalan biasa." terbukti (D1–D6: hujan deras di kantor, pohon tumbang dan macet di jalan biasa), a23a–a23f;
  persiapan 19.21–19.30 (E1–E2: kunci pintu, tutup gorden, jarum jam), a28a–a28b.
- **Part 2** (`07-3d-part2`): Raka keluar mencari pria tua di jalan (F1–F3b), menemukan **kartu identitas terbakar** "PROYEK DUA WAKTU — RAKA, KEPALA PENELITI" (F4–F6), tidak bisa tidur (F6b),
  besoknya di kantor menemukan **buku catatan kuliahnya** berisi sketsa mesin cincin (F7a–F11), kalimat b32a–b32m. Percakapan pesan P32–P38 dipindah ke kantor; P38b: Raka membeku.
- **Part 3** (`07-3d-part3`): naik **ojek** ke gang tua (G1–G3), papan "DITUTUP SEJAK 2016", lorong dan pintu besi (G4–G7), c3a–c4b;
  rekaman diri-diri Raka lain (berjenggot, menangis, terluka; G8–G9), c6a–c6b; tuas mesin + pesan peringatan (G10–G13), c18a–c18d;
  akhir baru (G14–G18): layar berubah "LANGSUNG", di siaran langsung muncul **sosok tanpa wajah** tepat di belakang Raka, bisikan "Akhirnya kita ketemu, Raka.", Raka menoleh pelan → gelap. c26a–c26e.

Tokoh tambahan 3D: `bima` (rekan kerja, kemeja), `ojek`, `rekJ`/`rekN`/`rekL` (rekaman Raka lain), `sosok` (bayangan hitam tanpa wajah).
Tempat 3D tambahan (`film/dunia3d07.js`): `kantor` (bisa hujan, laci), `jalan` (siang/sore/malam, macet, motor), `gang` (gerbang berkarat), `lorong` (pintu besi).
Sisipan tambahan (`film/sisipan07.js`): `telepon07`, `kartu07`, `buku07`.

## Versi Rocketbox (8 Des 2026, permintaan pemilik: "buat ulang part 1 dengan aset sekarang")
Folder `../07-rb-part1/`: shot, suara, dan dialog sama dengan `07-3d-part1`. Tokoh diganti Rocketbox (Raka: male-adult-10; pria tua: model yang sama + uban, kerut, jaket gelap; Bima: business-male-02),
perabot diganti/ditambah benda Poly Haven (CC0). Kamera C3, B5, M10 disesuaikan supaya wajah tidak tertutup/terpotong.

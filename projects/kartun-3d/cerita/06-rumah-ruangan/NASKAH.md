# Naskah 06: Setiap Malam, Rumah Ini Bertambah Satu Ruangan!

- **Format:** 3 part bersambung, video tegak 1080 × 1920, tiap part ≤ 2:58, tanpa pilihan A/B.
- **Status:** dibuat 7 Des 2026. Judul & premis dari pemilik; akhir cerita **gabungan A (rahasia keluarga) + B (horor: keluarga lain di balik pintu)** dipilih pemilik.
- **Gaya cerita:** pencerita orang pertama "gue" (Raka). Kalimat pendek, subtitle besar, hening di momen besar. Horor di Part 1–2, menyentuh di Part 3.
- **Logline:** Di rumah kontrakan kecil, tiap malam muncul satu pintu baru di ujung lorong. Setiap ruangan menyimpan rahasia yang tidak pernah diucapkan keluarga Raka: kakaknya, Arka, yang meninggal 12 tahun lalu dan namanya tidak pernah disebut lagi. Pintu terakhir memperlihatkan keluarga mereka sendiri di tahun 2014.

## Pemeran

| Tokoh | ID tokoh | Peran | Suara |
|---|---|---|---|
| **Raka** (pencerita "gue") | **baru:** `raka` | anak SMA 17 th | `gading` |
| Ayah | **baru:** `ayah` (kemeja kotak, kumis) | sopir truk | `abas` |
| Ibu | **baru:** `ibu-raka` (jilbab ungu, baju bunga) | penjahit | `lastri` |
| Nayla | **baru:** `nayla` (kuncir dua, pita kuning) | adik 7 th | `anak` (fira +3) |
| **Arka** | **baru:** `arka` (kaos garis merah) | kakak, meninggal 12 tahun lalu (umur 10) | gading +4 (anak laki-laki; mirip suara adiknya) |
| Keluarga 2014 | **baru:** `ayah-muda`, `ibu-muda-raka`, `raka-balita` | di balik pintu terakhir | — |

## Tempat & sisipan

- Latar baru (`film/dunia2d.js`): `lorongrumah` (opsi: `baru` 0–4 pintu biru/hijau/merah muda/cokelat, `ekstra` lorong memanjang, `paku`, `buka`, `kunci`, `kecil`, `fotoLima`), `kamararka`, `ruangayah`, `ruangibu`, `ruangtengah` (`dulu`, `tahun`); benda depan `mejamakan`.
- Sisipan (`film/sisipan06.js`): `krayon`, `kuitansi`, `baju10`, `lubangkunci` (`dekat`), `kertas06`, `tamat06`; `lanjut` dari ep05.
- Tokoh boleh duduk di lantai: kunci `{ duduk: true, turun: 0.33 }` (kaki dipotong di garis lantai); tokoh samar: `alpha`.

## Petunjuk yang ditanam & dibayar

| Ditanam | Dibayar |
|---|---|
| Foto keluarga di ujung lorong: 4 orang (P1) | Akhir P3: foto jadi 5 orang |
| Gambar krayon "RAKA + ARKA", tulisan "KAKAK / ADEK" (P1) | Arka kakak Raka (P3) |
| Ibu pucat, "jangan pernah dibuka lagi" (P1) | Ibu & Ayah mengunci semua barang Arka (P3) |
| Kuitansi RS 2014, truk dijual (P2) | Ayah jual truk untuk biaya Arka (P3) |
| Baju ulang tahun ke-10 tak sempat dikasih (P2) | Arka meninggal sebelum ulang tahunnya (P3) |
| Pintu dipaku → lorong makin panjang (P2) | Rumah "tumbuh" karena terus dipendam; pintu hilang saat diceritakan (P3) |
| Anak di balik lubang kunci: "Dek Raka?" (P2) | Itu Arka; ruang tengah 2014 (P3) |
| Kamar Arka: "Dia yang ngajarin kamu jalan… di lorong ini" (P3) | Pintu kecil setinggi pinggang & surat "Jangan dikunci lagi" (P3) |

## Alur

**PART 1:** pengait "Rumah gue cuma punya 3 pintu. Malam ini ada 4" → keluarga → pintu biru di ujung lorong → Ayah: salah bangun → tengah malam Raka membuka: kamar anak berdebu, krayon "RAKA + ARKA" → Ibu pucat, "jangan pernah dibuka lagi" → Ayah bongkar, cuma tembok → malamnya pintu balik + pintu baru, lorong memanjang → ajakan Part 2.

**PART 2:** pintu hijau: kuitansi RS 2014 atas nama Arka, truk dijual, Ayah marah → pintu merah muda: baju ulang tahun ke-10, Ibu menangis → Ayah memaku pintu, lorong makin panjang → jam 3 pagi Nayla dengar tawa → pintu cokelat dikunci dari dalam → lubang kunci: keluarga makan malam, anak laki-laki menoleh: "Dek Raka?" → ajakan Part 3.

**PART 3:** pintu terbuka: keluarga 2014 (Ayah & Ibu muda, Raka balita, Arka) → Ibu: "Namanya Arka. Kakakmu." → Arka sakit, truk dijual, tidak ketolong; namanya tidak pernah disebut → "Ternyata nggak hilang. Cuma disimpan." → keluarga duduk di lorong, Ayah bercerita → tiap cerita selesai satu pintu hilang → lorong pendek lagi → pagi: pintu kecil, surat "Makasih udah inget aku. Jangan dikunci lagi ya." → bayangan Arka melambai → penutup ajakan komentar → TAMAT.

Dialog: `dialog.json` (85 kalimat: `a*` Part 1, `b*` Part 2, `c*` Part 3). Shot: `../06-rumah-part1|2|3/shots.js`.

## Judul unggahan

- **Part 1 (1:46):** Tiap malam ada pintu baru di rumahku. Isinya kamar siapa? (Part 1) #animasi #misteri #fyp
- **Part 2 (1:48):** Ayah maku semua pintunya, tapi lorongnya malah makin panjang (Part 2) #animasi #misteri #fyp
- **Part 3 (2:04):** Di balik pintu terakhir, ada kakak yang nggak pernah diceritain (Part 3) #animasi #misteri #fyp

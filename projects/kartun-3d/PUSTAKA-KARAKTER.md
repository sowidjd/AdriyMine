# Pustaka Karakter

Kumpulan tokoh resmi untuk proyek kartun 2D + 3D. Semua tokoh memakai **gaya yang sama**: garis tepi hitam tebal, kepala bulat dengan wajah 2D, badan lonjong, kaki tongkat, **10 ekspresi** dan **6 pose** (lihat `ATURAN-GAYA.md` §2).

- Resep tokoh (data): `pustaka/karakter.js`
- Mesin penggambar: `pustaka/tokoh2d.js`
- Lembar semua tokoh: `pustaka/lembar-pustaka.png`
- Contoh lembar ekspresi: `pustaka/ekspresi-ibu-bapak.png`, `pustaka/contoh-ekspresi-kakek-remaja.png`. Lembar pose: `pustaka/pose-ibu-bapak.png`

## Daftar tokoh

| ID | Nama | Cocok untuk peran | Ciri wajib (tidak boleh diubah) | Tinggi |
|---|---|---|---|---|
| `ibu` | Ibu | ibu rumah tangga, tetangga, pembeli | Jilbab tosca `#1f9e8f`, baju polkadot oranye `#e8792f` | 1,85 |
| `bapak` | Bapak | bapak kompleks, Pak RT, kepala keluarga | Topi biru `#2b55b5`, rambut cokelat di samping, kumis cokelat, baju biru bergaris kuning | 1,85 |
| `anak-laki` | Anak laki-laki | anak SD, anak tetangga, adik | Rambut pendek hitam, seragam putih berkerah + lencana merah, celana pendek merah | 1,30 |
| `anak-perempuan` | Anak perempuan | anak kecil, adik, murid | Rambut kuncir dua (ikat merah muda), kaos kuning motif bunga, rok merah muda | 1,30 |
| `nenek` | Nenek | nenek, orang tua, penjual jamu | Jilbab ungu `#9b7bc4` + bros kuning, kacamata cokelat, kerutan, baju ungu motif bunga | 1,75 |
| `kakek` | Kakek | kakek, pensiunan, tetua kampung | Peci hitam, rambut & kumis uban, kacamata, kerutan, baju koko batik cokelat, sarung kotak hijau | 1,75 |
| `ustadz` | Pak Ustadz | ustadz, imam/pengurus masjid | Peci putih bermotif, jenggot hitam, baju koko putih, sarung kotak ungu | 1,85 |
| `remaja` | Remaja | anak SMA/kuliah, anak kos, gamer | Rambut keriting hitam, hoodie biru dongker bertali | 1,80 |
| `pemuda` | Pemuda | karang taruna, kakak, teman nongkrong | Rambut jabrik, kaos merah, celana jin | 1,85 |
| `satpam` | Pak Satpam | satpam kompleks, penjaga, petugas | Topi dongker berlogo kuning, seragam dongker berlencana, tahi lalat | 1,85 |
| `kurir` | Kurir | kurir paket, ojek, pengantar makanan | Helm oranye bergaris putih, jaket abu gelap bergaris hijau stabilo | 1,85 |
| `bu-guru` | Bu Guru | guru, wali kelas, ibu kantoran | Jilbab cokelat muda `#c98b5a` + bros putih, kacamata, baju batik cokelat | 1,85 |

## Cara memakai untuk judul/skrip baru

1. **Baca skrip**, lalu catat semua peran yang muncul (misalnya "Pak RT", "anak kos", "kurir paket").
2. **Cocokkan ke pustaka** lewat kolom "Cocok untuk peran". Satu tokoh boleh memerankan peran yang mirip (misalnya `bapak` sebagai Pak RT).
3. **Kalau tidak ada yang cocok**, buat tokoh baru (lihat di bawah). Gambar ujinya dikirim ke pemilik dulu.
4. Dalam satu video, **setiap tokoh harus mudah dibedakan** (warna penutup kepala/baju dan siluet berbeda). Jangan memakai dua tokoh yang mirip dalam satu adegan.
5. Tulis daftar pemeran di naskah video: peran → ID tokoh.

## Membuat tokoh baru

1. Salin resep yang paling mirip di `pustaka/karakter.js`, beri ID baru (huruf kecil, pakai tanda hubung).
2. Ubah ciri: `penutup`, `rambut`, `baju` (warna, motif, detail), `bawah`, `wajah` (kumis, jenggot, kacamata, kerutan, tahi lalat), `kulit`, `kaki`, dan `tinggi`.
3. **Ciri harus beda** dari tokoh lain: minimal warna utama dan satu ciri siluet (penutup kepala, rambut, atau bawahan).
4. Jangan mengubah gaya dasar: garis tepi, bentuk kepala bulat, wajah 2D, badan lonjong, kaki tongkat.
5. Buat lembarnya: `PAGE=lembar.html node render.mjs pustaka <keluaran.png> "?mode=ekspresi&id=<id>"`, lalu cek semua ekspresi terlihat jelas (tanda tidak tertutup, kacamata tidak menabrak mata).
6. Kirim ke pemilik. Setelah pemilik bilang **oke**, tambahkan baris ke tabel di atas dan buat ulang `lembar-pustaka.png` (`?mode=pustaka`).

Bila butuh bagian yang belum ada (misalnya rambut panjang, celemek, tas), tambahkan pilihan baru di `tokoh2d.js` dengan gaya garis yang sama, lalu tulis pilihannya di komentar bagian atas `karakter.js`.

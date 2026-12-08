# Pustaka Karakter

Kumpulan tokoh resmi untuk proyek kartun 2D + 3D. Semua tokoh memakai **gaya yang sama**: garis tepi hitam tebal, kepala bulat dengan wajah 2D, badan lonjong, kaki tongkat, **10 ekspresi** dan **6 pose** (lihat `ATURAN-GAYA.md` §2).

- Resep tokoh (data): `pustaka/karakter.js`
- Mesin penggambar: `pustaka/tokoh2d.js`
- Lembar semua tokoh: `pustaka/lembar-pustaka.png`
- Contoh lembar ekspresi: `pustaka/ekspresi-ibu-bapak.png`, `pustaka/contoh-ekspresi-kakek-remaja.png`, `pustaka/contoh-tokoh-baru-ekspresi.png`. Lembar pose: `pustaka/pose-ibu-bapak.png`, `pustaka/contoh-tokoh-baru-pose.png`

## Kelompok umur

Kepala **selalu sama besar** (gaya chibi); yang berubah badan dan kaki. Tebal garis tepi tetap sama.

| `umur` | Kira-kira | Ciri |
|---|---|---|
| `balita` | ±5 tahun | badan bulat kecil, kaki sangat pendek |
| `anak` | ±10 tahun | badan pendek, kaki pendek |
| `remaja` | 13–17 tahun | hampir setinggi dewasa, badan lebih ramping |
| `dewasa` | 20 tahun ke atas (bawaan) | ukuran penuh |

Lansia (nenek, kakek) memakai `tinggi: 1.75` agar sedikit lebih pendek.

## Daftar tokoh

| ID | Nama | Cocok untuk peran | Ciri wajib (tidak boleh diubah) | Umur |
|---|---|---|---|---|
| `ibu` | Ibu | ibu rumah tangga, tetangga, pembeli | Jilbab tosca `#1f9e8f`, baju polkadot oranye `#e8792f` | dewasa |
| `bapak` | Bapak | bapak kompleks, Pak RT, kepala keluarga | Topi biru `#2b55b5`, rambut cokelat di samping, kumis cokelat, baju biru bergaris kuning | dewasa |
| `anak-laki` | Anak laki-laki | anak SD, anak tetangga, adik | Rambut pendek hitam, seragam putih berkerah + lencana merah, celana pendek merah | anak |
| `anak-perempuan` | Anak perempuan | anak kecil, adik, murid | Rambut kuncir dua (ikat merah muda), kaos kuning motif bunga, rok merah muda | anak |
| `nenek` | Nenek | nenek, orang tua, penjual jamu | Jilbab ungu `#9b7bc4` + bros kuning, kacamata cokelat, kerutan, baju ungu motif bunga | lansia |
| `kakek` | Kakek | kakek, pensiunan, tetua kampung | Peci hitam, rambut & kumis uban, kacamata, kerutan, baju koko batik cokelat, sarung kotak hijau | lansia |
| `ustadz` | Pak Ustadz | ustadz, imam/pengurus masjid | Peci putih bermotif, jenggot hitam, baju koko putih, sarung kotak ungu | dewasa |
| `remaja` | Remaja (hoodie) | anak SMA/kuliah, anak kos, gamer | Rambut keriting hitam, hoodie biru dongker bertali | remaja |
| `pemuda` | Pemuda | karang taruna, kakak, teman nongkrong | Rambut jabrik, kaos merah, celana jin | dewasa |
| `satpam` | Pak Satpam | satpam kompleks, penjaga, petugas | Topi dongker berlogo kuning, seragam dongker berlencana, tahi lalat | dewasa |
| `kurir` | Kurir | kurir paket, ojek, pengantar makanan | Helm oranye bergaris putih, jaket abu gelap bergaris hijau stabilo | dewasa |
| `bu-guru` | Bu Guru | guru, wali kelas, ibu kantoran | Jilbab cokelat muda `#c98b5a` + bros putih, kacamata, baju batik cokelat | dewasa |
| `mbak-kantor` | Mbak Kantor | karyawati, staf kantor, pegawai bank | Rambut bob cokelat + jepit kuning, blazer & rok dongker | dewasa |
| `mahasiswi` | Mahasiswi | mahasiswi, anak kos, teman, pacar | Rambut panjang lurus + bando kuning, kaos ungu muda, jin | dewasa |
| `ibu-muda` | Ibu Muda | ibu muda, istri, mama muda | Pashmina merah muda `#d99aa5`, rok panjang ungu tua | dewasa |
| `mbak-warung` | Mbak Warung | penjual warung, ibu kantin | Rambut sanggul (ikat merah), daster hijau bunga, celemek krem | dewasa |
| `tante` | Tante | tante, bibi, ibu arisan | Rambut ikal panjang cokelat, kemeja magenta, tahi lalat | dewasa |
| `dokter` | Bu Dokter | dokter, bidan, perawat | Kuncir kuda, kacamata biru muda, jas putih, stetoskop | dewasa |
| `kakak-berjilbab` | Kakak Berjilbab | kakak perempuan, mbak kos, karyawati muda | Jilbab instan (pendek) kuning mustard, kemeja biru, rok panjang gelap | dewasa |
| `mas-kantoran` | Mas Kantoran | karyawan, sales, bos muda, suami | Rambut klimis belah samping, kemeja biru muda, dasi merah | dewasa |
| `mas-gondrong` | Mas Gondrong | anak band, seniman, abang-abang | Rambut gondrong sebahu, bakal janggut, kaos hitam | dewasa |
| `pemburu-hadiah` | Pemburu Hadiah | orang asing misterius, pemburu hadiah, makelar | Topi hijau tua, rambut jabrik, kumis + jenggot, jaket cokelat | dewasa |
| `balita-perempuan` | Balita Perempuan | adik kecil, anak TK, cucu | Rambut bob berponi + pita merah muda, gaun merah muda polkadot | balita |
| `balita-laki` | Balita Laki-laki | adik kecil, anak TK, cucu | Rambut jambul, kaos biru muda bergaris, celana pendek kuning | balita |
| `anak-berjilbab` | Anak Berjilbab | murid SD, anak mengaji | Jilbab pendek putih, seragam putih, rok panjang merah | anak |
| `siswi-smp` | Siswi SMP | murid SMP, adik remaja | Rambut kepang dua (ikat biru), seragam putih, rok biru | remaja |
| `siswi-sma` | Siswi SMA Berjilbab | murid SMA, anak rohis | Jilbab pendek putih + bros abu, rok panjang abu-abu | remaja |
| `siswa-smp` | Siswa SMP | murid SMP, kakak kelas | Rambut belah tengah, seragam putih, celana panjang biru | remaja |
| `remaja-cewek` | Remaja Cewek | cewek remaja, anak gaul, konten kreator | Rambut sebahu berponi rata, hoodie merah muda | remaja |
| `arya` | Arya | cucu remaja, pencerita, anak SMA (episode 03) | Rambut jambul hitam, jaket hijau army bergaris kuning, jin | remaja |
| `udin` | Udin | anak penjual koran, anak jalanan (episode 03) | Topi merah, kaos garis krem lusuh, celana pendek cokelat, kulit sawo | anak |
| `bu-siti` | Bu Siti | tetangga suka bergosip (episode 03) | Jilbab pendek merah marun + bros, baju hijau bunga, rok panjang kotak cokelat, tahi lalat | dewasa |
| `bu-wati` | Bu Wati | ibu Nisa, ibu pekerja keras (episode 04) | Rambut bob cokelat + jepit kuning, kacamata cokelat, daster merah bunga panjang, kerutan | dewasa |
| `pak-parkir` | Pak Darto | tukang parkir, bapak perantau, ayah Nisa (episode 04) | Topi hijau zaitun lusuh, kumis, kulit sawo, kaos abu + rompi oranye bergaris putih, peluit bertali biru | dewasa |
| `nisa` | Nisa | mahasiswi, pencerita (episode 04) | Kuncir kuda + pita kuning, bulu mata lentik, kemeja merah muda, rok biru | dewasa |
| `nisa-kecil` | Nisa Kecil | Nisa umur 9 th, kilas balik (episode 04) | Kuncir kuda + pita kuning (sama dengan Nisa), kaos merah muda bertitik, rok biru | anak |
| `kucing-oyen` | Oyen (kucing) | kucing peliharaan (episode 04), `jenis: 'kucing'` | Kucing oren gendut belang, perut krem, kalung merah + lonceng kuning, tinggi 0,62 m | — |

## Cara memakai untuk judul/skrip baru

1. **Baca skrip**, lalu catat semua peran yang muncul (misalnya "Pak RT", "anak kos", "kurir paket").
2. **Cocokkan ke pustaka** lewat kolom "Cocok untuk peran". Satu tokoh boleh memerankan peran yang mirip (misalnya `bapak` sebagai Pak RT).
3. **Kalau tidak ada yang cocok, atau skrip butuh ciri khusus, buat tokoh baru sendiri** (lihat di bawah). Pustaka hanya titik awal, bukan batasan; skrip yang menentukan (lihat `ATURAN-GAYA.md` §1). Gambar ujinya dikirim ke pemilik dulu.
4. Dalam satu video, **setiap tokoh harus mudah dibedakan** (warna penutup kepala/baju dan siluet berbeda). Jangan memakai dua tokoh yang mirip dalam satu adegan.
5. Tulis daftar pemeran di naskah video: peran → ID tokoh.

## Membuat tokoh baru

1. Salin resep yang paling mirip di `pustaka/karakter.js`, beri ID baru (huruf kecil, pakai tanda hubung).
2. Ubah ciri: `umur`, `penutup` (termasuk model jilbab), `rambut` (gaya, poni, pita/bando/jepit), `baju` (warna, motif, detail, dasi, celemek, stetoskop), `bawah`, `wajah` (kumis, jenggot, brewok, kacamata, kerutan, tahi lalat, rona pipi), `kulit`, `kaki`. Semua pilihan tertulis di komentar atas `pustaka/karakter.js`.
3. **Ciri harus beda** dari tokoh lain: minimal warna utama dan satu ciri siluet (penutup kepala, rambut, atau bawahan).
4. Jangan mengubah gaya dasar: garis tepi, bentuk kepala bulat, wajah 2D, badan lonjong, kaki tongkat.
5. Buat lembarnya: `PAGE=lembar.html node render.mjs pustaka <keluaran.png> "?mode=ekspresi&id=<id>"`, lalu cek semua ekspresi terlihat jelas (tanda tidak tertutup, kacamata tidak menabrak mata).
6. Kirim ke pemilik. Setelah pemilik bilang **oke**, tambahkan baris ke tabel di atas dan buat ulang `lembar-pustaka.png` (`?mode=pustaka`).

Bila butuh bagian yang belum ada (misalnya tas, topi bayi, kerudung bayi), tambahkan pilihan baru di `tokoh2d.js` dengan gaya garis yang sama, lalu tulis pilihannya di komentar bagian atas `karakter.js`.
| pria-berjas | Pak Bram, orang kaya berjas, kacamata hitam (ep04) |
| polisi | Pak Polisi, seragam cokelat, topi polisi (ep04) |
| pak-karto | Pak Karto, kakek kurus bekas satpam, jenggot putih (ep04) |

**Gaya 2 (mulai episode 04):** tokoh proporsi manusia, digambar `pustaka/tokoh2d-v2.js`. Pilih lewat `setGaya(2)` (lembar: `&gaya=2`) atau `gaya: 2` di resep.
| aril | Aril, pekerja tambang 28 th, helm kuning berlampu, jaket oranye garis reflektif (ep05) |
| aril-lumpur / aril-nelayan / aril-pejuang / aril-1931 | Aril di rekaman & foto lama: berlumpur helm retak, nelayan 1978, pejuang 1946, foto 1931 (ep05) |
| mbah-sri | Mbah Sri, nenek sanggul uban, kebaya cokelat bunga, jarik (ep05) |
| bu-narti | Bu Narti, penjual warung kopi, jilbab merah, baju kuning, celemek (ep05) |
| darto | Pak Darto, penjaga pos ronda, jaket hijau, sarung kotak merah, kumis (ep05) |
| dono | Dono, teman tambang Aril, helm putih, jaket biru (ep05) |
| raka | Raka, remaja 17 th, rambut jabrik, kaos hijau (ep06) |
| ayah | Ayah sopir truk, kemeja kotak-kotak, kumis (ep06) |
| ibu-raka | Ibu penjahit, jilbab pendek ungu, kemeja bunga, rok panjang (ep06) |
| nayla | Nayla, anak 7 th, rambut kuncir pita kuning, baju pink titik, rok biru (ep06) |
| arka | Arka, anak 10 th, kaos garis merah, celana biru (ep06) |
| ayah-muda / ibu-muda-raka / raka-balita | keluarga Raka tahun 2014: ayah kaos biru, ibu jilbab oranye, Raka balita kaos kuning (ep06) |

## Pemeran 3D penuh (Ep07, `cerita/07-3d-part1/shots.js` → `CAST3D`)
| Kunci | Tokoh | Model | Ciri |
|---|---|---|---|
| raka / raka_kantor / raka_pergi | Raka, 25-an, pekerja kantoran | kemeja (quiff) | rumah: overshirt sage + kaos putih; kantor: overshirt navy, chino krem, sneakers putih, lanyard, jam; malam keluar: jaket zaitun + kaos hitam |
| tua | Raka 10 tahun lagi | jas | uban, kerutan halus, jas abu tua |
| kedua | diri Raka yang kedua | panjang | uban, kemeja merah tua |
| bima | rekan kantor | panjang | rambut lurus, kacamata bulat, baju marun, lanyard |
| p1 | penumpang perempuan | wanitaTank | rambut panjang cokelat tua, bulu mata, bibir, atasan krem |
| p2 | penumpang pria | panjang | kaos hijau zaitun, jam |
| ojek | tukang ojek | panjang | jaket hijau + helm hijau |
| fHalte1/2, fJalan1/2, fKantor1/2 | figuran | wanitaAlt, casual, wanitaGaun, wanitaTank | pejalan kaki & rekan kantor; muncul otomatis di tempatnya |

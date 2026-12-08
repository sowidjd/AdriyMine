# Aturan Pembuatan Karakter Manusia (dari pemilik)

**Wajib dibaca sebelum membuat atau mengubah karakter manusia apa pun** (2D maupun 3D, proyek `kartun-3d` dan lainnya).
Bila bertentangan dengan `ATURAN-GAYA.md`, file ini yang berlaku. Penjelasan pemilik ditulis utuh di bagian "Kata pemilik", lalu dirapikan menjadi aturan yang bisa dicek.

---

## Bagian 1 — Anatomi dan proporsi tubuh (fondasi utama)

### Kata pemilik (8 Des 2026, utuh)
> Yang pertama: Anatomi dan proporsi wajah. Ini adalah fondasi utama.
> Perhatikan beberapa bagian berikut:
>
> | Bagian | Hal yang harus diperhatikan |
> |---|---|
> | Kepala | Tidak terlalu besar atau kecil |
> | Leher | Menyambungkan kepala dan bahu secara alami |
> | Bahu | Lebar dan bentuknya seimbang |
> | Dada | Tidak terlalu menonjol atau cekung |
> | Perut | Mengikuti struktur tubuh |
> | Pinggang | Transisi dada ke pinggul alami |
> | Kaki | Panjang paha dan betis seimbang |
> | Telapak kaki | Tidak terlalu kecil atau besar |
>
> Patokan proporsi manusia dewasa:
> - Tinggi manusia umumnya sekitar 7–8 ukuran kepala.
> - Bahu pria umumnya lebih lebar daripada pinggul.
> - Panjang lengan harus mencapai sekitar pertengahan paha.
> - Siku berada kurang lebih di sekitar pinggang.
> - Pergelangan tangan berada di sekitar pangkal paha.

### Gambar rujukan yang dikirim pemilik
14 gambar *turnaround* (tampak depan, samping, belakang, 3/4) dari pria dan wanita: foto 3D realistis, pahatan otot (ZBrush), peta otot (écorché), kerangka, dan *wireframe* topologi.
Gambarnya tidak disalin ke repo karena milik pembuatnya masing-masing (mis. Anatomy360, Jazza Studios, Dmitry Fedorov). Yang diambil hanya pelajarannya:
- Karakter selalu dicek dari **4 arah**: depan, samping kiri/kanan, belakang (plus 3/4).
- Di bawah kulit ada **kerangka** (tulang belakang melengkung S, tulang rusuk, panggul) dan **otot**. Bentuk luar mengikuti keduanya, jadi tubuh tidak boleh rata seperti tabung.
- Dari samping: dada sedikit maju, punggung bawah melengkung masuk, bokong keluar, betis menonjol ke belakang, dan lutut sedikit di depan garis pergelangan kaki.
- Dari belakang: tulang belikat, lekuk tulang belakang, dan otot betis terlihat.
- Pria: bahu lebar, pinggul sempit (bentuk V), leher lebih tebal, rahang tegas.
- Wanita: bahu lebih sempit, pinggang lebih ramping, pinggul lebih lebar dari pinggang (bentuk jam pasir), leher lebih ramping, lengan lebih halus.
- Topologi (*wireframe*): garis jaring mengikuti arah otot dan melingkar rapat di sendi (bahu, siku, lutut). Ini supaya tubuh tidak penyok saat ditekuk.

### Aturan yang bisa dicek (A1–A14)
| # | Aturan | Cara cek |
|---|---|---|
| A1 | Tinggi dewasa = **7–8 kepala** (kartun boleh 6–7 bila disengaja dan konsisten; anak: 5–6 kepala, balita: 4) | ukur tinggi badan ÷ tinggi kepala (dagu–ubun-ubun) |
| A2 | Kepala tidak terlalu besar/kecil dibanding badan | bandingkan dengan A1 |
| A3 | Leher menyambung halus kepala → bahu, panjangnya ± ½ kepala; tidak kurus panjang, tidak hilang | tampak depan & samping |
| A4 | Lebar bahu pria ≈ 2–2,3 lebar kepala dan **lebih lebar dari pinggul**; wanita: bahu ≈ pinggul, pinggul lebih lebar dari pinggang | tampak depan |
| A5 | Dada tidak terlalu menonjol atau cekung; dari samping sedikit maju | tampak samping |
| A6 | Perut mengikuti struktur tubuh (tidak buncit tanpa alasan cerita, tidak rata kaku) | tampak samping |
| A7 | Pinggang: transisi dada → pinggul alami, tanpa patahan | tampak depan & samping |
| A8 | Panjang paha ≈ panjang betis; lutut di tengah kaki | ukur pinggul–lutut vs lutut–mata kaki |
| A9 | Telapak kaki ≈ panjang lengan bawah (± 1 kepala); tidak terlalu kecil/besar | tampak samping |
| A10 | Lengan menggantung: ujung jari sampai **pertengahan paha** | tampak depan, pose berdiri |
| A11 | **Siku sejajar pinggang** | tampak depan & samping |
| A12 | **Pergelangan tangan sejajar pangkal paha** | tampak depan |
| A13 | Telapak tangan ≈ panjang wajah (dagu–alis) | tampak depan |
| A14 | Tubuh punya lekuk kerangka & otot (lihat rujukan), bukan tabung | tampak samping & belakang |

### Prosedur wajib sebelum karakter dipakai
1. Render **lembar turnaround** (depan, samping, belakang, 3/4) dengan latar polos di bangku uji (`uji3d/badan.mjs`).
2. Tarik garis bantu kepala (1–8) di lembar itu, lalu cek A1–A14.
3. Lampirkan lembar itu saat melapor ke pemilik bila karakternya baru.
4. Bila model aset (mis. Quaternius) melanggar aturan, perbaiki dengan skala tulang (kepala, leher, bahu, paha, lengan), jangan dibiarkan.

---

## Riwayat
| # | Tanggal | Isi |
|---|---|---|
| 1 | 8 Des 2026 | Anatomi & proporsi tubuh + 14 gambar rujukan turnaround/otot/kerangka/topologi |

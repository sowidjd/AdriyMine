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

## Bagian 2 — Tangan dan jari (sangat penting)

### Kata pemilik (8 Des 2026, utuh)
> 2. Tangan dan jari (sangat penting)
> Tangan adalah salah satu bagian yang paling sering membuat karakter 3D terlihat aneh.
>
> Perhatikan:
> - Harus memiliki lima jari.
> - Ibu jari memiliki posisi dan arah berbeda dari empat jari lainnya.
> - Jari tidak boleh sama panjang.
> - Telapak tangan tidak boleh terlalu tebal atau tipis.
> - Sambungan jari harus memiliki ruas dan persendian.
> - Jari tidak boleh menyatu.
> - Posisi kuku harus mengikuti bentuk jari.
> - Pergelangan tangan harus menyatu secara alami dengan lengan.
>
> Kesalahan yang harus dihindari:
> - Jari terlalu panjang seperti monster.
> - Ibu jari berada di posisi salah.
> - Telapak tangan terlalu besar.
> - Jari terlihat seperti sosis.
> - Jari menembus benda ketika memegang sesuatu.

### Gambar rujukan yang dikirim pemilik
13 gambar tangan: foto/render punggung & telapak tangan (pria, wanita, tua), *wireframe* topologi tangan, peta otot-tendon-pembuluh darah, dan pose jari (menjangkau, menggenggam). Gambar tidak disalin ke repo (milik pembuatnya); pelajarannya:
- **Urutan panjang jari:** jari tengah paling panjang → jari manis ≈ telunjuk (manis sedikit lebih panjang pada kebanyakan pria) → kelingking paling pendek (ujungnya kira-kira setinggi ruas terakhir jari manis). Ujung-ujung jari membentuk **lengkung**, bukan garis lurus.
- **Panjang jari ≈ panjang telapak** (jari tengah ≈ 7/8–1× telapak). Telapak kira-kira persegi, sedikit lebih panjang dari lebarnya.
- **Ibu jari** tumbuh dari sisi telapak di dekat pergelangan (bukan sejajar jari lain), menghadap ke samping/miring ±45°, punya **2 ruas** + pangkal berotot tebal (gundukan *thenar*). Ujungnya kira-kira sampai pangkal telunjuk saat menempel.
- Jari lain punya **3 ruas**; ruas makin pendek ke ujung. Buku jari (knuckle) di punggung tangan menonjol dan membentuk lengkung; lipatan di telapak tidak sejajar dengan buku jari, tetapi lebih ke arah jari.
- **Jari meruncing** sedikit ke ujung, sendi sedikit lebih lebar (bukan tabung sama besar seperti sosis). Ujung jari membulat dengan bantalan di sisi telapak.
- **Kuku** ada di punggung ruas terakhir, ±setengah panjang ruas itu, melengkung mengikuti jari, ada ujung putih tipis; kuku ibu jari paling lebar.
- **Punggung tangan:** tendon samar dari buku jari ke pergelangan, urat halus (lebih terlihat pada pria/tua). **Telapak:** garis tangan utama, bantalan di bawah jari, gundukan ibu jari & kelingking.
- **Pergelangan** sedikit lebih sempit dari telapak, menyambung halus ke lengan bawah (lebar dari samping < lebar dari depan); tidak ada lekukan patah.
- Perbedaan: pria → telapak lebih lebar, sendi lebih tegas, bisa berbulu; wanita → jari lebih ramping & meruncing, telapak lebih sempit, kuku lebih panjang; tua → kulit berkerut, urat & sendi menonjol.
- Topologi: lingkaran rapat di setiap sendi & di sekitar kuku supaya jari menekuk tanpa penyok.

### Aturan yang bisa dicek (T1–T16)
| # | Aturan | Cara cek |
|---|---|---|
| T1 | **Tepat 5 jari** di setiap tangan, di setiap shot | foto dekat tangan |
| T2 | Ibu jari keluar dari sisi telapak dekat pergelangan, arahnya miring ±45° dari jari lain, 2 ruas + pangkal tebal | tampak depan & samping |
| T3 | Panjang jari berbeda: tengah > manis ≥ telunjuk > kelingking; ujung jari membentuk lengkung | tampak punggung tangan |
| T4 | Panjang jari tengah ≈ 0,8–1× panjang telapak; **bukan jari monster** (lebih dari 1,1× = salah) | ukur |
| T5 | Panjang telapak ≈ panjang wajah (dagu–alis); **telapak tidak terlalu besar** | bandingkan dengan wajah |
| T6 | Tebal telapak wajar (± ¼–⅓ lebarnya dari samping), tidak setipis kertas, tidak seperti balok | tampak samping |
| T7 | Setiap jari punya ruas & sendi (3 ruas, ibu jari 2) yang benar-benar menekuk di sendi, bukan melengkung seperti karet | pose genggam |
| T8 | Jari meruncing dan sendi sedikit menonjol; **bukan sosis** (tabung sama besar) | foto dekat |
| T9 | Jari terpisah, ada celah di antara pangkal jari; **tidak menyatu** seperti sarung tangan | tampak depan |
| T10 | Kuku di punggung ruas terakhir, mengikuti lengkung jari, ± ½ ruas; kuku ibu jari paling lebar | foto dekat |
| T11 | Pergelangan menyatu halus dengan lengan bawah, tanpa bolong/patahan/kulit tertarik | putar tangan 90° |
| T12 | **Jari tidak menembus benda** saat memegang: jari melingkari benda, menempel di permukaannya | foto dekat saat memegang HP/gelas/tuas |
| T13 | Pose tangan istirahat: jari sedikit menekuk alami (makin ke kelingking makin menekuk), tidak lurus kaku | tangan menggantung |
| T14 | Kedua tangan cermin satu sama lain (ibu jari di sisi dalam saat telapak menghadap depan) | tampak depan |
| T15 | Ukuran & bentuk sesuai tokoh: pria/wanita/tua/anak (lihat pelajaran di atas) | bandingkan antar tokoh |
| T16 | Gerak tangan: jari ikut hidup (menggenggam, membuka, mengetuk) tanpa jari terpelintir atau menekuk ke belakang | putar video pelan |

### Prosedur wajib untuk tangan
1. Render **lembar tangan**: punggung, telapak, samping, pose genggam, pose memegang HP, di bangku uji (`uji3d/badan.mjs`).
2. Cek T1–T16. Shot dekat yang memperlihatkan tangan wajib dicek frame per frame bagian aksinya.
3. Bila model aset tidak punya jari (tangan sarung), pakai tangan buatan sendiri (lihat `ATURAN-GAYA.md` §14) yang memenuhi aturan ini.

---

## Bagian 3 — Wajah dan struktur kepala

### Kata pemilik (8 Des 2026, utuh)
> 3. Wajah dan struktur kepala
>
> Bagian wajah harus memiliki struktur yang jelas.
> - Mata memiliki kedalaman, bukan sekadar bola yang ditempelkan.
> - Hidung memiliki batang, ujung, dan lubang hidung.
> - Mulut memiliki bentuk bibir yang alami.
> - Telinga memiliki struktur anatomi.
> - Rahang tidak boleh terlalu tajam atau terlalu bulat tanpa alasan desain.
> - Kedua mata harus simetris secara proporsional.
> - Jangan lupa memperhatikan jarak antarmata, posisi alis, dan ukuran hidung.

### Gambar rujukan yang dikirim pemilik
12 gambar kepala: render realistis pria dari depan/3/4/samping/belakang, *wireframe* topologi wajah (pria muda, pria tua, wanita), pahatan kepala pria Asia, kepala pria kulit gelap, serta foto dekat mata & hidung (wanita dan pria). Gambar tidak disalin ke repo; pelajarannya:
- **Mata ada di dalam rongga.** Tulang alis menaungi mata dari atas, kelopak atas menutupi bagian atas iris dan menebarkan bayangan, ada lipatan kelopak di atasnya, kelopak bawah tipis, dan sudut dalam mata (merah muda kecil) dekat hidung. Bola mata basah: ada kilau dan garis air di kelopak bawah. Iris punya pola dan cincin gelap di tepinya.
- **Hidung** = pangkal di antara mata → batang → ujung membulat → cuping kiri-kanan → 2 lubang yang menghadap ke bawah. Dari samping, hidung punya sudut jelas terhadap bibir atas.
- **Mulut**: bibir atas berbentuk busur (*cupid's bow*) dengan lekuk *philtrum* di atasnya, bibir bawah lebih penuh, sudut mulut sedikit masuk ke pipi, garis pipi-hidung (*nasolabial*) samar. Ada lekuk di bawah bibir bawah sebelum dagu.
- **Telinga**: lingkar luar (*helix*), lekuk dalam berbentuk Y, lubang telinga dengan tonjolan kecil di depannya (*tragus*), dan cuping di bawah. Telinga menempel miring sedikit ke belakang, di belakang garis tengah kepala.
- **Kepala dari samping** lebih panjang ke belakang daripada yang dikira: tengkorak belakang besar, telinga di tengah, dan rahang membentuk sudut di bawah telinga.
- **Topologi**: lingkaran rapat di sekitar mata dan mulut (otot melingkar), garis dari hidung ke sudut mulut, dan wajah dibagi rapi. Ini membuat ekspresi menekuk dengan benar.
- **Perbedaan suku & usia** harus terlihat dari bentuk dasar (contoh di gambar: Asia, Afrika, Eropa): tulang pipi, lebar hidung, tebal bibir, bentuk kelopak (lipatan kelopak orang Asia lebih tipis/rendah). Orang tua: kulit turun, kerutan dahi & sudut mata, lipatan pipi lebih dalam.

### Patokan proporsi wajah dewasa (tampak depan)
- Mata ada di **pertengahan tinggi kepala** (ubun-ubun–dagu), bukan di sepertiga atas.
- Wajah dibagi **3 bagian sama**: garis rambut → alis → dasar hidung → dagu.
- **Jarak antarmata = lebar satu mata.** Lebar kepala ≈ 5 lebar mata.
- **Lebar hidung ≈ jarak antar sudut dalam mata.**
- **Sudut mulut sejajar pupil/iris bagian dalam** (lebar mulut ≈ jarak antar pupil).
- **Telinga** setinggi **alis sampai dasar hidung**.
- **Alis** ± 1 lebar iris di atas mata; ujung dalam alis sejajar sudut dalam mata/cuping hidung, puncak alis di atas tepi luar iris.
- Bibir bawah ada di ± sepertiga jarak dasar hidung–dagu.
- Leher dari depan selebar ± rahang (pria) atau lebih ramping (wanita).

### Aturan yang bisa dicek (W1–W16)
| # | Aturan | Cara cek |
|---|---|---|
| W1 | Mata punya kedalaman: tulang alis dan kelopak menaungi, ada bayangan kelopak di atas iris, sudut dalam mata, kilau basah. **Bukan stiker/bola yang ditempel** | foto dekat, cahaya dari atas |
| W2 | Kelopak atas menutup ±10–20% iris saat santai; ada lipatan kelopak; kelopak bawah tipis | foto dekat |
| W3 | Kedua mata simetris (ukuran, tinggi, arah pandang sama kecuali disengaja) | garis bantu horizontal |
| W4 | Jarak antarmata = 1 lebar mata (kartun boleh sedikit lebih lebar, maks 1,3×) | ukur |
| W5 | Mata di pertengahan tinggi kepala | garis bantu |
| W6 | Hidung punya pangkal, batang, ujung, cuping, dan **2 lubang menghadap bawah**; lebar ≈ jarak sudut dalam mata | depan & samping |
| W7 | Bibir alami: busur bibir atas, philtrum, bibir bawah lebih penuh, sudut mulut masuk ke pipi; lebar mulut ≈ jarak antar pupil | depan |
| W8 | Telinga punya lingkar luar, lekuk dalam, lubang, tragus, cuping; setinggi alis–dasar hidung; posisinya di tengah kepala dari samping | samping |
| W9 | Alis di tempat yang benar (± 1 iris di atas mata), **hanya satu pasang**, bentuk ikut tokoh | depan |
| W10 | Rahang tidak terlalu tajam/bulat tanpa alasan desain; sudut rahang di bawah telinga; pria lebih tegas, wanita & anak lebih lembut | depan & samping |
| W11 | Wajah terbagi 3 sama (dahi, hidung, bawah hidung) | garis bantu |
| W12 | Tengkorak belakang cukup besar dari samping (kepala tidak gepeng di belakang) | samping |
| W13 | Pipi, tulang pipi, dagu, dan lekuk di bawah bibir terlihat lewat cahaya (bukan wajah rata) | cahaya samping |
| W14 | Ciri suku/usia sesuai tokoh (Indonesia: hidung lebih lebar & rendah, kelopak lebih tipis, kulit sawo matang) | bandingkan dengan deskripsi tokoh |
| W15 | Ekspresi menggerakkan seluruh wajah (alis, kelopak, pipi, mulut), bukan hanya mulut | lembar ekspresi |
| W16 | Wajah kartun boleh disederhanakan, tetapi **setiap struktur di atas tetap ada** (disederhanakan ≠ dihapus) | foto dekat |

### Prosedur wajib untuk wajah
1. Render **lembar kepala**: depan, 3/4, samping, belakang, plus foto dekat mata & mulut, dengan cahaya dari atas-samping (supaya kedalaman terlihat).
2. Tarik garis bantu (pertengahan kepala, 3 bagian wajah, lebar mata) lalu cek W1–W16.
3. Buat lembar ekspresi (senang, sedih, kaget, takut, marah, curiga) dan cek W15.

### Catatan untuk sistem 3D sekarang (`film/rapi3d.js`)
Mata, alis, dan mulut di tokoh 3D Ep07 masih **dilukis di kanvas** yang ditempel di wajah, sehingga belum punya kedalaman sesuai W1. Untuk karakter berikutnya: tambah bayangan rongga mata & kelopak (tekstur bayangan + geometri kelopak), atau pakai bola mata 3D di dalam rongga dengan kelopak yang menutup. Hidung dan telinga sudah dari model; cek W6 & W8 dari samping.

---

## Riwayat
| # | Tanggal | Isi |
|---|---|---|
| 1 | 8 Des 2026 | Anatomi & proporsi tubuh + 14 gambar rujukan turnaround/otot/kerangka/topologi |
| 2 | 8 Des 2026 | Tangan & jari + 13 gambar rujukan (punggung/telapak, otot-tendon, topologi, pose) |
| 3 | 8 Des 2026 | Wajah & struktur kepala + 12 gambar rujukan (kepala 4 arah, topologi, mata & hidung dekat, berbagai suku) |

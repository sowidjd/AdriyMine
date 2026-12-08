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

## Bagian 4 — Persendian dan sambungan tubuh

### Kata pemilik (8 Des 2026, utuh)
> 4. Persendian dan sambungan tubuh
> Ini sangat penting ketika karakter mulai bergerak.
> Perhatikan:
> Bahu harus bisa berputar secara alami.
> Siku harus menekuk pada arah yang benar.
> Lutut tidak boleh menekuk ke belakang.
> Pergelangan tangan tidak boleh terputar secara ekstrem.
> Pinggul harus memungkinkan kaki bergerak.
> Leher tidak boleh berputar secara berlebihan.
> Kesalahan pada bagian ini bisa membuat karakter terlihat seperti boneka rusak.

### Gambar rujukan yang dikirim pemilik (13 gambar, tidak disimpan di repo)
1. **Kaki lurus vs menekuk dengan jendela tembus pandang ke tulang lutut.** Tulang paha berguling di atas tulang kering, dan tempurung lutut tetap di depan. Paha belakang dan betis tertekan tetapi **tidak hilang**.
2. **Rig Blender berwarna otot.** Setiap kelompok otot punya pengendali (lingkaran dan panah) tepat di sendinya.
3. **Ligamen lutut dekat.** Sendi diikat dari samping, jadi lutut hanya bisa menekuk ke satu arah.
4. **Default vs UNBM (morf koreksi).** Tanpa koreksi, lutut yang menekuk jadi bulat lembek seperti balon. Dengan koreksi, tempurung dan tepi tulang tetap tegas. **Volume dan bentuk sendi harus dijaga saat menekuk.**
5. **Kerangka tulang di dalam badan (depan dan belakang).** Titik putar tiap tulang tepat di sendi anatomis: bahu, siku, pergelangan, pinggul, lutut, dan pergelangan kaki.
6. **Tulang siku dari 4 arah.** Ujung siku (olekranon) menonjol ke belakang. Sendi engsel hanya menekuk ke depan, dan putaran lengan bawah terjadi pada dua tulang lengan bawah, bukan di engsel.
7. **Topologi lutut menekuk 90°.** Garis mesh rapat di lutut. Lipatan belakang lutut menyatu rapi tanpa saling tembus, dan bentuk tempurung tetap terlihat.
8. **Kerangka dengan titik sendi hijau** di bahu, siku, pergelangan, lutut, dan pergelangan kaki dalam pose T.
9. **Model otot sendi (bahu, lutut, siku).** Tendon dan otot melintasi sendi, jadi bentuk luar sendi ikut otot, bukan sekadar bola.
10. **Hierarki sendi (Maya):** head → neck → spine_TOP → spine_MID → pelvis → hip → knee → foot, dan shoulder → elbow → hand.
11. **Siku menekuk (pahatan).** Ujung siku tajam terlihat, biseps menggembung di depan, lengan bawah tetap bervolume, dan lipatan dalam siku jelas.
12. **Slide "Skeleton Rigging": Bones, Joints, DOF's, Limits.** Setiap sendi punya **derajat kebebasan** dan **batas**.
13. **Manusia dengan 6 sendi utama berlabel** (bahu, siku, pergelangan, pinggul, lutut, pergelangan kaki) beserta tulangnya.

### Batas gerak sendi orang dewasa (patokan, derajat dari posisi berdiri netral)
| Sendi | Gerak yang boleh | Batas aman animasi |
|---|---|---|
| Bahu | angkat ke depan, ke samping, ke belakang, putar | depan 0–180, samping 0–180 (di atas ±90 tulang belikat dan selangka **ikut naik**), belakang ≤ 50, putar dalam/luar ≤ 70/90 |
| Siku | **hanya menekuk ke depan** (engsel) | 0–145; lurus maksimal 0–5 (tidak menekuk ke belakang) |
| Lengan bawah | putar telapak menghadap atas ↔ bawah | ±80 (diputar oleh lengan bawah, bukan engsel siku/pergelangan) |
| Pergelangan tangan | tekuk ke telapak/punggung, miring ke ibu jari/kelingking | telapak ≤ 75, punggung ≤ 65, ke ibu jari ≤ 20, ke kelingking ≤ 30; **tidak memelintir sendiri** |
| Pinggul | angkat kaki ke depan/belakang/samping, putar | depan ≤ 120 (lutut menekuk) / ≤ 90 (lutut lurus), belakang ≤ 25, samping ≤ 45, menyilang ≤ 30, putar ±40 |
| Lutut | **hanya menekuk ke belakang betis** (engsel) | 0–140; lurus maksimal 0–5; putar sedikit (≤ 10) hanya saat menekuk |
| Pergelangan kaki | jinjit, tarik ujung kaki ke atas, miring | jinjit ≤ 45, ke atas ≤ 20, miring dalam/luar ≤ 20/15 |
| Leher | tengok, tunduk, dongak, miring | tengok ±70 (lebih dari ±60 → **bahu/badan ikut berputar**), tunduk ≤ 45, dongak ≤ 55, miring ±35 |
| Tulang belakang | bungkuk, miring, puntir | dibagi rata ke beberapa ruas (pinggang + dada), tidak menekuk di satu titik |

### Aturan yang bisa dicek (J1–J16)
| No | Aturan | Cara cek |
|---|---|---|
| J1 | **Lutut tidak pernah menekuk ke belakang.** Ujung lutut selalu menghadap ke depan searah jari kaki | pose duduk, jongkok, jalan; foto samping |
| J2 | **Siku hanya menekuk ke depan.** Ujung siku menghadap ke belakang/bawah, tidak pernah menekuk terbalik | foto samping saat mengangkat HP/menelepon |
| J3 | Setiap sudut sendi berada dalam tabel batas di atas. Pose yang melewati batas dilarang kecuali adegan cedera yang disengaja | baca sudut tulang tiap pose (skrip) |
| J4 | Bahu berputar dari sendi bahu. Saat lengan naik di atas bahu, **tulang belikat dan selangka ikut naik**, jadi pundak tidak tetap datar | pose angkat tangan/melambai |
| J5 | **Pergelangan tangan tidak memelintir sendiri.** Putaran telapak datang dari lengan bawah, dan kulit pergelangan tidak terpilin seperti permen | foto dekat pergelangan saat telapak dibalik |
| J6 | Pinggul cukup bebas untuk duduk, jongkok, naik tangga, dan melangkah lebar tanpa paha menembus perut/badan | pose duduk & jongkok |
| J7 | **Leher tidak menengok lebih dari ±70°.** Untuk menengok jauh, bahu lalu badan ikut berputar berurutan (mata → kepala → bahu → pinggang) | foto atas, sudut tengok |
| J8 | **Volume sendi terjaga saat menekuk.** Tidak mengempis, mengecil, atau menggelembung seperti balon | bandingkan lebar sendi lurus vs menekuk (≤ ±15%) |
| J9 | Bentuk tulang tetap terbaca saat menekuk: ujung siku menonjol, tempurung lutut di depan, mata kaki terlihat | foto dekat siku/lutut 90° |
| J10 | Lipatan dalam (belakang lutut, dalam siku, ketiak, selangkangan) menyatu rapi, **tidak saling tembus**, dan tidak ada celah | uji tabrakan mesh pada pose ekstrem |
| J11 | Otot di sisi yang menekuk **menggembung** (biseps, betis, paha belakang), sedangkan otot di sisi luar **meregang** | foto samping pose menekuk |
| J12 | Titik putar setiap tulang tepat di pusat sendi anatomis, tidak di tengah otot atau di permukaan kulit | tampilkan kerangka, cek dari 2 arah |
| J13 | Hierarki tulang benar: pinggul → tulang belakang → dada → leher → kepala, dada → selangka → bahu → siku → pergelangan → jari, dan pinggul → paha → lutut → pergelangan kaki → jari kaki | daftar hierarki |
| J14 | Pada IK, arah kutub: **lutut menghadap depan, siku ke belakang-luar**. Tidak ada lompatan tiba-tiba (flip) saat target bergerak | animasi target bergerak melingkar |
| J15 | Kiri dan kanan simetris (panjang tulang, letak sendi, batas gerak), kecuali disengaja oleh desain | bandingkan angka L/R |
| J16 | Gerakan sendi berurutan seperti manusia (pangkal dulu, ujung menyusul), tidak semua sendi berputar bersamaan seperti robot | lihat kurva animasi |

### Prosedur wajib sebelum karakter dipakai bergerak
1. **Uji rentang gerak (ROM test):** satu lembar foto berisi pose:
   - angkat lengan ke depan, ke samping, dan ke atas;
   - siku 0/90/145;
   - balik telapak;
   - pergelangan tekuk;
   - duduk, jongkok, dan melangkah lebar;
   - lutut 0/90/140;
   - jinjit;
   - tengok kiri dan kanan 70;
   - tunduk dan dongak.
2. Untuk setiap pose, cek J1–J16 (sudut, volume, lipatan, dan tembus).
3. Pasang batas sudut di kode sebelum animasi/IK dijalankan, supaya pose yang salah tidak mungkin terjadi.
4. Simpan lembar ROM ke `hasil/` (tidak di-commit) dan catat temuan di riwayat karakter.

### Catatan untuk sistem 3D sekarang (`film/tokoh3d.js`)
- `ikLengan` memakai kutub ke bawah dan belakang-luar, jadi siku sudah menekuk ke arah yang benar (J2, J14).
- **Belum ada batas sudut sendi.** Tengok/tunduk kepala (`tengok`, `tunduk`) dibagi ke leher dan kepala tanpa dibatasi, dan IK tidak dicek terhadap tabel batas. Sebelum karakter berikutnya, perlu ditambahkan fungsi penjepit sudut (J3, J7) dan uji ROM.
- Badan bawaan dari model aset (tulang `UpperLeg`/`LowerLeg`) belum diuji untuk J8–J10 pada pose duduk dan jongkok.

## Bagian 5 — Topologi (susunan permukaan model)

### Kata pemilik (8 Des 2026, utuh)
> 5. Topologi atau susunan permukaan model
>
> Topologi adalah susunan garis dan bidang yang membentuk permukaan karakter 3D.
> Topologi yang baik diperlukan agar:
> Wajah tidak rusak ketika berekspresi.
> Mulut bisa membuka dan menutup.
> Jari bisa ditekuk.
> Siku bisa menekuk tanpa bentuk aneh.
> Bahu tidak berubah bentuk secara berlebihan ketika tangan diangkat.
> Usahakan memiliki alur garis yang mengikuti otot dan persendian, terutama di sekitar mata, mulut, bahu, siku, dan lutut.

### Gambar rujukan yang dikirim pemilik (1 gambar, 3 panel, tidak disimpan di repo)
1. **Badan penuh:**
   - Garis biru (alur utama) melingkari mata, mulut, leher, dada, perut, pinggul, bahu, siku, lutut, dan pergelangan.
   - Kotaknya hampir semua **segi empat** dengan ukuran merata.
   - Garisnya lebih rapat di sendi dan wajah, dan lebih jarang di paha, betis, dan lengan atas.
2. **Tangan:**
   - Setiap jari punya lingkaran garis sendiri dan 3 cincin rapat di setiap ruas.
   - Alur ibu jari (merah) berputar dari punggung tangan ke telapak.
   - Garis punggung tangan mengalir lurus ke tiap jari tanpa bertabrakan.
3. **Kepala:**
   - Cincin konsentris mengelilingi mata dan mulut.
   - Ada alur dari cuping hidung turun melewati sudut mulut ke dagu (garis senyum/nasolabial).
   - Alur dahi dan alis (merah) mengikuti otot pengerut dahi.
   - Garis leher mengalir ke bahu dan selangka. Telinga punya lingkarannya sendiri.

### Aturan yang bisa dicek (P1–P14)
| No | Aturan | Cara cek |
|---|---|---|
| P1 | Permukaan hampir seluruhnya **segi empat** (quad). Segitiga hanya di tempat yang tidak menekuk dan tidak terlihat | hitung jenis bidang (skrip) |
| P2 | **Lingkaran konsentris di sekitar mata** (minimal 3 cincin), sehingga kelopak bisa menutup dan menyipit tanpa robek | wireframe wajah + uji kedip/menyipit |
| P3 | **Lingkaran konsentris di sekitar mulut** (minimal 3 cincin) dan bibir terpisah atas/bawah, sehingga mulut bisa **membuka dan menutup** | uji mulut tertutup / bicara / terbuka lebar |
| P4 | Alur garis senyum dari cuping hidung melewati sudut mulut ke dagu, sehingga pipi terangkat saat tersenyum | uji ekspresi senang |
| P5 | Alur dahi dan alis mengikuti otot, sehingga alis bisa naik dan mengerut | uji ekspresi kaget/marah |
| P6 | **Setiap ruas jari punya ≥ 3 cincin garis**, rapat di buku jari, sehingga jari menekuk tanpa mengempis | uji kepal tangan, foto dekat |
| P7 | Alur ibu jari berputar dari punggung ke telapak, sehingga ibu jari bisa menyilang ke telapak | uji genggam HP |
| P8 | **Siku dan lutut punya ≥ 3 cincin rapat** di lipatan (pola "tambahan garis di sisi luar"), sehingga volume terjaga saat menekuk (lihat J8–J10) | uji 90° / maks |
| P9 | **Bahu dan ketiak punya alur melingkar** yang menyambung ke dada dan punggung, sehingga bentuk bahu tidak penyok atau menggembung saat lengan diangkat | uji lengan 0/90/180 |
| P10 | Pinggul dan selangkangan punya alur melingkar, sehingga paha bisa diangkat untuk duduk/jongkok tanpa tembus | uji duduk & jongkok |
| P11 | Kerapatan garis sesuai kebutuhan: **rapat di wajah, tangan, dan sendi**, jarang di bagian yang tidak menekuk | lihat wireframe |
| P12 | Kotak berukuran merata dan tidak gepeng/memanjang ekstrem. Tidak ada bidang yang sangat kecil di samping bidang besar | lihat wireframe |
| P13 | Titik bintang (titik yang bertemu 3 atau 5 garis) diletakkan di bagian yang datar dan tidak banyak bergerak, bukan di lipatan sendi | lihat wireframe |
| P14 | Tidak ada lubang, bidang ganda, atau bidang terbalik. Kiri dan kanan simetris | pemeriksaan mesh (skrip) |

### Prosedur wajib untuk topologi
1. Tampilkan wireframe tokoh: badan depan, tangan, dan kepala tiga perempat, seperti gambar rujukan. Lalu cek P1–P14.
2. Lakukan uji deformasi, satu lembar foto berisi:
   - mata (kedip, sipit), mulut (tertutup, bicara, terbuka lebar), senyum, dan alis naik/mengerut;
   - kepal tangan dan genggam;
   - siku dan lutut 90° serta maksimal;
   - lengan diangkat 90° dan 180°;
   - duduk dan jongkok.
3. Kalau ada yang robek, penyok, atau tembus, perbaiki topologinya dulu. Jangan ditutupi dengan sudut kamera.

### Catatan untuk sistem 3D sekarang
- Tokoh Ep07 memakai **model aset low-poly**. Ekspresi wajah dilukis di permukaan, bukan dari garis mesh yang bisa bergerak. Akibatnya:
  - P2–P5 belum terpenuhi;
  - mulut belum benar-benar membuka;
  - kelopak belum benar-benar menutup.
- Jari dan siku dari model aset belum diuji dengan P6–P9.
- Untuk karakter baru yang memenuhi aturan ini, perlu **model dengan topologi yang alurnya mengikuti otot** (dibuat sendiri, atau dari aset berlisensi bebas yang topologinya baik). Model itu juga harus diuji deformasinya sebelum dipakai.

## Bagian 6 — Ekspresi dan gerakan

### Kata pemilik (8 Des 2026, utuh)
> 6. Ekspresi dan gerakan
>
> Karakter yang bagus bukan hanya bagus ketika berdiri diam.
> Uji karakter dengan beberapa gerakan:
> Berjalan.
> Berlari.
> Melompat.
> Duduk.
> Membungkuk.
> Mengangkat tangan.
> Memegang benda.
> Menoleh.
> Berbicara.
> Tertawa dan marah.
> Kalau bentuk tubuh berubah aneh ketika melakukan gerakan tersebut, kemungkinan ada masalah pada model, rigging, atau pengaturan deformasi.

### Gambar rujukan yang dikirim pemilik (14 gambar, tidak disimpan di repo)
1. **Lembar ekspresi 10 wajah pria (realistis):** netral, mata terpejam, kedip satu mata, alis naik, bibir manyun, curiga/marah, senyum tipis, senyum lebar dengan gigi, teriak, dan menguap. **Seluruh wajah ikut bergerak**:
   - pipi naik saat senyum dan muncul kerut mata;
   - dahi berkerut saat alis naik;
   - rahang turun saat mulut terbuka, jadi tidak hanya bibir yang bergerak.
2. **Rig jalan kartun (3 pose + hasil):**
   - badan sedikit condong ke depan;
   - lengan berayun berlawanan dengan kaki;
   - pinggul dan bahu berputar berlawanan arah;
   - tumit mendarat dulu.
3. **Lembar 20 pose tubuh berotot:** kuda-kuda, tendang, lari, angkat tangan, silang tangan, pukul, dan jongkok lebar. Siluet setiap pose jelas, dan berat badan selalu bertumpu pada kaki yang menahan.
4. **Lembar ekspresi pria berambut hitam:** tertawa, bicara sambil bergerak tangan, curiga, ragu, menatap lembut, berpikir dengan tangan di dagu, senyum puas, dan pusing dengan tangan di kepala. **Tangan ikut berakting** dan menyentuh wajah/kepala tanpa tembus.
5. **Siklus jalan Contact – Up – Passing – Down – Contact:**
   - **Contact:** kaki terbuka paling lebar;
   - **Down:** badan paling rendah, lutut depan menahan berat;
   - **Passing:** kaki bersilang, badan naik;
   - **Up:** badan paling tinggi, mendorong dengan jari kaki.
6. **Pose lambai dari 6 arah (depan, samping, belakang):** pose dicek dari semua sisi. Bahu dan punggung ikut terangkat saat lengan naik.
7. **Lembar ekspresi pria berkulit gelap:** marah dengan gigi terkatup, senyum, sinis, kaget dengan mata membelalak, bingung, marah sambil menunjuk, mata terpejam tenang, dan cemas. Ekspresinya **kuat dan mudah dibaca dari jauh**.
8. **8 pose wanita:**
   - menunjuk, melambai, bicara, dan merentang;
   - membungkuk;
   - menoleh ke belakang;
   - berlari;
   - menyentuh ujung kaki.

   Lutut, pinggul, dan punggung menekuk wajar.
9. **3 pose pria bercelana pendek:** tangan menyatu di atas kepala, pose A, dan bertumpu satu kaki dengan tangan di pinggang. Bahu, ketiak, dan lutut tetap berbentuk saat ditekuk.
10. **Panduan siklus jalan 3D:** pose → Contact → Down → Passing → Up → ulang. Panah menandai putaran bahu dan pinggul tiap fase.
11. **Lembar ekspresi pria tua botak:**
    - marah sambil menunjuk, tertawa, dan datar;
    - berteriak dengan kepalan tangan;
    - lelah dengan dagu bertumpu tangan;
    - sedih;
    - sakit leher dengan tangan memegang tengkuk;
    - lesu.

    **Kerut kulit tua ikut bergerak.**
12. **5 pose santai wanita:** bersandar di bangku tinggi, duduk di kotak, berdiri melangkah, duduk satu kaki naik, dan bersandar ke dinding. Badan benar-benar **bertumpu** pada benda (pinggul menempel, punggung menyandar), tidak melayang atau tembus.
13. **Siklus jalan per bingkai 00–06–12–18–24:** satu langkah sekitar 12 bingkai pada 24 fps. Kepala naik-turun sedikit, dan tangan rileks menggantung.
14. **Pose wanita berdiri dan berbaring:** silang tangan, berdiri malas, memberi hormat, membungkuk mengintip, terlentang dengan tangan di belakang kepala, dan miring. Di pose berbaring, badan menempel lantai dan berat badan terlihat.

### Daftar uji gerak wajib (G1–G12)
| No | Gerakan | Yang harus benar |
|---|---|---|
| G1 | **Berjalan** | Fase Contact → Down → Passing → Up lengkap. Lengan berayun berlawanan kaki. Bahu dan pinggul berputar berlawanan. Kepala naik-turun ±2–3 cm. Tumit mendarat dulu. **Kaki tidak meluncur di lantai** |
| G2 | **Berlari** | Ada fase melayang (kedua kaki lepas tanah). Badan condong ke depan. Siku menekuk ±90°. Ayunan lebih besar daripada jalan |
| G3 | **Melompat** | Ancang-ancang menekuk (antisipasi) → dorong → melayang → **mendarat menekuk meredam**. Tidak langsung kaku |
| G4 | **Duduk** | Pinggul benar-benar menempel kursi. Paha tidak tembus kursi. Punggung menyandar kalau ada sandaran. Lutut di depan, tidak menembus meja |
| G5 | **Membungkuk** | Tekuk dibagi ke pinggul dan punggung (lihat J tulang belakang). Lutut sedikit menekuk. Keseimbangan dijaga (pinggul mundur) |
| G6 | **Mengangkat tangan** | Bahu dan tulang belikat ikut naik (J4, P9). Ketiak tidak penyok. Pose dicek dari depan, samping, dan belakang |
| G7 | **Memegang benda** | Jari membungkus benda tanpa tembus (lihat T). Benda menempel ke telapak saat bergerak. Berat benda terasa di bahu/lengan |
| G8 | **Menoleh** | Urutan mata → kepala → bahu. Batas leher ±70° (J7) |
| G9 | **Berbicara** | Rahang turun, jadi tidak hanya bibir yang bergerak. Bentuk mulut sesuai bunyi (a/i/u/e/o, m-b-p tertutup). Alis dan kepala ikut bergerak kecil. Tangan ikut berakting |
| G10 | **Tertawa** | Pipi naik, mata menyipit, ada kerut mata. Mulut terbuka dengan gigi terlihat. Bahu atau badan ikut berguncang |
| G11 | **Marah** | Alis turun dan mengerut ke tengah. Mata menyipit/menatap tajam. Gigi terkatup atau berteriak dengan rahang terbuka. Tangan bisa menunjuk atau mengepal |
| G12 | **Ekspresi lain wajib:** senang, sedih, kaget, takut, curiga/sinis, bingung, lelah, sakit | Masing-masing mudah dibaca dari jauh dan dari ukuran layar HP. **Seluruh wajah ikut bergerak**, bukan hanya mulut |

### Aturan yang bisa dicek (E1–E12)
| No | Aturan | Cara cek |
|---|---|---|
| E1 | Setiap tokoh wajib lulus G1–G12 **sebelum dipakai di film**. Hasilnya berupa satu lembar uji gerak dan satu lembar ekspresi | lembar foto di `hasil/` |
| E2 | Saat bergerak, **bentuk tubuh tidak berubah aneh**: tidak ada penyok, lonjong, mengempis, tembus, atau sobek | periksa setiap pose |
| E3 | Kalau ada bentuk aneh, **cari penyebabnya**, lalu perbaiki sumbernya. Jangan ditutupi kamera. Penyebabnya bisa: model/topologi (P1–P14), rig/titik sendi (J12–J14), atau bobot kulit/deformasi (J8–J10) | catat penyebab |
| E4 | Setiap pose punya siluet yang jelas. Tangan tidak tertutup badan kecuali disengaja | tampilkan siluet hitam |
| E5 | Berat badan terasa: titik berat di atas kaki penahan. Saat duduk atau bersandar, badan benar-benar bertumpu pada benda | lihat garis keseimbangan |
| E6 | Kaki yang menapak **tidak meluncur** di lantai | lacak posisi telapak per bingkai |
| E7 | Gerak punya antisipasi sebelum aksi dan redaman sesudahnya, jadi tidak mulai atau berhenti mendadak | lihat kurva gerak |
| E8 | Ekspresi melibatkan alis, kelopak, pipi, mulut, dan rahang sekaligus. Ekspresi yang hanya mengubah garis mulut dilarang | bandingkan wajah netral vs ekspresi |
| E9 | Tangan ikut berakting saat bicara dan beremosi (menunjuk, mengepal, memegang dagu/kepala), dan **menyentuh wajah tanpa tembus** | foto dekat |
| E10 | Ekspresi diuji di 3 sudut: depan, tiga perempat, dan samping | lembar ekspresi 3 sudut |
| E11 | Tokoh tua punya kerut yang ikut bergerak saat berekspresi. Tokoh muda punya kulit yang lebih halus | lembar ekspresi |
| E12 | Gerak menghormati batas sendi (Bagian 4) dan tetap terlihat baik pada ukuran layar HP | putar video di layar kecil |

### Prosedur wajib
1. Buat **lembar uji gerak**: jalan (4 fase), lari, lompat (4 fase), duduk, bungkuk, angkat tangan dari 3 arah, pegang HP/gelas, dan menoleh kiri/kanan.
2. Buat **lembar ekspresi**: netral, bicara (a/i/u/e/o/m), tertawa, marah, senang, sedih, kaget, takut, curiga, bingung, lelah, dan sakit. Masing-masing dari 3 sudut.
3. Buat video uji jalan dan lari 3 detik dari samping dan depan, lalu cek E6 (kaki meluncur).
4. Kalau ada yang gagal, perbaiki sesuai E3, lalu ulangi uji.

### Catatan untuk sistem 3D sekarang
- **Gerak:**
  - Ep07 memakai animasi bawaan model aset: Walk, Run, Sitting, Idle, ditambah aksi kecil buatan sendiri.
  - Lompat dan membungkuk belum ada.
  - Duduk dan jalan belum diuji dengan E5 dan E6.
- **Wajah:**
  - Ekspresi masih dilukis (`film/rapi3d.js`: senang, datar, sedih, kaget, curiga, takut, cemas).
  - **Marah dan tertawa belum ada.**
  - Pipi dan rahang tidak bergerak, jadi E8 dan G9–G11 belum terpenuhi.
- Untuk karakter berikutnya, perlu model dengan bentuk wajah yang bisa bergerak (blendshape/morph: rahang, pipi, alis, kelopak), ditambah lembar uji di atas.

## Riwayat
| # | Tanggal | Isi |
|---|---|---|
| 1 | 8 Des 2026 | Anatomi & proporsi tubuh + 14 gambar rujukan turnaround/otot/kerangka/topologi |
| 2 | 8 Des 2026 | Tangan & jari + 13 gambar rujukan (punggung/telapak, otot-tendon, topologi, pose) |
| 3 | 8 Des 2026 | Wajah & struktur kepala + 12 gambar rujukan (kepala 4 arah, topologi, mata & hidung dekat, berbagai suku) |
| 4 | 8 Des 2026 | Persendian & sambungan tubuh + 13 gambar rujukan (lutut/siku tulang & topologi, rig, hierarki sendi, batas gerak) |
| 5 | 8 Des 2026 | Topologi + 1 gambar rujukan (wireframe badan, tangan, kepala dengan alur otot) |
| 6 | 8 Des 2026 | Ekspresi & gerakan + 14 gambar rujukan (lembar ekspresi 4 tokoh, siklus jalan, lembar pose, pose duduk/bersandar/berbaring) |
| 7 | 8 Des 2026 | **Dasar baru: Rocketbox (MIT)** di mesin film (`film/tokohrb.js`). Tinggi ±7,5 kepala, lutut & jari bersendi, wajah bergerak lewat bentuk wajah (alis, kelopak, pipi, rahang, visem). Gerak: klip mocap Rocketbox + jalan/lari 100STYLE (CC-BY 4.0, Ian Mason) dipindah ke tulang Bip01 (`uji3d/retarget-jalan.js`). Batas leher J7 dijepit. Tulang wajah dari klip dikunci (pernah membuat lidah menjulur). Lembar uji: `uji3d/lembar-rb.js` (badan, gerak, wajah, hp, visem). Belum lulus penuh: T12 (jari sedikit menembus HP), W14 (wajah figuran kebanyakan Barat), jalan/lari baru diuji dari lembar, belum video 3 detik (E6). |

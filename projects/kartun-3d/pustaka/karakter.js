// PUSTAKA KARAKTER: resep setiap tokoh (data saja, cara menggambar ada di tokoh2d.js).
// Semua tokoh otomatis memakai gaya yang sama: garis tepi tebal, 10 ekspresi, 6 pose.
// Menambah tokoh baru: salin satu resep, ubah isinya, pastikan cirinya TIDAK sama dengan tokoh lain,
// lalu buat lembarnya (lihat PUSTAKA-KARAKTER.md).
//
// Pilihan resep:
//   umur    : 'balita' (±5 th) | 'anak' (±10 th) | 'remaja' (13-17 th) | 'dewasa' (bawaan)
//             kepala tetap sama besar, badan & kaki makin pendek; tinggi papan 3D otomatis
//   penutup : { jenis: 'jilbab' | 'topi' | 'peci' | 'helm', warna, ... }
//             jilbab: model 'panjang' (bawaan) | 'pendek' (instan, sebatas dada) | 'pashmina'; bros
//   rambut  : { gaya, warna, ikat, poni, pita, bando, jepit }
//             gaya laki-laki : 'samping' | 'pendek' | 'jabrik' | 'keriting' | 'klimis' | 'belah' | 'jambul' | 'gondrong' | 'uban'
//             gaya perempuan : 'panjang' | 'ikal' | 'bob' | 'kuda' (kuncir kuda) | 'sanggul' | 'kepang' | 'kuncir' (kuncir dua)
//             poni (opsional, menimpa bawaan): 'rata' | 'samping' | 'tengah' | 'klimis' | 'pendek'
//             pita / bando / jepit : warna aksesori rambut
//   baju    : { warna, motif: 'polos' | 'garis' | 'titik' | 'kotak' | 'zigzag' | 'bunga', warna2,
//               detail: 'kaos' | 'koko' | 'seragam' | 'hoodie' | 'jaket' | 'blazer' | 'kemeja' | 'jas',
//               aksen, lencana, dasi, celemek, stetoskop, dalam (warna baju di dalam jas) }
//   bawah   : { jenis: 'sarung' | 'rok' | 'rok-panjang' | 'celana' (pendek), warna, motif, warna2 }
//   wajah   : { kumis, jenggot, brewok, kacamata, kerutan, tahiLalat, pipi (rona pipi) }
//   kulit, kaki (warna kaki/celana panjang)
//   tinggi  : (opsional) tinggi papan 3D dalam meter; kalau tidak diisi dihitung dari umur. Lansia: 1.75

export const KARAKTER = {
  ibu: {
    nama: 'Ibu', peran: 'ibu rumah tangga, tetangga, pembeli di warung',
    penutup: { jenis: 'jilbab', warna: '#1f9e8f' },
    baju: { warna: '#e8792f', motif: 'titik', warna2: '#fff3e2' },
    tinggi: 1.85,
  },
  bapak: {
    nama: 'Bapak', peran: 'bapak-bapak kompleks, Pak RT, kepala keluarga',
    penutup: { jenis: 'topi', warna: '#2b55b5', lidah: '#2a4fa8' },
    rambut: { gaya: 'samping', warna: '#4a3326' },
    wajah: { kumis: '#3b2a20' },
    baju: { warna: '#2f6fd0', motif: 'garis', warna2: '#f0a321' },
    tinggi: 1.85,
  },
  'anak-laki': {
    nama: 'Anak laki-laki', peran: 'anak SD, anak tetangga, adik',
    rambut: { gaya: 'pendek', warna: '#2b2018' },
    baju: { warna: '#f7f5f0', detail: 'seragam', aksen: '#ffffff', lencana: '#d9483b' },
    bawah: { jenis: 'celana', warna: '#c0392b' },
    kulit: '#f1dfc6', umur: 'anak',
  },
  'anak-perempuan': {
    nama: 'Anak perempuan', peran: 'anak kecil, adik, murid',
    rambut: { gaya: 'kuncir', warna: '#2b2018', ikat: '#ff6fa8' },
    baju: { warna: '#f6c445', detail: 'kaos', motif: 'bunga', warna2: '#fff6d8' },
    bawah: { jenis: 'rok', warna: '#ff8fb1' },
    umur: 'anak',
  },
  nenek: {
    nama: 'Nenek', peran: 'nenek, orang tua, penjual jamu',
    penutup: { jenis: 'jilbab', warna: '#9b7bc4', bros: '#f0c24b' },
    wajah: { kacamata: '#6b4a2e', kerutan: true },
    baju: { warna: '#7a4f9a', motif: 'bunga', warna2: '#e9d3f2' },
    kulit: '#f2e6d6', tinggi: 1.75,
  },
  kakek: {
    nama: 'Kakek', peran: 'kakek, pensiunan, tetua kampung',
    penutup: { jenis: 'peci', warna: '#22201e' },
    rambut: { gaya: 'uban', warna: '#ebe8e2' },
    wajah: { kumis: '#ebe8e2', kacamata: '#2b2b2b', kerutan: true },
    baju: { warna: '#8a5a2b', motif: 'zigzag', warna2: '#e8c27a', detail: 'koko' },
    bawah: { jenis: 'sarung', warna: '#2f6b4f', motif: 'kotak', warna2: '#c9a64a' },
    kulit: '#f0e2cf', tinggi: 1.75,
  },
  ustadz: {
    nama: 'Pak Ustadz', peran: 'ustadz, imam masjid, pengurus masjid',
    penutup: { jenis: 'peci', warna: '#f4f1ea', motif: true },
    rambut: { gaya: 'samping', warna: '#2b2018' },
    wajah: { jenggot: '#2b2018' },
    baju: { warna: '#fbfaf6', detail: 'koko', aksen: '#fbfaf6' },
    bawah: { jenis: 'sarung', warna: '#5b4a85', motif: 'kotak', warna2: '#a99bc9' },
    kulit: '#efe0c8', tinggi: 1.85,
  },
  remaja: {
    nama: 'Remaja (hoodie)', peran: 'anak SMA, anak kos, gamer',
    rambut: { gaya: 'keriting', warna: '#1c1714' },
    baju: { warna: '#2d3a5c', detail: 'hoodie' },
    kaki: '#3a3a44', umur: 'remaja',
  },
  pemuda: {
    nama: 'Pemuda', peran: 'pemuda karang taruna, kakak, teman nongkrong',
    rambut: { gaya: 'jabrik', warna: '#2b2018' },
    baju: { warna: '#d9483b', detail: 'kaos' },
    kaki: '#2f3f66', kulit: '#ecd5b6', tinggi: 1.85,
  },
  satpam: {
    nama: 'Pak Satpam', peran: 'satpam kompleks, penjaga, petugas',
    penutup: { jenis: 'topi', warna: '#1f2d4d', lidah: '#18233d', logo: '#f0c24b' },
    rambut: { gaya: 'samping', warna: '#2b2018' },
    wajah: { tahiLalat: true },
    baju: { warna: '#2a3a63', detail: 'seragam', aksen: '#34477a', lencana: '#f0c24b' },
    kaki: '#1f2d4d', tinggi: 1.85,
  },
  kurir: {
    nama: 'Kurir', peran: 'kurir paket, ojek, pengantar makanan',
    penutup: { jenis: 'helm', warna: '#f08a24', garis: '#ffffff' },
    baju: { warna: '#3a3f47', detail: 'jaket', aksen: '#c7d64a' },
    kulit: '#e9cba6', tinggi: 1.85,
  },
  'bu-guru': {
    nama: 'Bu Guru', peran: 'guru, wali kelas, ibu kantoran',
    penutup: { jenis: 'jilbab', warna: '#c98b5a', bros: '#ffffff' },
    wajah: { kacamata: '#3a3a3a' },
    baju: { warna: '#7a3e2b', motif: 'zigzag', warna2: '#e2b26b' },
    tinggi: 1.85,
  },

  // ---------- PEREMPUAN DEWASA (25-30 th) ----------
  'mbak-kantor': {
    nama: 'Mbak Kantor', peran: 'karyawati, staf kantor, kakak perempuan, pegawai bank',
    rambut: { gaya: 'bob', poni: 'samping', warna: '#3a2418', jepit: '#e8b04a' },
    baju: { warna: '#2c3e66', detail: 'blazer', aksen: '#f4f1ea' },
    bawah: { jenis: 'rok', warna: '#2c3e66' },
    kulit: '#f1dcc2',
  },
  mahasiswi: {
    nama: 'Mahasiswi', peran: 'mahasiswi, anak kos, teman, pacar',
    rambut: { gaya: 'panjang', warna: '#2b1d16', bando: '#f2c14e' },
    baju: { warna: '#a58fd6', detail: 'kaos' },
    kaki: '#3c5a8a', wajah: { pipi: '#ff8a8a' },
  },
  'ibu-muda': {
    nama: 'Ibu Muda', peran: 'ibu muda, istri, mama muda, tetangga baru',
    penutup: { jenis: 'jilbab', model: 'pashmina', warna: '#d99aa5' },
    baju: { warna: '#8a6f9e' },
    bawah: { jenis: 'rok-panjang', warna: '#5e4b6e' },
    kulit: '#f2e1cc',
  },
  'mbak-warung': {
    nama: 'Mbak Warung', peran: 'penjual warung, ibu kantin, penjual gorengan',
    rambut: { gaya: 'sanggul', warna: '#2b1d16', ikat: '#d9483b' },
    baju: { warna: '#3f9a6b', motif: 'bunga', warna2: '#ffe9a8', celemek: '#f6efe2' },
    bawah: { jenis: 'rok-panjang', warna: '#2f6b4f' },
    kulit: '#e8c9a3',
  },
  tante: {
    nama: 'Tante', peran: 'tante, bibi, ibu arisan, ibu-ibu gaul',
    rambut: { gaya: 'ikal', warna: '#6a3a24' },
    baju: { warna: '#c43b6e', detail: 'kemeja', aksen: '#f5d6e0' },
    bawah: { jenis: 'rok', warna: '#3a2a3a' },
    wajah: { tahiLalat: true },
  },
  dokter: {
    nama: 'Bu Dokter', peran: 'dokter, bidan, perawat, petugas puskesmas',
    rambut: { gaya: 'kuda', warna: '#2b1d16', ikat: '#5fa8d3' },
    baju: { warna: '#fafafa', detail: 'jas', dalam: '#7fb3d9', stetoskop: '#2f6fd0' },
    kaki: '#3a4a6a', wajah: { kacamata: '#5fa8d3' },
  },
  'kakak-berjilbab': {
    nama: 'Kakak Berjilbab', peran: 'kakak perempuan, mbak kos, karyawati muda',
    penutup: { jenis: 'jilbab', model: 'pendek', warna: '#e3a72f' },
    baju: { warna: '#3f6fb5', detail: 'kemeja', aksen: '#3f6fb5' },
    bawah: { jenis: 'rok-panjang', warna: '#2f2f3f' },
  },

  // ---------- LAKI-LAKI DEWASA (25-30 th) ----------
  'mas-kantoran': {
    nama: 'Mas Kantoran', peran: 'karyawan, sales, bos muda, suami',
    rambut: { gaya: 'klimis', warna: '#1f1712' },
    baju: { warna: '#dfe9f5', detail: 'kemeja', aksen: '#ffffff', dasi: '#b8322f' },
    kaki: '#3b3f4a', kulit: '#efd9bd',
  },
  'mas-gondrong': {
    nama: 'Mas Gondrong', peran: 'anak band, seniman, abang-abang, tetangga santai',
    rambut: { gaya: 'gondrong', warna: '#2a1d16' },
    baju: { warna: '#2b2b2e', detail: 'kaos' },
    kaki: '#4a5a7a', kulit: '#e2bf98', wajah: { brewok: '#3a2a20' },
  },

  'pemburu-hadiah': {
    nama: 'Pemburu Hadiah', peran: 'orang asing misterius, pemburu hadiah, preman kampung, makelar',
    penutup: { jenis: 'topi', warna: '#3a4a3a' },
    rambut: { gaya: 'jabrik', warna: '#1f1712' },
    baju: { warna: '#5a4a3a', detail: 'jaket', dalam: '#2b2b2e' },
    kaki: '#33363d', kulit: '#d6ad84', wajah: { kumis: '#2a1d16', jenggot: '#2a1d16', alisTebal: true },
  },

  // ---------- BALITA (±5 th) ----------
  'balita-perempuan': {
    nama: 'Balita Perempuan', peran: 'adik kecil, anak TK, cucu',
    umur: 'balita',
    rambut: { gaya: 'bob', warna: '#2b1d16', pita: '#ff5c8a' },
    baju: { warna: '#ff9cc2', detail: 'kaos', motif: 'titik', warna2: '#ffffff' },
    bawah: { jenis: 'rok', warna: '#ff9cc2', motif: 'titik', warna2: '#ffffff' },
    wajah: { pipi: '#ff6f86' },
  },
  'balita-laki': {
    nama: 'Balita Laki-laki', peran: 'adik kecil, anak TK, cucu',
    umur: 'balita',
    rambut: { gaya: 'jambul', warna: '#2b1d16' },
    baju: { warna: '#4fb3e8', detail: 'kaos', motif: 'garis', warna2: '#ffffff' },
    bawah: { jenis: 'celana', warna: '#f0a321' },
    wajah: { pipi: '#ff6f86' }, kulit: '#f1dcc0',
  },

  // ---------- ANAK (±10 th) ----------
  'anak-berjilbab': {
    nama: 'Anak Berjilbab', peran: 'murid SD, anak mengaji, adik perempuan',
    umur: 'anak',
    penutup: { jenis: 'jilbab', model: 'pendek', warna: '#fbfaf6' },
    baju: { warna: '#fbfaf6', detail: 'seragam', lencana: '#d9483b' },
    bawah: { jenis: 'rok-panjang', warna: '#c0392b' },
    kulit: '#ecd2b0', wajah: { pipi: '#ff8a8a' },
  },

  // ---------- REMAJA (13-17 th) ----------
  'siswi-smp': {
    nama: 'Siswi SMP', peran: 'murid SMP, adik remaja, teman sekolah',
    umur: 'remaja',
    rambut: { gaya: 'kepang', warna: '#2b1d16', ikat: '#3d7be0' },
    baju: { warna: '#f7f5f0', detail: 'seragam', lencana: '#3d7be0' },
    bawah: { jenis: 'rok', warna: '#2d4f9e' },
  },
  'siswi-sma': {
    nama: 'Siswi SMA Berjilbab', peran: 'murid SMA, ketua kelas, anak rohis',
    umur: 'remaja',
    penutup: { jenis: 'jilbab', model: 'pendek', warna: '#f4f1ea', bros: '#8a8f98' },
    baju: { warna: '#f7f5f0' },
    bawah: { jenis: 'rok-panjang', warna: '#8a8f98' },
    kulit: '#f0dcc4',
  },
  'siswa-smp': {
    nama: 'Siswa SMP', peran: 'murid SMP, kakak kelas, anak tetangga',
    umur: 'remaja',
    rambut: { gaya: 'belah', warna: '#1f1712' },
    baju: { warna: '#f7f5f0', detail: 'seragam', lencana: '#3d7be0' },
    kaki: '#2d4f9e', kulit: '#e6c49c',
  },
  'remaja-cewek': {
    nama: 'Remaja Cewek', peran: 'cewek remaja, adik, anak gaul, konten kreator',
    umur: 'remaja',
    rambut: { gaya: 'gondrong', poni: 'rata', warna: '#4a2a1c' },
    baju: { warna: '#f07fa8', detail: 'hoodie' },
    kaki: '#3a3a44', wajah: { pipi: '#ff6f86' },
  },

  // ---------- tokoh episode 03 (Nenek di Halte) ----------
  arya: {
    nama: 'Arya', peran: 'cucu remaja, pencerita, anak SMA',
    umur: 'remaja',
    rambut: { gaya: 'jambul', warna: '#1c1612' },
    baju: { warna: '#5b7a3c', detail: 'jaket', aksen: '#f0c24b' },
    kaki: '#2f3f66', kulit: '#e6c49c',
  },
  udin: {
    nama: 'Udin', peran: 'anak penjual koran, anak jalanan, anak pasar',
    umur: 'anak',
    penutup: { jenis: 'topi', warna: '#d9483b', lidah: '#b8352a' },
    rambut: { gaya: 'pendek', warna: '#2b2018' },
    baju: { warna: '#c9b38a', detail: 'kaos', motif: 'garis', warna2: '#a8936a' },
    bawah: { jenis: 'celana', warna: '#6b5a44' },
    kulit: '#d9ac7c', wajah: { pipi: '#e08a6a' },
  },
  'bu-siti': {
    nama: 'Bu Siti', peran: 'tetangga suka bergosip, ibu kampung',
    penutup: { jenis: 'jilbab', model: 'pendek', warna: '#9e2f45', bros: '#f0c24b' },
    baju: { warna: '#3f8f7a', motif: 'bunga', warna2: '#f6d58a' },
    bawah: { jenis: 'rok-panjang', warna: '#5a3a2a', motif: 'kotak', warna2: '#8a6a4a' },
    wajah: { tahiLalat: true }, kulit: '#ecd2b0', tinggi: 1.82,
  },
  'pak-parkir': {
    nama: 'Pak Darto', peran: 'tukang parkir, bapak yang merantau, ayah Nisa (episode 04)',
    penutup: { jenis: 'topi', warna: '#6b6f5a', lidah: '#5a5e4a' },
    rambut: { gaya: 'samping', warna: '#3a2e26' },
    wajah: { kumis: '#2e2420', kerutan: true },
    baju: { warna: '#8b8f96', detail: 'kaos', rompi: '#f07a1e', peluit: '#2f6fd0' },
    kaki: '#3a3a42', kulit: '#d9ac7c',
  },
  'nisa-kecil': {
    nama: 'Nisa Kecil', peran: 'Nisa umur 9 tahun, kilas balik (episode 04)',
    rambut: { gaya: 'kuda', warna: '#2b1d16', pita: '#f2c14e' },
    baju: { warna: '#f2a7bd', detail: 'kaos', motif: 'titik', warna2: '#fff4f7' },
    bawah: { jenis: 'rok', warna: '#4a6fb5' },
    kulit: '#f6e3d0', wajah: { pipi: '#ff7f9a', bulumata: true }, umur: 'anak',
  },
  'kucing-oyen': {
    nama: 'Oyen', peran: 'kucing oren gendut berkalung merah (episode 04)', jenis: 'kucing',
    bulu: '#f0a040', belang: '#d27a24', krem: '#fbe3bf', kalung: '#d9483b', tinggi: 0.62,
  },
  'bu-wati': {
    nama: 'Bu Wati', peran: 'ibu Nisa, ibu pekerja keras (episode 04)',
    rambut: { gaya: 'bob', warna: '#3a2a22', jepit: '#f2c14e' },
    baju: { warna: '#c8453c', motif: 'bunga', warna2: '#ffd9cf' },
    bawah: { jenis: 'rok-panjang', warna: '#c8453c', motif: 'bunga', warna2: '#ffd9cf' },
    wajah: { kerutan: true, kacamata: '#5a3a2a' }, kulit: '#e8c49a',
  },
  nisa: {
    nama: 'Nisa', peran: 'mahasiswi 19 th, pencerita episode 04',
    rambut: { gaya: 'kuda', warna: '#2b1d16', pita: '#f2c14e' },
    baju: { warna: '#f2a7bd', detail: 'kemeja', aksen: '#fff4f7' },
    bawah: { jenis: 'rok', warna: '#4a6fb5' },
    kulit: '#f6e3d0', wajah: { pipi: '#ff7f9a', bulumata: true },
  },
  'pria-berjas': {
    nama: 'Pak Bram', peran: 'orang kaya misterius berjas, penawar uang (episode 04)',
    rambut: { gaya: 'klimis', warna: '#17120f' },
    wajah: { kacamataHitam: '#0d0d10', alisTebal: true },
    baju: { warna: '#22252b', detail: 'jas', dalam: '#f4f4f0', dasi: '#8a1f2a' },
    kaki: '#22252b', sepatu: '#101012', kulit: '#e6c29c',
  },
  polisi: {
    nama: 'Pak Polisi', peran: 'polisi, petugas (episode 04)',
    penutup: { jenis: 'polisi', warna: '#5a4632', lidah: '#1d1a18' },
    rambut: { gaya: 'cepak', warna: '#1d1712' },
    wajah: { kumis: '#2a1f1a' },
    baju: { warna: '#8a6e4b', detail: 'seragam', aksen: '#977a55', lencana: '#e8c45a', papanNama: true, sabuk: '#1d1a18' },
    kaki: '#5a4632', sepatu: '#141210', kulit: '#d4a376',
  },
  'pak-karto': {
    nama: 'Pak Karto', peran: 'kakek kurus, bekas satpam yang dipenjara (episode 04)',
    rambut: { gaya: 'uban', warna: '#e4e0d8' },
    wajah: { kerutan: true, jenggot: '#e6e2da', alisUban: true },
    baju: { warna: '#6f7a86', detail: 'seragam', aksen: '#7d8894', papanNama: true },
    kaki: '#4c4f55', sepatu: '#3a2e26', kulit: '#c99a6e', kurus: true,
  },
  // ---------- episode 05 "Semua Orang Mengenal Saya" ----------
  aril: {
    nama: 'Aril', peran: 'pekerja tambang 28 th, pencerita episode 05',
    penutup: { jenis: 'helm', warna: '#f2c230', lampu: true },
    rambut: { gaya: 'pendek', warna: '#1f1712' },
    baju: { warna: '#e8792f', detail: 'jaket', aksen: '#d8e04a' },
    kaki: '#2f3a4a', sepatu: '#3a2a1e', kulit: '#c99a6e', wajah: { brewok: '#3a2a20', alisTebal: true },
  },
  'aril-lumpur': {
    nama: 'Aril (malam terakhir)', peran: 'Aril penuh lumpur, helm retak, lampu mati (rekaman episode 05)',
    penutup: { jenis: 'helm', warna: '#b89a3a', lampu: 'mati', retak: true },
    rambut: { gaya: 'pendek', warna: '#1f1712' },
    baju: { warna: '#9a6a40', motif: 'titik', warna2: '#5a3a22', detail: 'jaket', aksen: '#8a8a4a' },
    kaki: '#4a3a2a', sepatu: '#3a2a1e', kulit: '#b88a60', wajah: { brewok: '#3a2a20', alisTebal: true },
  },
  'aril-nelayan': {
    nama: 'Aril (1978)', peran: 'Aril di hidup lain: nelayan, basah kuyup (rekaman episode 05)',
    rambut: { gaya: 'pendek', warna: '#1f1712' },
    baju: { warna: '#f1ede2', motif: 'garis', warna2: '#2f5fa0', detail: 'kaos' },
    kaki: '#5a4a3a', kulit: '#b98a5e', wajah: { brewok: '#3a2a20', alisTebal: true },
  },
  'aril-pejuang': {
    nama: 'Aril (1946)', peran: 'Aril di hidup lain: pejuang (rekaman episode 05)',
    penutup: { jenis: 'peci', warna: '#22201e' },
    rambut: { gaya: 'pendek', warna: '#1f1712' },
    baju: { warna: '#8a7a4a', detail: 'seragam', aksen: '#9a8a5a', lencana: '#d9283a' },
    kaki: '#6a5a3a', kulit: '#c4945f', wajah: { brewok: '#3a2a20', alisTebal: true },
  },
  'mbah-sri': {
    nama: 'Mbah Sri', peran: 'nenek penunggu kampung singgah, ibu Aril di hidup pertama (episode 05)',
    rambut: { gaya: 'sanggul', warna: '#d9d5cc' },
    baju: { warna: '#7a4a32', motif: 'bunga', warna2: '#e8c27a', detail: 'kemeja', aksen: '#7a4a32' },
    bawah: { jenis: 'rok-panjang', warna: '#4a3a2a', motif: 'kotak', warna2: '#c9a64a' },
    wajah: { kerutan: true }, kulit: '#d9b48c', tinggi: 1.7,
  },
  darto: {
    nama: 'Pak Darto', peran: 'penjaga pos ronda di gapura (episode 05)',
    rambut: { gaya: 'samping', warna: '#4a4440' },
    wajah: { kumis: '#2a2420', alisTebal: true, kerutan: true },
    baju: { warna: '#4f5a3a', detail: 'jaket', aksen: '#5f6a4a' },
    bawah: { jenis: 'sarung', warna: '#7a2f2f', motif: 'kotak', warna2: '#c98a5a' },
    kulit: '#c99a6e',
  },
  'bu-narti': {
    nama: 'Bu Narti', peran: 'penjual warung kopi (episode 05)',
    penutup: { jenis: 'jilbab', model: 'pendek', warna: '#c8453c' },
    baju: { warna: '#f2c14e', detail: 'kemeja', aksen: '#f2c14e', celemek: '#f6efe2' },
    bawah: { jenis: 'rok-panjang', warna: '#6a3a2a' },
    kulit: '#e8c49a', wajah: { pipi: '#ff8a7a' },
  },
  dono: {
    nama: 'Dono', peran: 'teman tambang Aril (episode 05)',
    penutup: { jenis: 'helm', warna: '#f4f1ea', lampu: true },
    rambut: { gaya: 'pendek', warna: '#1f1712' },
    baju: { warna: '#2f6fd0', detail: 'jaket', aksen: '#d8e04a' },
    kaki: '#2f3a4a', kulit: '#e2bf98',
  },
  'aril-1931': {
    nama: 'Aril (1931)', peran: 'Aril di hidup lain: pemuda kampung 1931 (foto lama episode 05)',
    penutup: { jenis: 'peci', warna: '#22201e' },
    baju: { warna: '#f1ede2', detail: 'koko', aksen: '#f1ede2' },
    bawah: { jenis: 'sarung', warna: '#5a4a3a', motif: 'kotak', warna2: '#a08a6a' },
    kulit: '#c4945f', wajah: { brewok: '#3a2a20', alisTebal: true },
  },
  // ---------- episode 06 "Setiap Malam, Rumah Ini Bertambah Satu Ruangan" ----------
  raka: {
    nama: 'Raka', peran: 'anak SMA 17 th, pencerita episode 06',
    rambut: { gaya: 'jabrik', warna: '#1a1410' },
    baju: { warna: '#5a8a6a', detail: 'kaos', motif: 'polos' },
    kaki: '#2f3a4a', kulit: '#d9ab7c', umur: 'remaja',
  },
  ayah: {
    nama: 'Ayah Raka', peran: 'sopir truk 45 th, ayah Raka (episode 06)',
    rambut: { gaya: 'samping', warna: '#2e2620' },
    wajah: { kumis: '#2a1f1a', alisTebal: true, kerutan: true },
    baju: { warna: '#b9b2a0', motif: 'kotak', warna2: '#6a5a4a', detail: 'kemeja', aksen: '#b9b2a0' },
    kaki: '#3a3a44', kulit: '#c4945f',
  },
  'ibu-raka': {
    nama: 'Ibu Raka', peran: 'penjahit 42 th, ibu Raka (episode 06)',
    penutup: { jenis: 'jilbab', model: 'pendek', warna: '#8a5aa8' },
    baju: { warna: '#e9d3a8', motif: 'bunga', warna2: '#b8573f', detail: 'kemeja', aksen: '#e9d3a8' },
    bawah: { jenis: 'rok-panjang', warna: '#4a4a6a' },
    kulit: '#e2b68a',
  },
  nayla: {
    nama: 'Nayla', peran: 'adik Raka 7 th (episode 06)',
    rambut: { gaya: 'kuncir', warna: '#1f1712', pita: '#f2c14e' },
    baju: { warna: '#f29ab0', motif: 'titik', warna2: '#ffffff' },
    bawah: { jenis: 'rok', warna: '#5fa8d3' },
    kulit: '#e8c49a', umur: 'anak', wajah: { pipi: '#ff8a7a' },
  },
  arka: {
    nama: 'Arka', peran: 'kakak Raka, 10 th, meninggal 12 tahun lalu (episode 06)',
    rambut: { gaya: 'samping', warna: '#1a1410' },
    baju: { warna: '#d9483b', motif: 'garis', warna2: '#f6efe2', detail: 'kaos' },
    bawah: { jenis: 'celana', warna: '#2f5fa0' },
    kulit: '#d9ab7c', umur: 'anak',
  },
  'ayah-muda': {
    nama: 'Ayah (2014)', peran: 'ayah Raka 12 tahun lalu, sopir truk muda (episode 06)',
    rambut: { gaya: 'samping', warna: '#17120f' },
    wajah: { alisTebal: true },
    baju: { warna: '#3a6aa0', detail: 'kaos', motif: 'polos' },
    kaki: '#3a3a44', kulit: '#c4945f',
  },
  'ibu-muda-raka': {
    nama: 'Ibu (2014)', peran: 'ibu Raka 12 tahun lalu (episode 06)',
    penutup: { jenis: 'jilbab', model: 'pendek', warna: '#e8792f' },
    baju: { warna: '#f2e6c8', detail: 'kemeja', aksen: '#f2e6c8' },
    bawah: { jenis: 'rok-panjang', warna: '#6a4a3a' },
    kulit: '#e2b68a', wajah: { pipi: '#ff9a8a' },
  },
  'raka-balita': {
    nama: 'Raka (5 th)', peran: 'Raka balita 12 tahun lalu (episode 06)',
    rambut: { gaya: 'pendek', warna: '#1a1410' },
    baju: { warna: '#f2c14e', detail: 'kaos', motif: 'polos' },
    bawah: { jenis: 'celana', warna: '#5a8a6a' },
    kulit: '#e2b68a', umur: 'balita',
  },
  // ===== episode 07 "Pesan dari Masa Depan" =====
  raka7: {
    nama: 'Raka (22 th)', peran: 'admin kantor ekspedisi, pencerita episode 07',
    rambut: { gaya: 'belah', warna: '#1f1712' },
    baju: { warna: '#8fb8d8', detail: 'kemeja', aksen: '#8fb8d8', lencana: '#d9483b' },
    kaki: '#3a3f4a', sepatu: '#2a2420', kulit: '#d2a274',
  },
  'raka-tua': {
    nama: 'Raka masa depan', peran: 'Raka dari 10 tahun lagi, tampak jauh lebih tua (episode 07)',
    rambut: { gaya: 'belah', warna: '#8a847c' },
    wajah: { brewok: '#6a645c', kerutan: true, alisTebal: true },
    baju: { warna: '#4a4f45', detail: 'jaket', aksen: '#3a3e36' },
    kaki: '#2a2e36', sepatu: '#2a2420', kulit: '#c9986a',
  },
  ayah7: {
    nama: 'Ayah Raka (ep07)', peran: 'satpam 55 th, sering jaga malam (episode 07)',
    rambut: { gaya: 'samping', warna: '#6a645e' },
    wajah: { kumis: '#4a4440', kerutan: true },
    baju: { warna: '#2f3a5a', detail: 'seragam', aksen: '#2f3a5a', lencana: '#e8c45a' },
    kaki: '#2a2e3e', kulit: '#c4945f',
  },
  ibu7: {
    nama: 'Ibu Raka (ep07)', peran: 'almarhumah ibu Raka, hanya di foto (episode 07)',
    penutup: { jenis: 'jilbab', model: 'pendek', warna: '#c47a8a' },
    baju: { warna: '#f2e6c8', detail: 'kemeja', aksen: '#f2e6c8' },
    kulit: '#e2b68a', wajah: { pipi: '#ff9a8a' },
  },
};

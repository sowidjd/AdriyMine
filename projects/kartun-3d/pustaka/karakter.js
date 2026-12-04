// PUSTAKA KARAKTER: resep setiap tokoh (data saja, cara menggambar ada di tokoh2d.js).
// Semua tokoh otomatis memakai gaya yang sama: garis tepi tebal, 10 ekspresi, 6 pose.
// Menambah tokoh baru: salin satu resep, ubah isinya, pastikan cirinya TIDAK sama dengan tokoh lain,
// lalu buat lembarnya (lihat PUSTAKA-KARAKTER.md).
//
// Pilihan resep:
//   penutup : { jenis: 'jilbab' | 'topi' | 'peci' | 'helm', warna, ... }
//   rambut  : { gaya: 'samping' | 'pendek' | 'jabrik' | 'keriting' | 'kuncir' | 'uban', warna }
//   baju    : { warna, motif: 'polos' | 'garis' | 'titik' | 'kotak' | 'zigzag' | 'bunga', warna2,
//               detail: 'kaos' | 'koko' | 'seragam' | 'hoodie' | 'jaket' | 'blazer', aksen, lencana }
//   bawah   : { jenis: 'sarung' | 'rok' | 'celana', warna, motif, warna2 }
//   wajah   : { kumis, jenggot, kacamata, kerutan, tahiLalat }
//   kulit, kaki (warna kaki/celana panjang), tinggi (meter di dunia 3D: dewasa 1.85, lansia 1.75, anak 1.3)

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
    kulit: '#f1dfc6', tinggi: 1.3,
  },
  'anak-perempuan': {
    nama: 'Anak perempuan', peran: 'anak kecil, adik, murid',
    rambut: { gaya: 'kuncir', warna: '#2b2018', ikat: '#ff6fa8' },
    baju: { warna: '#f6c445', detail: 'kaos', motif: 'bunga', warna2: '#fff6d8' },
    bawah: { jenis: 'rok', warna: '#ff8fb1' },
    tinggi: 1.3,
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
    nama: 'Remaja', peran: 'anak SMA/kuliah, anak kos, gamer',
    rambut: { gaya: 'keriting', warna: '#1c1714' },
    baju: { warna: '#2d3a5c', detail: 'hoodie' },
    kaki: '#3a3a44', tinggi: 1.8,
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
};

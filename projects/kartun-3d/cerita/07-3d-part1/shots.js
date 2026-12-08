// PART 1 episode 07 "Dia Menerima Pesan dari Dirinya Sendiri 10 Tahun ke Depan!" — GAYA 3D PENUH (film3d.js).
// Susunan shot sama dengan versi 2D (../07-pesan-part1/shots.js), mengikuti cerita pemilik apa adanya.
export const SET = { mode: '3d' };
export const CAST3D = {
  // Raka (25-an, pekerja kantoran): model 'kemeja' (rambut quiff modern). Pakaian ikut situasi — lihat ATURAN-GAYA §Pakaian.
  // rumah: kaos + overshirt sage; kantor: overshirt navy + kaos putih + chino krem + sneakers putih + lanyard + jam.
  raka: { model: 'kemeja', warna: { Shirt: '#7f9a82', Shirt2: '#eef0ea', Pants: '#3a3f4a', Socks: '#e8e8e8', Shoes: '#f0f0ee', Hair: '#1f1712', Hair2: '#1f1712', Skin: '#d2a274' }, wajah: { alis: '#1f1712', iris: '#4a2e1a' },
    varian: { halte: 'raka_kantor', kantor: 'raka_kantor', jalan: 'raka_kantor' } },
  raka_kantor: { model: 'kemeja', warna: { Shirt: '#2f4058', Shirt2: '#f4f4f0', Pants: '#c4b08a', Socks: '#eeeeee', Shoes: '#f2f2f2', Hair: '#1f1712', Hair2: '#1f1712', Skin: '#d2a274' }, wajah: { alis: '#1f1712', iris: '#4a2e1a' }, aksesori: ['lanyard', ['jam', '#2a2a2e']] },
  tua: { model: 'jas', warna: { Shirt: '#4a4f45', Pants: '#2a2e36', Hair: '#9a948c', Skin: '#c09060', TieTexture: 'sembunyi', Details: '#3a3e36' }, wajah: { alis: '#8a847c', iris: '#4a3a2a', tua: true, mulutTempel: true, lebarMulut: 0.042, rataBibir: false } },
  // penumpang perempuan: model perempuan (rambut panjang, bulu mata, bibir) — bentuknya jelas beda dari Raka
  p1: { model: 'wanitaTank', warna: { Shirt: '#e8d9c4', Pants: '#3d4a6a', Hair: '#3a2418', HairBase: '#3a2418', Skin: '#e0b48c' }, wajah: { alis: '#3a2418', iris: '#3a2416', bibir: '#c46a64' }, tinggi: 1.58 },
  // Bima (rekan kantor): rambut lurus panjang, kacamata, kemeja merah marun, lanyard — siluet beda dari Raka
  bima: { model: 'panjang', warna: { Shirt: '#6e2b3a', Pants: '#2a2e3a', Hair: '#141010', Skin: '#b88458' }, wajah: { alis: '#141010', iris: '#2a1a10' }, tinggi: 1.72, aksesori: ['kacamata', 'lanyard'] },
  // ---- figuran (orang latar): muncul otomatis di tempatnya; bentuk & pakaian beda-beda, tidak menyerupai Raka ----
  fHalte1: { model: 'wanitaAlt', warna: { Jacket: '#c9a227', LightJacket: '#f1e9d8', Pants: '#2e3440', Hair: '#1a1210', HairBase: '#1a1210', Skin: '#c99a70' }, wajah: { alis: '#1a1210', iris: '#2a1a10' }, tinggi: 1.6,
    figuran: { tempat: 'halte', st: { jalan: { dari: [-11, 2.7], ke: [9, 2.7], lama: 16, mulai: 3 }, eks: 'datar' } } },
  fHalte2: { model: 'casual', warna: { Shirt: '#3e5c76', Pants: '#7d6b57', Hair: '#120e0c', Skin: '#a8754c' }, wajah: { alis: '#120e0c', iris: '#2a1a10' }, tinggi: 1.74, aksesori: [['jam', '#444']],
    figuran: { tempat: 'halte', st: { jalan: { dari: [9, 3.2], ke: [-11, 3.2], lama: 18, mulai: 11 }, hp: true, tunduk: 0.25, eks: 'datar' } } },
  fJalan1: { model: 'wanitaGaun', warna: { Dress: '#7a9e7e', Shoes: '#f0ebe3', Hair: '#2a1a14', Skin: '#d6a77c' }, wajah: { alis: '#2a1a14', iris: '#2a1a10' }, tinggi: 1.58,
    figuran: { tempat: 'jalan', st: { jalan: { dari: [-14, 5.05], ke: [12, 5.05], lama: 20, mulai: 4 }, eks: 'datar' } } },
  fJalan2: { model: 'casual', warna: { Shirt: '#d9d4c7', Pants: '#33363d', Hair: '#1c1612', Skin: '#b5835a' }, wajah: { alis: '#1c1612', iris: '#2a1a10' }, tinggi: 1.7,
    figuran: { tempat: 'jalan', st: { jalan: { dari: [12, -4.4], ke: [-14, -4.4], lama: 22, mulai: 9 }, eks: 'datar' } } },
  // rekan kantor yang sedang bekerja di mejanya
  fKantor1: { model: 'wanitaTank', warna: { Shirt: '#6d8fb3', Pants: '#2e2e35', Hair: '#1a120e', HairBase: '#1a120e', Skin: '#d9ad86' }, wajah: { alis: '#1a120e', iris: '#2a1a10' }, tinggi: 1.6, aksesori: ['lanyard'],
    figuran: { tempat: 'kantor', st: { pos: [-2.0, -0.5, Math.PI], anim: 'Sitting', animT: 1.2, naik: 0.0, tunduk: 0.12, eks: 'datar' } } },
  fKantor2: { model: 'casual', warna: { Shirt: '#5b4a6e', Pants: '#3b3f46', Hair: '#0f0c0a', Skin: '#a06c46' }, wajah: { alis: '#0f0c0a', iris: '#2a1a10' }, tinggi: 1.72, aksesori: ['kacamata', 'lanyard'],
    figuran: { tempat: 'kantor', st: { pos: [1.8, 2.1, Math.PI], anim: 'Sitting', animT: 1.2, naik: 0.0, hp: true, tunduk: 0.3, eks: 'datar' } } },
  p2: { model: 'panjang', warna: { Shirt: '#7a8a50', Pants: '#4a4036', Hair: '#2a2420', Skin: '#b88a5c' }, wajah: { alis: '#2a2420', iris: '#3a2a1a' }, tinggi: 1.7, aksesori: [['jam', '#888']] },
};
const e = (t) => t * t * (3 - 2 * t), cl = (x) => Math.max(0, Math.min(1, x));
const C1 = 'Besok pukul 08.15, jangan naik bus yang biasa kamu naiki.';
const C2 = 'Aku tahu kamu mulai percaya.', C3 = 'Siapa kamu sebenarnya?', C4 = 'Aku adalah kamu. Sepuluh tahun dari sekarang.';
const C5 = 'Lucu sekali. Kalau memang kamu aku, apa yang sedang kupikirkan sekarang?';
const C6 = 'Kamu sedang melihat foto ibu di atas meja, dan kamu masih merasa bersalah karena kejadian tiga tahun lalu.';
const C7 = 'Besok pukul 19.30, jangan percaya kepada siapa pun yang datang ke rumahmu.', C8 = 'Kenapa? Apa yang akan terjadi?', C9 = 'Karena mereka akan mencarimu.';
const dia = (s, t = 0) => ({ d: 'dia', s, t }), aku = (s, t = 0) => ({ d: 'aku', s, t });
// ---- kamar (malam): Raka duduk di tepi kasur, main HP ----
const KM = { tempat: 'kamar' };
const KASUR = { pos: [-1.6, -0.1, 0], anim: 'Sitting', animT: 1.2, naik: 0.1, hp: true, hpTinggi: 0.0, tunduk: 0.35 };
const LEBAR_K = { kamera: ['bebas'], cam: [[-0.3, 1.4, 2.6], [-1.55, 0.9, -0.3], 38], cam2: [[-0.35, 1.38, 2.35], [-1.55, 0.9, -0.3], 38] };
const DEKAT_K = { kamera: ['dekat', 'raka', null, { jarak: 1.2, sisi: 0.2, naik: -0.03 }] };
// ---- halte (pagi) ----
const HL = { tempat: 'halte' };
const RK_H = [-0.6, -0.9, Math.PI];   // Raka di trotoar, menghadap jalan
const ORANG = { p1: { pos: [-2.4, -0.7, Math.PI + 0.3], eks: 'datar' }, p2: { pos: [-1.6, -0.3, Math.PI - 0.2], eks: 'datar' } };
const ORANG_HP = { p1: { ...ORANG.p1, hp: true, tunduk: 0.3, eks: 'kaget' }, p2: { ...ORANG.p2, hp: true, tunduk: 0.3, eks: 'takut' } };
const BUS = { busX: -1, busPintu: 1 };
const SISI_H = { kamera: ['bebas'], cam: [[5.4, 1.6, 0.7], [-1.8, 1.25, -1.1], 36], cam2: [[5.0, 1.6, 0.6], [-1.8, 1.25, -1.1], 36] };
// ---- ruang depan (malam, 19.30) ----
const RD = { tempat: 'ruangdepan' };
const RK_P = [0.55, -1.75, 2.94], TU_P = [0.9, -3.5, -0.2];
const BUKA = { pintu: -1.42 };
// ---- kantor (pagi/siang): meja Raka di (0,-1.2), kursi di (-0.1,-0.55); Bima berdiri di samping ----
const KT = { tempat: 'kantor', waktu: 'siang' };
const RK_DUDUK = { pos: [-0.1, -0.5, Math.PI], anim: 'Sitting', animT: 1.2, naik: 0.0 };
const RK_KT = [-0.25, 0.15, 1.95], BM_KT = [0.95, -0.25, -1.75];
// ---- jalan ----
const JL = { tempat: 'jalan', waktu: 'siang' };
export const SHOTS = [
  // ===== PENGAIT =====
  { id: 'H1', ...KM, lines: ['a1'], sisipan: 'chat07', chat: [dia(C4, 0.3)], pre: 0.5, post: 0.5 },
  // ===== PESAN PERTAMA =====
  { id: 'K1', ...KM, lines: ['a2'], ...LEBAR_K, pre: 0.3, post: 0.3, tokoh: { raka: { ...KASUR, eks: 'senang' } } },
  { id: 'K2', ...KM, lines: ['a3'], ...DEKAT_K, pre: 0.5, post: 0.2, tokoh: { raka: { ...KASUR, eks: 'senang' } }, kunci: { raka: [[0.35, { eks: 'curiga', tunduk: 0.25 }]] } },
  { id: 'K3', ...KM, lines: ['a4'], sisipan: 'chat07', chat: [dia(C1, 0.2)], pre: 0.6, post: 0.4 },
  { id: 'K4', ...KM, lines: ['a5'], ...DEKAT_K, pre: 0.2, post: 0.3, tokoh: { raka: { ...KASUR, eks: 'curiga', tunduk: 0.2 } } },
  { id: 'K5', ...KM, lines: ['a6'], ...LEBAR_K, pre: 0.2, post: 0.4, tokoh: { raka: { ...KASUR, eks: 'senang', aksi: [['menguap', 0.9]] } } },
  // ===== PAGI: HALTE =====
  { id: 'B1', ...HL, opsi: BUS, lines: ['a7'], ...SISI_H, pre: 0.2, post: 0.3,
    gerak: { raka: { dari: [-6.5, -0.9], ke: [-0.6, -0.9], t: [0, 2.4], anim: 'Run', linear: true } }, tokoh: { ...ORANG, raka: { pos: RK_H, eks: 'cemas' } } },
  { id: 'B2', ...HL, opsi: BUS, lines: ['a8'], ...SISI_H, pre: 0.2, post: 0.3, tokoh: { ...ORANG, raka: { pos: RK_H, eks: 'senang', tengok: 0.4 } } },
  { id: 'B3', ...HL, opsi: BUS, lines: ['a9'], kamera: ['dekat', 'raka'], pre: 0.2, post: 0.4, tokoh: { raka: { pos: RK_H, eks: 'senang', aksi: [['ambilHp', 0.5]] } }, kunci: { raka: [[0.4, { eks: 'cemas', tunduk: 0.2 }]] } },
  { id: 'B4', ...HL, lines: ['a10'], opsi: { busX: (t) => -1 + (t < 1.6 ? 0 : (t - 1.6) ** 2 * 4), busPintu: (t) => 1 - cl((t - 1.0) / 0.4) }, ...SISI_H, pre: 0.2, post: 1.2,
    gerak: { raka: { ke: [-0.8, -0.5], t: [0.2, 0.9], hadap: false } }, tokoh: { ...ORANG, raka: { pos: RK_H, eks: 'cemas' } } },
  { id: 'B5', ...HL, lines: ['a11'], kamera: ['bebas'], cam: [[0.4, 1.5, -2.6], [-1.2, 1.15, -0.4], 34], pre: 0.3, post: 0.2,
    tokoh: { ...ORANG_HP, raka: { pos: RK_H, eks: 'datar' } }, kunci: { raka: [[0.3, { hp: true, tunduk: 0.3, eks: 'cemas' }]] } },
  { id: 'B6', ...HL, lines: ['a12'], sisipan: 'berita07', pre: 0.3, post: 0.4 },
  { id: 'B7', ...HL, lines: ['a13'], kamera: ['dekat', 'raka'], pre: 0.2, post: 1.0, fx: ['zoom'], diam: true,
    tokoh: { raka: { pos: RK_H, eks: 'kaget', hp: true, tunduk: 0.15, gemetar: true } } },
  // ===== KANTOR: KABAR DARI BIMA =====
  { id: 'C1', ...KT, lines: ['a13a'], kamera: ['bebas'], cam: [[1.75, 1.5, 4.15], [0.3, 1.15, -0.1], 46], cam2: [[1.6, 1.5, 3.85], [0.3, 1.15, -0.1], 46], pre: 0.3, post: 0.3,
    gerak: { raka: { dari: [-2.6, 1.0], ke: [RK_KT[0], RK_KT[1]], t: [0, 2.2] } }, tokoh: { raka: { pos: RK_KT, eks: 'cemas' }, bima: { pos: BM_KT, eks: 'datar', hp: true, tunduk: 0.3 } },
    kunci: { bima: [[1.6, { tunduk: 0, eks: 'kaget' }]] } },
  { id: 'C2', ...KT, lines: ['a13b'], kamera: ['dekat', 'bima', null, { jarak: 1.25, sisi: 0.2 }], pre: 0.15, post: 0.25, tokoh: { raka: { pos: RK_KT, eks: 'cemas' }, bima: { pos: BM_KT, eks: 'kaget', hp: true, hpTinggi: 0.08 } } },
  { id: 'C3', ...KT, lines: ['a13c'], kamera: ['dekat', 'raka', null, { jarak: 1.1, sisi: -0.2 }], pre: 0.4, post: 0.4, fx: ['zoom'], tokoh: { raka: { pos: RK_KT, eks: 'kaget', tunduk: 0.1 }, bima: { pos: BM_KT, eks: 'kaget', hp: true } } },
  { id: 'C4', ...KT, lines: ['a13d'], kamera: ['ots', 'raka', 'bima', { sisi: 0.62, mundur: 0.7 }], pre: 0.15, post: 0.3, tokoh: { raka: { pos: RK_KT, eks: 'sedih' }, bima: { pos: BM_KT, eks: 'cemas', hp: true, aksi: [['garuk', 0.5]] } } },
  { id: 'C5', ...KT, lines: ['a13e'], kamera: ['dekat', 'raka', null, { jarak: 1.2, sisi: 0.3 }], pre: 0.2, post: 0.2,
    tokoh: { raka: { ...RK_DUDUK, eks: 'cemas', hp: true, tunduk: 0.35, hpTinggi: 0.05, aksi: [['telepon', 2.6]] } } },
  { id: 'C6', ...KT, lines: ['a13f'], sisipan: 'telepon07', tolak: 1.3, pre: 1.3, post: 0.5 },
  { id: 'C7', ...KT, lines: ['a13g'], kamera: ['dekat', 'raka', null, { jarak: 1.15, sisi: 0.15 }], dorong: 0.12, pre: 0.3, post: 0.8, tokoh: { raka: { ...RK_DUDUK, eks: 'curiga', hp: true, tunduk: 0.15 } } },
  // ===== MALAM BERIKUTNYA =====
  { id: 'M1', ...KM, lines: ['a14'], ...LEBAR_K, pre: 0.3, post: 0.2, tokoh: { raka: { ...KASUR, eks: 'cemas' } } },
  { id: 'M2', ...KM, lines: ['a15'], sisipan: 'chat07', chat: [dia(C1), dia(C2, 0.2)], pre: 0.5, post: 0.3 },
  { id: 'M3', ...KM, lines: ['a16'], sisipan: 'chat07', chat: [dia(C1), dia(C2), aku(C3, 0.1)], pre: 0.3, post: 0.4 },
  { id: 'M4', ...KM, lines: ['a17'], sisipan: 'chat07', chat: [dia(C2), aku(C3), dia(C4, 0.3)], pre: 0.6, post: 0.5 },
  { id: 'M5', ...KM, lines: ['a18'], ...DEKAT_K, pre: 0.2, post: 0.3, tokoh: { raka: { ...KASUR, eks: 'senang', tunduk: 0.2 } } },
  { id: 'M6', ...KM, lines: ['a19'], sisipan: 'chat07', chat: [dia(C4), aku(C5), dia(C6, 1.0)], pre: 0.2, post: 0.2 },
  { id: 'M7', ...KM, lines: ['a20'], sisipan: 'chat07', chat: [aku(C5), dia(C6)], pre: 0.2, post: 0.5 },
  { id: 'M8', ...KM, lines: ['a21'], kamera: ['dekat', 'raka', null, { jarak: 0.95, sisi: -0.25, naik: -0.03 }], pre: 0.2, post: 0.2, tokoh: { raka: { ...KASUR, eks: 'senang' } },
    kunci: { raka: [[0.6, { eks: 'datar' }], [1.2, { eks: 'sedih' }], [1.9, { tengok: 0.75, tunduk: 0.1 }]] } },
  { id: 'M9', ...KM, lines: ['a22'], kamera: ['bebas'], cam: [[1.35, 1.12, -1.35], [1.55, 0.95, -2.0], 30], cam2: [[1.42, 1.06, -1.6], [1.55, 0.95, -2.0], 30], dorong: 0, pre: 0.3, post: 0.8, tokoh: {} },
  { id: 'M10', ...HL, lines: ['a23'], kamera: ['bebas'], cam: [[0.4, 1.5, -2.6], [-1.2, 1.15, -0.4], 34], pre: 0.2, post: 0.2,
    tokoh: { ...ORANG, raka: { pos: RK_H, eks: 'curiga', hp: true, tunduk: 0.3 } } },
  // ===== HARI-HARI BERIKUTNYA: PESAN SELALU TEPAT =====
  { id: 'D1', ...JL, lines: ['a23a'], sisipan: 'chat07', chat: [dia('Bawa payung hari ini.', 0.2)], pre: 0.6, post: 0.3 },
  { id: 'D2', ...JL, lines: ['a23b'], kamera: ['bebas'], cam: [[0.3, 0.75, 6.0], [-0.8, 1.75, 4.2], 46], cam2: [[0.2, 0.8, 5.8], [-0.8, 1.9, 4.2], 46], pre: 0.2, post: 0.4,
    gerak: { raka: { dari: [-3.0, 4.3], ke: [-0.6, 4.3], t: [0, 1.9] } }, tokoh: { raka: { pos: [-0.6, 4.3, Math.PI / 2], eks: 'curiga', hp: true } }, kunci: { raka: [[2.0, { tunduk: -0.35, hp: false, eks: 'senang' }]] } },
  { id: 'D3', tempat: 'kantor', waktu: 'siang', opsi: { hujan: true }, lines: ['a23c'], kamera: ['bebas'], cam: [[1.3, 1.5, 0.4], [-0.3, 1.5, -4.0], 40], cam2: [[1.1, 1.5, 0.1], [-0.3, 1.5, -4.0], 40], pre: 0.4, post: 0.6, fx: ['kilat'], kilatT: 0.5,
    tokoh: { raka: { pos: [0.3, -2.9, Math.PI], eks: 'kaget' } } },
  { id: 'D4', ...JL, lines: ['a23d'], sisipan: 'chat07', chat: [dia('Bawa payung hari ini.'), dia('Jangan lewat jalan biasa.', 0.2)], pre: 0.6, post: 0.3 },
  { id: 'D5', ...JL, tembus: true, opsi: { sore: true, macet: true }, lines: ['a23e'], kamera: ['bebas'], cam: [[0.8, 2.2, 6.4], [-2.7, 1.1, 2.6], 50], cam2: [[0.6, 2.1, 6.1], [-2.7, 1.1, 2.6], 50], pre: 0.2, post: 0.4,
    tokoh: { raka: { pos: [-1.8, 4.2, -2.3], eks: 'kaget' } } },
  { id: 'D6', ...JL, opsi: { sore: true, macet: true }, lines: ['a23f'], kamera: ['dekat', 'raka', null, { jarak: 1.2, sisi: 0.2 }], dorong: 0.14, pre: 0.3, post: 0.8, diam: true,
    tokoh: { raka: { pos: [-1.8, 4.2, -2.3], eks: 'takut', hp: true, tunduk: 0.1 } } },
  { id: 'M11', ...KM, lines: ['a24'], ...LEBAR_K, pre: 0.3, post: 0.2, tokoh: { raka: { ...KASUR, eks: 'cemas' } } },
  { id: 'M12', ...KM, lines: ['a25'], sisipan: 'chat07', chat: [dia(C7, 0.2)], pre: 0.6, post: 0.4 },
  { id: 'M13', ...KM, lines: ['a26'], sisipan: 'chat07', chat: [dia(C7), aku(C8, 0.1)], pre: 0.2, post: 0.3 },
  { id: 'M14', ...KM, lines: ['a27'], sisipan: 'chat07', chat: [dia(C7), aku(C8), dia(C9, 0.3)], pre: 0.6, post: 0.4 },
  { id: 'M15', ...KM, lines: ['a28'], ...DEKAT_K, pre: 0.2, post: 0.5, opsi: { redup: 0.7 }, tokoh: { raka: { ...KASUR, eks: 'takut', gemetar: true } } },
  // ===== BESOKNYA: BERSIAP =====
  { id: 'E1', ...RD, opsi: { intip: false, kunciPintu: true, jam: [19, 21] }, lines: ['a28a'], kamera: ['bebas'], cam: [[1.9, 1.55, 1.6], [-0.3, 1.3, -2.5], 52], pre: 0.2, post: 0.5,
    gerak: { raka: { dari: [0.75, -2.45], ke: [-1.45, -2.55], t: [1.6, 3.6] } }, tokoh: { raka: { pos: [0.75, -2.45, Math.PI], eks: 'cemas' } }, kunci: { raka: [[3.7, { pos: [-1.45, -2.55, Math.PI] }]] } },
  { id: 'E2', ...RD, tembus: true, opsi: { jam: (t) => [19, 29 + Math.min(1, Math.max(0, t - 2.6)) * 0.98] }, lines: ['a28b'], kamera: ['bebas'], cam: [[2.3, 2.0, -1.55], [2.3, 2.1, -3.13], 34], cam2: [[2.3, 2.05, -1.85], [2.3, 2.1, -3.13], 34], dorong: 0, pre: 0.3, post: 1.0, tokoh: {} },
  // ===== 19.30: KETUKAN =====
  { id: 'R1', ...RD, lines: ['a29'], kamera: ['bebas'], cam: [[-0.6, 1.5, 1.9], [0.2, 1.2, -1.6], 36], pre: 0.4, post: 0.6,
    tokoh: { raka: { pos: [-0.2, -0.6, 0.3], eks: 'cemas' } }, kunci: { raka: [[2.5, { eks: 'kaget', tengok: 0.7 }]] } },
  { id: 'R2', ...RD, opsi: { intip: true }, lines: ['a30'], kamera: ['bebas'], cam: [[-1.45, 1.6, -5.4], [-1.6, 1.55, -2.9], 30], cam2: [[-1.5, 1.6, -5.0], [-1.6, 1.55, -2.9], 30], pre: 0.2, post: 0.2,
    tokoh: { raka: { pos: [-1.6, -2.72, Math.PI], eks: 'takut', tunduk: -0.05 } } },
  { id: 'R3', ...RD, opsi: { intip: true }, lines: ['a31'], kamera: ['bebas'], cam: [[-1.55, 1.62, -2.75], [-1.2, 1.35, -4.6], 34], cam2: [[-1.55, 1.62, -2.85], [-1.2, 1.35, -4.6], 30], pre: 0.3, post: 0.2,
    tokoh: { tua: { pos: [-1.2, -4.6, 0.15], eks: 'sedih', tunduk: 0.45 } } },
  { id: 'R4', ...RD, opsi: { intip: true }, lines: ['a32', 'a33'], kamera: ['dekat', 'tua', null, { jarak: 1.3, naik: 0.05 }], pre: 0.3, post: 0.5, diam: true,
    tokoh: { tua: { pos: [-1.2, -4.6, 0.15], eks: 'sedih', tunduk: 0.45 } }, kunci: { tua: [[1.0, { tunduk: 0.2 }], [1.3, { tunduk: 0, lihat: [0, 0.1] }]] } },
  // ===== PINTU DIBUKA =====
  { id: 'R5', ...RD, tembus: true, lines: ['a34'], opsi: { pintu: (t) => -1.42 * e(cl(t / 1.4)) }, kamera: ['bebas'], cam: [[1.6, 1.6, -0.3], [0.85, 1.35, -3.5], 40], cam2: [[1.45, 1.58, -0.95], [0.85, 1.35, -3.5], 40], pre: 0.6, post: 0.3,
    tokoh: { raka: { pos: RK_P, eks: 'takut' }, tua: { pos: TU_P, eks: 'sedih' } } },
  { id: 'R6', ...RD, lines: ['a35'], opsi: BUKA, kamera: ['dekat', 'tua'], pre: 0.2, post: 0.3, tokoh: { raka: { pos: RK_P, eks: 'takut' }, tua: { pos: TU_P, eks: 'sedih' } } },
  { id: 'R7', ...RD, lines: ['a36'], opsi: BUKA, kamera: ['ots', 'tua', 'raka', { sisi: -0.3 }], pre: 0.2, post: 0.3,
    gerak: { raka: { dari: [0.55, -1.75], ke: [0.45, -1.35], t: [0, 0.9], hadap: false } }, tokoh: { raka: { pos: RK_P, eks: 'takut' }, tua: { pos: TU_P, eks: 'sedih' } } },
  { id: 'R8', ...RD, lines: ['a37'], opsi: BUKA, kamera: ['sedang', 'tua', null, { jarak: 1.8 }], pre: 0.2, post: 0.3,
    tokoh: { raka: { pos: [0.45, -1.35, 2.94], eks: 'takut' }, tua: { pos: TU_P, eks: 'cemas', tangan: 'buka' } } },
  { id: 'R9', ...RD, lines: ['a38'], opsi: BUKA, kamera: ['ots', 'tua', 'raka', { sisi: -0.25, fov: 26 }], pre: 0.2, post: 0.4, tokoh: { raka: { pos: [0.45, -1.35, 2.94], eks: 'curiga' }, tua: { pos: TU_P, eks: 'sedih' } } },
  { id: 'R10', ...RD, lines: ['a39'], opsi: BUKA, kamera: ['dekat', 'tua'], pre: 0.2, post: 0.4, tokoh: { raka: { pos: [0.45, -1.35, 2.94] }, tua: { pos: TU_P, eks: 'sedih', tunduk: 0.35 } },
    kunci: { tua: [[2.2, { tunduk: 0 }]] } },
  { id: 'R11', ...RD, lines: ['a40'], opsi: BUKA, kamera: ['dekat', 'tua', null, { jarak: 1.05 }], pre: 0.4, post: 1.2, fx: ['zoom'], tokoh: { raka: { pos: [0.45, -1.35, 2.94] }, tua: { pos: TU_P, eks: 'curiga' } } },
  { id: 'R12', ...RD, lines: ['a41'], sisipan: 'lanjut', part: 'PART 2', pre: 0.2, post: 1.0 },
];
// efek suara per shot (dibaca rakit.py), sama dengan versi 2D
const SFX = { K5: [['menguap', 0.95]],"C1": [["pintukantor", 0.1]], "C5": [["ketik", 0.8]], "C6": [["dering", 0.05], ["gagal", 1.3]], "C7": [["tegang", 0.4]], "D1": [["ting", 0.2]], "D3": [["petir", 0.45]], "D4": [["ting", 0.2]], "D5": [["klakson", 0.5], ["klakson2", 1.6]], "D6": [["dum", 0.2]], "E1": [["kunci", 0.4], ["gorden", 3.7]], "E2": [["jarum", 0.3]], "H1": [["ting", 0.3], ["dum", 0.5]], "K2": [["ting", 0.2]], "B1": [["jalan", 0], ["langkah", 0.1]], "B3": [['kain', 0.5], ["tegang", 0]], "B4": [["pintubus", 1], ["buspergi", 1.5]], "B5": [["ting", 0.2]], "B6": [["dum", 0.3], ["sirene", 0]], "M1": [["ting", 1.2]], "M3": [["ketik", 0]], "M4": [["dum", 0.3]], "M6": [["getar", 0.9]], "M7": [["tegang", 0.3]], "M9": [["kilau", 0.2]], "M11": [["ting", 1.3]], "M12": [["tegang", 0.2]], "M13": [["ketik", 0]], "M14": [["dum", 0.3]], "R1": [["ketuk", 2.4], ["ruang", 0]], "R4": [["jantung", 1]], "R5": [["pintu", 0.1]], "R11": [["dum", 0.2], ["gemuruh", 0.1]]};
for (const s of SHOTS) if (SFX[s.id]) s.sfx = SFX[s.id];

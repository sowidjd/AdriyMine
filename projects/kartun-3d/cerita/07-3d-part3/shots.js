// PART 3 episode 07 — GAYA 3D PENUH (film3d.js). Kamar (malam) → laboratorium tua.
// Mengikuti kerangka Adegan 7–9 pemilik. Kalimat yang ditulis dari poin kerangka: lihat NASKAH.md.
import { CAST3D as C1 } from '../07-3d-part1/shots.js';
export const SET = { mode: '3d' };
export const CAST3D = {
  raka: C1.raka, tua: C1.tua,
  // diri Raka yang kedua (tampil di layar mesin): rambut beruban, kemeja merah tua, tanpa jas
  kedua: { model: 'panjang', warna: { Shirt: '#6a2a2a', Pants: '#2a2a30', Hair: '#8a847c', Skin: '#c09060', Socks: '#222' }, wajah: { alis: '#7a746c', iris: '#4a3a2a', tua: true } },
  rekam: C1.raka,   // Raka di rekaman (tampil di layar mesin)
};
const dia = (s, t = 0) => ({ d: 'dia', s, t });
const KASUR = { pos: [-1.6, -0.1, 0], anim: 'Sitting', animT: 1.2, naik: 0.1, hp: true, hpTinggi: 0.0, tunduk: 0.35 };
const LEBAR_K = { kamera: ['bebas'], cam: [[-0.3, 1.4, 2.6], [-1.55, 0.9, -0.3], 38], cam2: [[-0.35, 1.38, 2.35], [-1.55, 0.9, -0.3], 38] };
const LAB = { tempat: 'lab' };
const RK = [0, -0.6, Math.PI];
const JAUH = { kedua: { pos: [30, 30, 0], eks: 'datar' } }, JAUH_R = { rekam: { pos: [40, 30, 0], eks: 'datar' } };
const LAYAR_K = { opsi: { mesin: 1, layar: 'wajah' }, layarTokoh: 'kedua' };
const LAYAR_R = { opsi: { mesin: 2, layar: 'wajah', semuaLayar: 1 }, layarTokoh: 'rekam' };
const DEKAT_LAYAR = { kamera: ['bebas'], cam: [[0, 1.85, -1.45], [0, 1.85, -3.2], 40], cam2: [[0, 1.85, -1.6], [0, 1.85, -3.2], 40] };
const BALIK = { kamera: ['bebas'], cam: [[0.3, 1.78, 1.1], [-0.05, 1.7, -3.2], 38], cam2: [[0.28, 1.78, 0.85], [-0.05, 1.7, -3.2], 36] };
export const SHOTS = [
  // ===== PENGAIT =====
  { id: 'Q1', tempat: 'kamar', lines: ['c1'], ...LEBAR_K, pre: 0.4, post: 0.3, tokoh: { raka: { ...KASUR, eks: 'cemas' } } },
  { id: 'Q2', tempat: 'kamar', lines: ['c2'], kamera: ['dekat', 'raka', null, { jarak: 1.2, sisi: 0.2, naik: -0.03 }], pre: 0.2, post: 0.2, tokoh: { raka: { ...KASUR, eks: 'cemas', tunduk: 0.2 } } },
  { id: 'Q3', tempat: 'kamar', lines: ['c3'], sisipan: 'chat07', chat: [dia('Datanglah ke lokasi ini.', 0.3)], pre: 0.6, post: 0.5 },
  // ===== LABORATORIUM =====
  { id: 'Q4', ...LAB, opsi: { mesin: 0 }, lines: ['c4'], kamera: ['bebas'], cam: [[1.9, 1.6, 2.8], [0, 1.2, -1.5], 40], cam2: [[1.7, 1.6, 2.4], [0, 1.2, -1.5], 40], pre: 0.3, post: 0.3,
    gerak: { raka: { dari: [0.9, 2.6], ke: [RK[0], RK[1]], t: [0, 2.6], anim: 'Walk' } }, tokoh: { raka: { pos: RK, eks: 'cemas' } } },
  { id: 'Q5', ...LAB, opsi: { mesin: 0 }, lines: ['c5'], kamera: ['bebas'], cam: [[0.5, 1.7, 1.2], [0, 1.6, -3.2], 42], cam2: [[0.45, 1.7, 0.7], [0, 1.65, -3.2], 38], pre: 0.2, post: 0.4, tokoh: { raka: { pos: RK, eks: 'kaget' } } },
  { id: 'Q6', ...LAB, opsi: { mesin: 0 }, lines: ['c6'], kamera: ['bebas'], cam: [[-1.1, 1.65, 1.6], [-4.9, 1.7, -0.6], 44], cam2: [[-1.3, 1.65, 1.3], [-4.9, 1.7, -0.6], 42], pre: 0.2, post: 0.3, tokoh: { raka: { pos: [-3.1, 0.3, -Math.PI / 2], eks: 'kaget' } } },
  { id: 'Q7', ...LAB, opsi: { mesin: 0 }, lines: ['c7'], kamera: ['dekat', 'raka'], pre: 0.2, post: 0.3, tokoh: { raka: { pos: [-3.1, 0.3, -Math.PI / 2], eks: 'cemas', tengok: 0.3 } } },
  { id: 'Q8', ...LAB, opsi: { mesin: 0 }, lines: ['c8'], kamera: ['bebas'], cam: [[1.8, 2.2, 2.6], [0, 1.5, -3.2], 40], cam2: [[1.5, 2.1, 1.9], [0, 1.55, -3.2], 38], pre: 0.2, post: 0.5, tokoh: { raka: { pos: RK, eks: 'cemas' } } },
  // ===== DIRI YANG KEDUA =====
  { id: 'Q9', ...LAB, opsi: { mesin: 1, layar: (t) => (t % 0.8 < 0.4 ? '_' : ' ') }, lines: ['c9'], ...BALIK, pre: 0.2, post: 0.3, tokoh: { raka: { pos: RK, eks: 'kaget' } } },
  { id: 'Q10', ...LAB, ...LAYAR_K, lines: ['c10'], ...BALIK, pre: 0.3, post: 0.3, tokoh: { ...JAUH, raka: { pos: RK, eks: 'kaget' } } },
  { id: 'Q11', ...LAB, ...LAYAR_K, lines: ['c11'], ...DEKAT_LAYAR, pre: 0.2, post: 0.3, tokoh: { ...JAUH, raka: { pos: RK } } },
  { id: 'Q12', ...LAB, ...LAYAR_K, lines: ['c12'], ...BALIK, pre: 0.2, post: 0.3, tokoh: { ...JAUH, raka: { pos: RK, eks: 'cemas' } } },
  { id: 'Q13', ...LAB, ...LAYAR_K, lines: ['c13'], ...DEKAT_LAYAR, pre: 0.2, post: 0.3, tokoh: { kedua: { ...JAUH.kedua, eks: 'curiga' }, raka: { pos: RK } } },
  { id: 'Q14', ...LAB, ...LAYAR_K, lines: ['c14'], ...DEKAT_LAYAR, fx: ['zoom'], pre: 0.2, post: 0.5, tokoh: { kedua: { ...JAUH.kedua, eks: 'curiga' }, raka: { pos: RK } } },
  { id: 'Q15', ...LAB, ...LAYAR_K, lines: ['c15'], kamera: ['dekat', 'raka'], pre: 0.2, post: 0.2, tokoh: { ...JAUH, raka: { pos: RK, eks: 'cemas', tunduk: 0.15 } } },
  { id: 'Q16', tempat: 'ruangdepan', opsi: { pintu: -1.42 }, lines: ['c16'], kamera: ['dekat', 'tua', null, { jarak: 1.05 }], fx: ['kenangan'], pre: 0.3, post: 0.4,
    tokoh: { raka: { pos: [0.45, -1.35, 2.94] }, tua: { pos: [0.9, -3.5, -0.2], eks: 'curiga' } } },
  { id: 'Q17', ...LAB, ...LAYAR_K, lines: ['c17'], kamera: ['bebas'], cam: [[2.4, 1.6, 0.6], [-0.2, 1.55, -2.3], 36], pre: 0.2, post: 0.3, tokoh: { ...JAUH, raka: { pos: RK, eks: 'cemas' } } },
  { id: 'Q18', ...LAB, ...LAYAR_K, lines: ['c18'], kamera: ['dekat', 'raka'], pre: 0.2, post: 0.6, tokoh: { ...JAUH, raka: { pos: RK, eks: 'cemas' } }, kunci: { raka: [[1.6, { eks: 'curiga' }]] } },
  // ===== MESIN DINYALAKAN =====
  { id: 'Q19', ...LAB, opsi: { mesin: (t) => (t < 1.8 ? 1 : 2) }, lines: ['c19'], kamera: ['bebas'], cam: [[2.0, 1.6, 0.9], [0.4, 1.3, -2.4], 36], fx: ['kilat'], kilatT: 1.9, pre: 0.3, post: 0.5,
    tokoh: { raka: { pos: [0.9, -2.2, Math.PI - 0.6], eks: 'curiga' } }, kunci: { raka: [[0.9, { tunjuk: [1.9, 1.2, -2.85] }], [1.9, { eks: 'kaget' }]] } },
  { id: 'Q20', ...LAB, opsi: { mesin: 2, semuaLayar: (t) => Math.min(1, t / 1.5), layar: (t) => ['2016', '2021', '2026', '2031', '2036'][Math.floor(t * 3) % 5], layarBesar: 150 }, lines: ['c20'], kamera: ['bebas'], cam: [[1.9, 2.0, 2.8], [-0.8, 1.6, -2.4], 42], cam2: [[1.7, 2.0, 2.4], [-0.8, 1.6, -2.4], 40], fx: ['kilat'], kilatT: 0.1, pre: 0.3, post: 0.4,
    tokoh: { raka: { pos: [0.9, -2.2, Math.PI - 0.3], eks: 'kaget' } } },
  { id: 'Q21', ...LAB, ...LAYAR_R, lines: ['c21'], ...BALIK, pre: 0.2, post: 0.3, tokoh: { ...JAUH_R, raka: { pos: RK, eks: 'kaget' } } },
  { id: 'Q22', ...LAB, ...LAYAR_R, lines: ['c22'], ...DEKAT_LAYAR, pre: 0.2, post: 0.3, tokoh: { ...JAUH_R } },
  { id: 'Q23', ...LAB, ...LAYAR_R, suaraDari: { rekam: 'raka' }, lines: ['c23'], ...DEKAT_LAYAR, pre: 0.3, post: 0.6, tokoh: { rekam: { ...JAUH_R.rekam, eks: 'senang' } } },
  { id: 'Q24', ...LAB, ...LAYAR_R, lines: ['c24'], kamera: ['dekat', 'raka'], diam: true, fx: ['zoom'], pre: 0.3, post: 0.9, tokoh: { ...JAUH_R, raka: { pos: RK, eks: 'kaget' } } },
  { id: 'Q25', ...LAB, opsi: { mesin: 2, semuaLayar: 1, layar: '07.12.2026', layarBesar: 110, layarKedip: true }, lines: ['c25'], kamera: ['bebas'], cam: [[0, 1.85, 1.2], [0, 1.85, -3.2], 36], cam2: [[0, 1.85, 0.2], [0, 1.85, -3.2], 36], pre: 0.2, post: 0.4, tokoh: {} },
  { id: 'Q26', ...LAB, opsi: { mesin: 2, semuaLayar: 1, layar: '07.12.2026', layarBesar: 110 }, lines: ['c26'], kamera: ['dekat', 'raka', null, { jarak: 1.0 }], fx: ['zoom'], pre: 0.3, post: 1.4, tokoh: { raka: { pos: RK, eks: 'takut' } } },
  { id: 'Q27', ...LAB, lines: ['c27'], sisipan: 'lanjut', part: 'TAMAT', pre: 0.2, post: 1.2 },
];
const SFX = { Q1: [['dum', 0.3]], Q2: [['ting', 0.3]], Q3: [['ting', 0.3]], Q4: [['langkah', 0.1], ['dengungmesin', 0]], Q5: [['tegang', 0.2]], Q6: [['statis', 0]], Q8: [['gemuruh', 0]], Q9: [['layar', 0.1]], Q10: [['glitch', 0.2]],
  Q14: [['dum', 0.3]], Q16: [['kilau', 0]], Q18: [['jantung', 1.5]], Q19: [['mesin', 1.2], ['dum', 1.9]], Q20: [['dengungmesin', 0], ['kilau', 0.2]], Q21: [['glitch', 0.1]], Q24: [['jantung', 0.3]], Q25: [['tegang', 0.1]], Q26: [['dum', 0.4], ['gemuruh', 0.3]] };
for (const s of SHOTS) if (SFX[s.id]) s.sfx = SFX[s.id];

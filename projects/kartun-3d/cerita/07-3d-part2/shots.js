// PART 2 episode 07 — GAYA 3D PENUH (film3d.js). Lanjutan langsung Part 1: malam 19.30, di pintu depan.
// Mengikuti Adegan 5–6 pemilik. Kalimat b3–b7, b18, b25 ditulis dari poin kerangka pemilik (lihat NASKAH.md).
import { CAST3D as C1 } from '../07-3d-part1/shots.js';
export const SET = { mode: '3d' };
export const CAST3D = { raka: C1.raka, tua: C1.tua };
const e = (t) => t * t * (3 - 2 * t), cl = (x) => Math.max(0, Math.min(1, x));
const dia = (s, t = 0) => ({ d: 'dia', s, t }), aku = (s, t = 0) => ({ d: 'aku', s, t });
const P1 = 'Jangan percaya dia.', P2 = 'Bagus. Sekarang kamu sudah tidak bersama dia.', P3 = 'Siapa kamu?', P4 = 'Aku adalah kamu. Sepuluh tahun dari sekarang.', P5 = 'Tapi kali ini, aku adalah masa depan yang berbeda.';
const RD = { tempat: 'ruangdepan', opsi: { pintu: -1.42 } };
const RK = [0.45, -1.35, 2.94], RK2 = [0.3, -0.55, 2.94], TU = [0.9, -3.5, -0.2];
const DUA = (r = {}, t = {}) => ({ raka: { pos: RK, eks: 'cemas', ...r }, tua: { pos: TU, eks: 'sedih', ...t } });
const OTS_R = ['ots', 'tua', 'raka', { sisi: -0.3 }];   // dari balik bahu tua ke Raka
const OTS_T = ['ots', 'raka', 'tua'];                   // dari balik bahu Raka ke tua
const LEBAR = { kamera: ['bebas'], cam: [[0.15, 1.55, 1.7], [0.75, 1.35, -3.0], 36], cam2: [[0.18, 1.55, 1.4], [0.75, 1.35, -3.0], 36] };
const KEDIP = { pintu: -1.42, kedip: true };
const GLITCH = (t) => (Math.sin(t * 9) > 0.2 || Math.sin(t * 23) > 0.7 ? 1 : 0.25);
export const SHOTS = [
  // ===== PENGAIT: ringkasan =====
  { id: 'P1', ...RD, lines: ['b1'], kamera: ['bebas'], cam: [[1.45, 1.58, -0.95], [0.85, 1.35, -3.5], 40], cam2: [[1.4, 1.58, -1.2], [0.85, 1.4, -3.5], 36], pre: 0.4, post: 0.2, tokoh: DUA({ eks: 'takut' }) },
  { id: 'P2', ...RD, lines: ['b2'], kamera: ['dekat', 'tua'], pre: 0.2, post: 0.5, fx: ['zoom'], tokoh: DUA({}, { eks: 'sedih', tunduk: 0.1 }) },
  // ===== PENJELASAN =====
  { id: 'P3', ...RD, lines: ['b3'], kamera: OTS_R, pre: 0.3, post: 0.3, tokoh: DUA({ eks: 'cemas' }) },
  { id: 'P4', ...RD, lines: ['b4'], kamera: ['dekat', 'tua'], pre: 0.2, post: 0.3, tokoh: DUA({}, { eks: 'sedih' }) },
  { id: 'P5', ...RD, lines: ['b5'], kamera: OTS_T, pre: 0.2, post: 0.3, tokoh: DUA({}, { eks: 'datar' }) },
  { id: 'P6', ...RD, lines: ['b6'], kamera: ['dekat', 'tua'], pre: 0.2, post: 0.3, tokoh: DUA({}, { eks: 'sedih', tunduk: 0.15 }) },
  { id: 'P7', ...RD, lines: ['b7'], kamera: ['sedang', 'tua', null, { jarak: 1.9 }], pre: 0.2, post: 0.4, tokoh: DUA({}, { eks: 'cemas', tangan: 'buka' }) },
  // ===== REKAMAN DI HP =====
  { id: 'P8', ...RD, lines: ['b8'], kamera: OTS_T, pre: 0.2, post: 0.3, tokoh: DUA({}, { eks: 'sedih' }), kunci: { tua: [[0.6, { hp: true, hpTinggi: 0.08, tunduk: 0.25 }]] } },
  { id: 'P9', tempat: 'lab', opsi: { mesin: 1, layar: '07.12.2036', layarBesar: 130 }, lines: ['b9', 'b10'], fx: ['rekaman'], kamera: ['bebas'], cam: [[0.9, 1.9, 1.8], [-0.1, 1.5, -3.2], 40], cam2: [[0.8, 1.85, 1.3], [-0.1, 1.6, -3.2], 36], pre: 0.3, post: 0.4,
    tokoh: { raka: { pos: [-0.2, -0.9, Math.PI], eks: 'datar' } } },
  { id: 'P10', ...RD, lines: ['b11'], kamera: ['dekat', 'raka', null, { sisi: -0.25 }], pre: 0.2, post: 0.2, tokoh: DUA({ eks: 'kaget' }, { hp: true, hpTinggi: 0.08 }) },
  { id: 'P11', ...RD, lines: ['b12'], kamera: OTS_T, pre: 0.2, post: 0.3, tokoh: DUA({}, { eks: 'sedih' }) },
  { id: 'P12', ...RD, lines: ['b13'], kamera: OTS_R, pre: 0.2, post: 0.3, tokoh: DUA({ eks: 'curiga' }) },
  { id: 'P13', ...RD, lines: ['b14'], kamera: ['dekat', 'tua', null, { jarak: 1.0 }], pre: 0.2, post: 0.6, tokoh: DUA({}, { eks: 'sedih', lihat: [0, 0.05] }) },
  { id: 'P14', ...RD, lines: ['b15'], kamera: ['dekat', 'tua'], pre: 0.1, post: 0.4, tokoh: DUA({}, { eks: 'sedih', tunduk: 0.15 }) },
  { id: 'P15', ...RD, lines: ['b16'], kamera: ['dekat', 'raka', null, { sisi: -0.25 }], pre: 0.2, post: 0.3, tokoh: DUA({ eks: 'cemas' }) },
  { id: 'P16', ...RD, lines: ['b17'], kamera: ['sedang', 'tua', null, { jarak: 1.9 }], pre: 0.2, post: 0.4, tokoh: DUA({}, { eks: 'sedih' }) },
  { id: 'P17', ...RD, lines: ['b18'], kamera: ['dekat', 'tua', null, { jarak: 1.0 }], pre: 0.3, post: 0.8, fx: ['zoom'], tokoh: DUA({}, { eks: 'curiga' }) },
  // ===== PESAN MASUK =====
  { id: 'P18', ...RD, lines: ['b19'], kamera: ['sedang', 'raka', null, { sisi: -0.3 }], pre: 0.2, post: 0.3, tokoh: DUA({ eks: 'kaget', hp: true, tunduk: 0.3, gemetar: true }) },
  { id: 'P19', ...RD, lines: ['b20'], sisipan: 'chat07', chat: [dia(P1, 0.3)], pre: 0.6, post: 0.6 },
  { id: 'P20', ...RD, lines: ['b21'], kamera: ['dekat', 'raka', null, { sisi: -0.25 }], pre: 0.2, post: 0.3, tokoh: DUA({ eks: 'curiga', hp: true, tunduk: 0.35 }), kunci: { raka: [[1.0, { tunduk: 0.15 }], [1.6, { tunduk: 0 }]] } },
  { id: 'P21', ...RD, lines: ['b22'], kamera: OTS_R, pre: 0.2, post: 0.3, tokoh: DUA({ eks: 'curiga', hp: true }) },
  { id: 'P22', ...RD, lines: ['b23'], kamera: ['dekat', 'tua'], pre: 0.2, post: 0.2, fx: ['zoom'], tokoh: DUA({ hp: true }, { eks: 'kaget' }) },
  { id: 'P23', ...RD, lines: ['b24'], kamera: ['sedang', 'tua', null, { jarak: 1.9 }], pre: 0.1, post: 0.3, fx: ['goyang'], tokoh: DUA({ hp: true }, { eks: 'takut', tangan: 'buka' }) },
  { id: 'P24', ...RD, lines: ['b25'], kamera: ['dekat', 'raka', null, { sisi: -0.25 }], pre: 0.2, post: 0.5, tokoh: DUA({ eks: 'curiga', hp: true }) },
  // ===== LAMPU BERKEDIP, DIA MENGHILANG =====
  { id: 'P25', tempat: 'ruangdepan', opsi: KEDIP, lines: ['b26'], ...LEBAR, pre: 0.3, post: 0.3, tokoh: DUA({ eks: 'kaget', hp: true, tengok: 0.5 }, { eks: 'kaget' }) },
  { id: 'P26', tempat: 'ruangdepan', opsi: KEDIP, lines: ['b27'], kamera: ['sedang', 'tua', null, { jarak: 2.0 }], fx: ['glitch'], pre: 0.2, post: 0.3, tokoh: DUA({ hp: true }, { eks: 'takut', alpha: GLITCH }) },
  { id: 'P27', tempat: 'ruangdepan', opsi: KEDIP, lines: ['b28'], ...LEBAR, pre: 0.2, post: 0.3,
    gerak: { raka: { dari: [RK[0], RK[1]], ke: [RK2[0], RK2[1]], t: [0.2, 1.4], hadap: false } }, tokoh: DUA({ eks: 'takut', hp: true }, { eks: 'takut', alpha: GLITCH }) },
  { id: 'P28', tempat: 'ruangdepan', opsi: KEDIP, lines: ['b29'], kamera: ['dekat', 'tua', null, { jarak: 1.1 }], fx: ['glitch'], glitch: (t) => (Math.sin(t * 5) > 0.3 ? 0.8 : 0.2), pre: 0.1, post: 0.2,
    tokoh: { raka: { pos: RK2, hp: true }, tua: { pos: TU, eks: 'takut' } } },
  { id: 'P29', tempat: 'ruangdepan', opsi: KEDIP, lines: ['b30'], kamera: ['dekat', 'raka', null, { sisi: -0.25 }], pre: 0.1, post: 0.3, tokoh: { raka: { pos: RK2, eks: 'takut', hp: true }, tua: { pos: TU } } },
  { id: 'P30', tempat: 'ruangdepan', opsi: KEDIP, lines: ['b31'], ...LEBAR, fx: ['glitch'], glitch: (t) => (t > 1.0 && t < 2.2 ? 1 : 0), pre: 0.3, post: 0.8,
    tokoh: { raka: { pos: RK2, eks: 'takut', hp: true }, tua: { pos: TU, eks: 'sedih', alpha: (t) => (t < 1.0 ? 1 : t > 2.2 ? 0 : (Math.sin(t * 30) > 0 ? 0.7 : 0.2) * (1 - (t - 1.0) / 1.2)) } } },
  { id: 'P31', ...RD, lines: ['b32'], ...LEBAR, opsi: { pintu: -1.42, redup: 0.85 }, pre: 0.4, post: 0.4, tokoh: { raka: { pos: RK2, eks: 'takut', hp: true, tunduk: 0.2 } } },
  { id: 'P32', ...RD, lines: ['b33'], kamera: ['dekat', 'raka', null, { sisi: -0.25 }], pre: 0.2, post: 0.2, tokoh: { raka: { pos: RK2, eks: 'cemas', hp: true, tunduk: 0.3 } } },
  { id: 'P33', ...RD, lines: ['b34'], sisipan: 'chat07', chat: [dia(P1), dia(P2, 0.3)], pre: 0.6, post: 0.4 },
  { id: 'P34', ...RD, lines: ['b35'], kamera: ['sedang', 'raka', null, { sisi: -0.3 }], pre: 0.2, post: 0.2, tokoh: { raka: { pos: RK2, eks: 'takut', hp: true, tunduk: 0.3, gemetar: true } } },
  { id: 'P35', ...RD, lines: ['b36'], sisipan: 'chat07', chat: [dia(P1), dia(P2), aku(P3, 0.1)], pre: 0.2, post: 0.3 },
  { id: 'P36', ...RD, lines: ['b37'], sisipan: 'chat07', chat: [dia(P2), aku(P3), dia(P4, 0.3)], pre: 0.6, post: 0.4 },
  { id: 'P37', ...RD, lines: ['b38'], kamera: ['dekat', 'raka', null, { sisi: -0.25 }], pre: 0.2, post: 0.2, tokoh: { raka: { pos: RK2, eks: 'takut', hp: true, tunduk: 0.3 } } },
  { id: 'P38', ...RD, lines: ['b39'], sisipan: 'chat07', chat: [aku(P3), dia(P4), dia(P5, 0.4)], pre: 0.7, post: 1.0 },
  { id: 'P39', ...RD, lines: ['b40'], sisipan: 'lanjut', part: 'PART 3', pre: 0.2, post: 1.0 },
];
const SFX = { P1: [['ruang', 0]], P2: [['dum', 0.2]], P8: [['ketik', 0.6]], P9: [['gemuruh', 0]], P10: [['tegang', 0]], P17: [['dum', 0.3]], P18: [['getar', 0.1]], P19: [['ting', 0.3]],
  P22: [['tegang', 0]], P23: [['jantung', 0.1]], P25: [['listrik', 0.1]], P26: [['glitch', 0.1]], P27: [['langkah', 0.2]], P30: [['glitch', 1.0], ['hilang', 1.2]], P31: [['ruang', 0]], P32: [['ting', 0.2]], P33: [['ting', 0.3]],
  P35: [['ketik', 0]], P36: [['ting', 0.3]], P38: [['ting', 0.4], ['dum', 0.5]] };
for (const s of SHOTS) if (SFX[s.id]) s.sfx = SFX[s.id];
